import * as z from 'zod';
import { emailField } from '../auth/schema';

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(6, { error: 'errors.signinPassMin' }),
  rememberMe: z.boolean(),
});

export type SignInValues = z.infer<typeof signInSchema>;
