import * as z from 'zod';
import { ko } from 'zod/locales';

// 메시지를 따로 지정하지 않은 오류도 한국어로 나오게 합니다.
z.config(ko());

// T의 필드를 빠뜨리거나 다른 타입으로 정의하면 컴파일 에러가 나도록 합니다.
// z.object()는 정의되지 않은 필드를 조용히 제거하므로, 빠뜨리면 저장할 때 값이 사라집니다.
export type SchemaShape<T> = { [K in keyof T]-?: z.ZodType<T[K]> };

// Mongoose의 required: true처럼 빈 문자열도 값이 없는 것으로 봅니다.
export const requiredString = (error: string) => z.string({ error }).min(1, { error });

export const objectIdSchema = z
    .string({ error: '올바르지 않은 ID입니다.' })
    .regex(/^[0-9a-f]{24}$/i, { error: '올바르지 않은 ID입니다.' });

export const documentIdSchema = z.object({ _id: objectIdSchema });
