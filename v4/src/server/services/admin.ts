import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import * as z from 'zod';
import parseEnv from '../lib/parseEnv';
import { requiredString } from '../schemas/common.schema';

const SESSION_COOKIE = 'bookshelf_admin_session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

// min(32)는 글자 수를 세므로, 바이트 수는 refine으로 검사합니다.
const sessionSecretSchema = requiredString('ADMIN_SESSION_SECRET 이 설정되지 않았습니다.').refine(
    (secret) => Buffer.byteLength(secret) >= 32,
    { error: 'ADMIN_SESSION_SECRET must be configured with at least 32 bytes.' },
);

// `만료 시각(초).서명` 형식의 토큰을 [만료 시각, 서명]으로 나눕니다.
const sessionTokenSchema = z
    .string()
    .transform((token) => token.split('.'))
    .pipe(z.tuple([z.string().regex(/^\d+$/), z.string().min(1)]));

function getSessionSecret() {
    return parseEnv(sessionSecretSchema, process.env.ADMIN_SESSION_SECRET);
}

function sign(expiration: string): Buffer {
    return createHmac('sha256', getSessionSecret()).update(`admin-session:${expiration}`).digest();
}

function isSecureRequest(request: Request): boolean {
    const forwardedProtocol = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();

    return (
        process.env.NODE_ENV === 'production' ||
        forwardedProtocol === 'https' ||
        new URL(request.url).protocol === 'https:'
    );
}

function cookieAttributes(request: Request): string {
    return `Path=/; HttpOnly; SameSite=Lax${isSecureRequest(request) ? '; Secure' : ''}`;
}

export function createAdminSessionCookie(request: Request): string {
    const expiration = String(Math.floor(Date.now() / 1000) + SESSION_MAX_AGE);
    const token = `${expiration}.${sign(expiration).toString('base64url')}`;
    return `${SESSION_COOKIE}=${token}; ${cookieAttributes(request)}; Max-Age=${SESSION_MAX_AGE}`;
}

export function clearAdminSessionCookie(request: Request): string {
    return `${SESSION_COOKIE}=; ${cookieAttributes(request)}; Max-Age=0`;
}

export function requireAdmin(request: Request): Response | null {
    const sessionCookie = request.headers
        .get('cookie')
        ?.split(';')
        .map((cookie) => cookie.trim())
        .find((cookie) => cookie.startsWith(`${SESSION_COOKIE}=`));
    const token = sessionCookie?.slice(SESSION_COOKIE.length + 1);
    const parsedToken = sessionTokenSchema.safeParse(token);

    if (!parsedToken.success) {
        return Response.json({ error: '로그인이 필요합니다.' }, { status: 401 });
    }

    const [expiration, providedSignature] = parsedToken.data;

    if (Number(expiration) <= Math.floor(Date.now() / 1000)) {
        return Response.json({ error: '로그인 세션이 만료되었습니다.' }, { status: 401 });
    }

    const expectedSignature = sign(expiration);
    const signature = Buffer.from(providedSignature, 'base64url');
    if (
        signature.length !== expectedSignature.length ||
        !timingSafeEqual(signature, expectedSignature)
    ) {
        return Response.json({ error: '로그인이 필요합니다.' }, { status: 401 });
    }

    return null;
}
