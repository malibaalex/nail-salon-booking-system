import { NextResponse } from "next/server";
import {
  HTTP_MSG,
  HTTP_STATUS,
  ResponseKey,
} from "../utils/shared/constant/http";

type Options = { message?: string; data?: unknown };

export const respond = (
  key: ResponseKey,
  options: Options = {},
): NextResponse => {
  const status = HTTP_STATUS[key];
  return NextResponse.json(
    {
      status,
      message: options.message ?? HTTP_MSG[key],
      timestamp: new Date().toISOString(),
      data: options.data ?? null,
    },
    { status },
  );
};
