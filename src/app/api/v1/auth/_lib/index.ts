import Services from "@/lib/database/services";
import { Session } from "./session";
import type { RefreshTokenStore, UserStore } from "./stores";

type UserRecord = NonNullable<
  Awaited<ReturnType<UserStore["FindById"]["call"]>>
>;

export class AuthHelper {
  readonly session: Session;

  constructor(
    readonly users: UserStore,
    tokens: RefreshTokenStore,
  ) {
    this.session = new Session(tokens);
  }

  publicUser({ id, email, fullName, isActive }: UserRecord) {
    return { id, email, fullName, isActive };
  }
}

export const auth = new AuthHelper(Services.User, Services.RefreshToken);
