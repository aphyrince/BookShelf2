import * as z from 'zod';
import { documentIdSchema, requiredString, type SchemaShape } from './common.schema';

export const tagInputSchema = z.object({
    name: requiredString('태그 이름을 입력해 주세요.'),
    color: requiredString('글자색을 입력해 주세요.'),
    bg: requiredString('배경색을 입력해 주세요.'),
    darkColor: requiredString('다크 모드 글자색을 입력해 주세요.'),
    darkBg: requiredString('다크 모드 배경색을 입력해 주세요.'),
} satisfies SchemaShape<ITag>);

export const tagUpdateSchema = tagInputSchema.extend(documentIdSchema.shape);
