import * as z from 'zod';
import {
    documentIdSchema,
    objectIdSchema,
    requiredString,
    type SchemaShape,
} from './common.schema';

// z.coerce.date()만 쓰면 null이 1970-01-01로 바뀌므로, 받을 수 있는 형식을 먼저 제한합니다.
const readAtDateSchema = z
    .union([z.date(), z.iso.date(), z.iso.datetime({ offset: true })], {
        error: '읽은 날짜가 올바르지 않습니다.',
    })
    .pipe(z.coerce.date());

export const bookInputSchema = z.object({
    title: requiredString('제목을 입력해 주세요.'),
    author: z.string().optional(),
    tag: objectIdSchema.optional(),
    readAt: z
        .array(readAtDateSchema, { error: '읽은 날짜가 올바른 배열 형식이 아닙니다.' })
        .optional(),
    comment: z.string().optional(),
} satisfies SchemaShape<IBook>);

export const bookUpdateSchema = bookInputSchema.extend(documentIdSchema.shape);
