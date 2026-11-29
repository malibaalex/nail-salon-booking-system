import { NextRequest } from "next/server";

export const getUserId = (req: NextRequest) =>
  req.headers.get("x-user-id") as string;
