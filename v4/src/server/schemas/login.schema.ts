import * as z from 'zod';
import { requiredString } from './common.schema';

export const loginSchema = z.object({ password: requiredString('비밀번호를 입력해 주세요.') });
