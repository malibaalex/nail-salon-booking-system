import { z } from "zod";

const tokenHash = z.string().min(1);

export const RefreshTokenSchema = {
  Save: z.object({
    staffId: z.uuid(),
    tokenHash,
  }),

  Rotate: z.object({
    oldTokenHash: tokenHash,
    newTokenHash: tokenHash,
  }),

  Revoke: z.object({ tokenHash }),
};
