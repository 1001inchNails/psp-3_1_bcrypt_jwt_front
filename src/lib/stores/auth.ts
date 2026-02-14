import { writable } from 'svelte/store';
import { z } from 'zod';

// token is stored only in memory
export const token = writable<string | null>(null);

// zod schemas
const passwordSchema = z
  .string()
  .min(4, 'Password must be at least 4 characters')
  .regex(/[a-zA-Z]/, 'Password must contain at least one letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

export const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: passwordSchema,
});

export const signUpSchema = z.object({
  name: z
    .string()
    .min(4, 'Name must be at least 4 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
  email: z.email('Invalid email format'),
  password: passwordSchema,
});

export const logout = () => token.set(null);
export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signInSchema>;




