import * as z from 'zod';

// toErrorResponse는 ZodError를 잘못된 요청(400)으로 봅니다.
// 서버 설정 문제가 400으로 응답되지 않도록 일반 Error로 바꿔 던집니다.
export default function parseEnv<T>(schema: z.ZodType<T>, value: string | undefined): T {
    const result = schema.safeParse(value);

    if (!result.success) {
        throw new Error(result.error.issues[0].message);
    }

    return result.data;
}
