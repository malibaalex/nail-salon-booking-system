import type { NextRequest } from "next/server";
import type { z } from "zod";
import { respond } from "../respond";
import type { Handler } from "./wrappers";

type Kind = "body" | "params" | "query";

const validated = new WeakMap<NextRequest, Partial<Record<Kind, unknown>>>();

export const createValidator = <T extends z.ZodType>(schema: T) => ({ schema });

export const getValidated = <T extends z.ZodType>(
  req: NextRequest,
  kind: Kind,
) => validated.get(req)?.[kind] as z.infer<T>;

const validate =
  (kind: Kind, read: (...a: Parameters<Handler>) => unknown) =>
  <T extends z.ZodType>(schema: T) =>
  (handler: Handler): Handler =>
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

export const withBodyValidation = validate("body", (req) =>
  req.json().catch(() => undefined),
);

export const withParamValidation = validate(
  "params",
  (_req, ctx) => ctx.params,
);

export const withQueryValidation = validate("query", (req) =>
  Object.fromEntries(req.nextUrl.searchParams),
);
