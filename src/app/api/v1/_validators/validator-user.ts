import { z } from "zod";

const fields = {
  email: z.email(),
  fullName: z.string().trim().min(2),
  password: z.string().min(8),
  isActive: z.boolean(),
};

export const UserSchema = {
  //   Create:
  //     z.object({
  //       email: fields.email,
  //       fullName: fields.fullName,
  //       password: fields.password,
  //       isActive: fields.isActive.optional(),
  //     }),

  Update: z
    .object(fields)
    .partial()
    .strict()
    .refine((v) => Object.keys(v).length > 0, {
      message: "At least one field is required",
    }),

  ChangePassword: z
    .object({
      currentPassword: z.string().min(1),
      newPassword: fields.password,
    })
    .refine((v) => v.currentPassword !== v.newPassword, {
      message: "New password must be different",
      path: ["newPassword"],
    }),
};
