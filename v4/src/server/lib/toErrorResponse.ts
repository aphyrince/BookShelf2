import * as z from 'zod';

// 요청이 잘못된 경우는 이유를 담아 400으로, 그 외에는 로그를 남기고 500으로 응답합니다.
export default function toErrorResponse(error: unknown, fallbackMessage: string): Response {
    if (error instanceof z.ZodError) {
        return Response.json({ error: error.issues[0].message }, { status: 400 });
    }

    if (error instanceof SyntaxError) {
        return Response.json({ error: '요청 본문이 올바른 JSON이 아닙니다.' }, { status: 400 });
    }

    console.error(fallbackMessage, error);

    return Response.json({ error: fallbackMessage }, { status: 500 });
}
