import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { respond } from "./respond";

export type Handler = (
  req: NextRequest,
  ctx: { params: Promise<Record<string, string>> },
) => Promise<NextResponse>;
type Kind = "body" | "params" | "query";

const validated = new WeakMap<NextRequest, Partial<Record<Kind, unknown>>>();

export const getValidated = <T extends z.ZodType>(
  req: NextRequest,
  kind: Kind,
) => validated.get(req)?.[kind] as z.infer<T>;

const validating =
  <T extends z.ZodType>(
    kind: Kind,
    schema: T,
    read: (...a: Parameters<Handler>) => unknown,
    handler: Handler,
  ): Handler =>
  async (req, ctx) => {
    const parsed = schema.safeParse(await read(req, ctx));
    if (!parsed.success) {
      const message = parsed.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join("; ");
      return respond("BAD_REQUEST", { message });
    }
    validated.set(req, { ...validated.get(req), [kind]: parsed.data });
    return handler(req, ctx);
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

export const withErrorHandling =
  (handler: Handler): Handler =>
  async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (error) {
      console.error(`[${req.method} ${req.nextUrl.pathname}]`, error);
      return respond("SERVER_ERROR");
    }
  };

export const withBodyValidation =
  <T extends z.ZodType>(schema: T) =>
  (handler: Handler) =>
    validating(
      "body",
      schema,
      (req) => req.json().catch(() => undefined),
      handler,
    );

export const withParamValidation =
  <T extends z.ZodType>(schema: T) =>
  (handler: Handler) =>
    validating("params", schema, (_req, ctx) => ctx.params, handler);

export const withQueryValidation =
  <T extends z.ZodType>(schema: T) =>
  (handler: Handler) =>
    validating(
      "query",
      schema,
      (req) => Object.fromEntries(req.nextUrl.searchParams),
      handler,
    );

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
