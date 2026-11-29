import type { JWTPayload } from "jose";

export type AccessPayload = {
  sub: string; // staff id
  email: string;
};

export type RefreshPayload = {
  sub: string; // staff id
};

export type VerifiedAccessPayload = JWTPayload & AccessPayload;
export type VerifiedRefreshPayload = JWTPayload &
  RefreshPayload & { jti: string };
