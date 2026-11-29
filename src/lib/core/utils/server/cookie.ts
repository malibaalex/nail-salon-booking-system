import { cookies } from "next/headers";
import { env } from "../env/server";

const base = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict" as const,
};

const ACCESS_PATH = "/api";
const REFRESH_PATH = "/api/v1/auth";

/** Sets the access token cookie. maxAge is in seconds. */
const setAccessCookie = async (token: string): Promise<void> => {
  (await cookies()).set("access_token", token, {
    ...base,
    path: ACCESS_PATH,
    maxAge: env.JWT_ACCESS_SECRET_KEY_EXPIRES_IN,
  });
};

/** Sets the refresh token cookie. maxAge is in seconds. */
const setRefreshCookie = async (token: string): Promise<void> => {
  (await cookies()).set("refresh_token", token, {
    ...base,
    path: REFRESH_PATH,
    maxAge: env.JWT_REFRESH_SECRET_KEY_EXPIRES_IN,
  });
};

/** Clears both auth cookies. The paths must match the ones used when setting them. */
const clearAuthCookies = async (): Promise<void> => {
  const store = await cookies();
  store.set("access_token", "", { ...base, path: ACCESS_PATH, maxAge: 0 });
  store.set("refresh_token", "", { ...base, path: REFRESH_PATH, maxAge: 0 });
};

export { setAccessCookie, setRefreshCookie, clearAuthCookies };
