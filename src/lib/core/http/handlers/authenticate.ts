import type { NextRequest } from "next/server";
import { extractAccess, verifyAccess } from "@/lib/core/utils/server";
import { Handler } from "./wrappers";
import { respond } from "../respond";

type Claims = NonNullable<Awaited<ReturnType<typeof verifyAccess>>>;

const authenticated = new WeakMap<NextRequest, Claims>();

/** Identity of the caller. Only valid inside a route wrapped by withAuthenticate. */
export const getAuthUser = (req: NextRequest) => {
  const claims = authenticated.get(req);
  if (!claims) throw new Error("getAuthUser used outside withAuthenticate");
  return { id: claims.sub, email: claims.email };
};

/** Requires a valid access token (cookie first, then Bearer header). */
export const withAuthenticate =
  (handler: Handler): Handler =>
  async (req, ctx) => {
    const found = extractAccess(req);
    const claims = found && (await verifyAccess(found.token));
    if (!claims?.sub) return respond("UNAUTHORIZED");

    authenticated.set(req, claims);
    return handler(req, ctx);
  };
