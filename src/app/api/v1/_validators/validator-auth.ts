import { z } from "zod";

export const AuthSchema = {
  SignIn: z.object({
    email: z.string().trim().email(),
    password: z.string().min(1),
  }),

  Token: z.object({ refreshToken: z.string().min(1).optional() }),
};
