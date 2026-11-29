import type { NextRequest, NextResponse } from "next/server";
import { respond } from "../respond";
import { logger } from "../../utils/server";

export type Handler = (
  req: NextRequest,
  ctx: { params: Promise<Record<string, string>> },
) => Promise<NextResponse>;

export const withErrorHandling =
  (handler: Handler): Handler =>
  async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (error) {
      logger.error(
        {
          err: error, // Pino's default serializer extracts stack, message, and type from 'err'
          method: req.method,
          path: req.nextUrl.pathname,
        },
        `[${req.method} ${req.nextUrl.pathname}] Request failed`,
      );
      return respond("SERVER_ERROR");
    }
  };

const isLimited = (
  hits: Map<string, number[]>,
  key: string,
  max: number,
  windowMs: number,
) => {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.set(key, [...recent, now]);
  return recent.length >= max;
};

export const withRateLimit =
  ({ max = 60, windowMs = 60_000 }: { max?: number; windowMs?: number } = {}) =>
  (handler: Handler): Handler => {
    const hits = new Map<string, number[]>();
    return async (req, ctx) => {
      const ip =
        req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
      if (isLimited(hits, ip, max, windowMs))
        return respond("TOO_MANY_REQUESTS");
      return handler(req, ctx);
    };
  };
