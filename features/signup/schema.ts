import z from 'zod';
import { emailField } from '../auth/schema';

export const signUpSchema = z.object({
  handle: z.string().trim().min(2, { error: 'errors.handleRequired' }),
  email: emailField,
  password: z.string().min(8, { error: 'errors.signupPassMin' }),
  agreed: z
    .boolean()
    .refine((value) => value === true, { error: 'errors.acceptTerms' }),
});

export type SignUpValues = z.infer<typeof signUpSchema>;
