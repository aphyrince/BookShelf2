import getForwardedProtocol from '@/src/server/lib/getForwardedProtocol';
import isLocalDevelopment from '@/src/server/lib/isLocalDevelopment';
import toErrorResponse from '@/src/server/lib/toErrorResponse';
import { loginSchema } from '@/src/server/schemas/login.schema';
import { createAdminSessionCookie } from '@/src/server/services/admin';
import { createHash, timingSafeEqual } from 'node:crypto';

export async function POST(request: Request) {
    const requestUrl = new URL(request.url);
    const forwardedProtocol = getForwardedProtocol(request);
    const protocol = forwardedProtocol ?? requestUrl.protocol.replace(':', '');

    if (protocol !== 'https' && !isLocalDevelopment(requestUrl)) {
        return Response.json(
            { error: '비밀번호 보호를 위해 HTTPS 연결이 필요합니다.' },
            { status: 403 },
        );
    }

    try {
        const { password } = loginSchema.parse(await request.json());

        const configuredPassword = process.env.ADMIN_PASSWORD;
        if (!configuredPassword) {
            console.error('ADMIN_PASSWORD 환경 변수가 설정되지 않았습니다.');
            return Response.json({ error: '로그인 설정이 완료되지 않았습니다.' }, { status: 500 });
        }

        const submittedHash = createHash('sha256').update(password, 'utf8').digest();
        const configuredHash = createHash('sha256').update(configuredPassword, 'utf8').digest();
        const authenticated = timingSafeEqual(submittedHash, configuredHash);
        if (!authenticated) {
            return Response.json({ error: '비밀번호가 올바르지 않습니다.' }, { status: 401 });
        }

        return Response.json(true, {
            status: 200,
            headers: { 'Set-Cookie': createAdminSessionCookie(request) },
        });
    } catch (error) {
        return toErrorResponse(error, '로그인에 실패했습니다.');
    }
}
