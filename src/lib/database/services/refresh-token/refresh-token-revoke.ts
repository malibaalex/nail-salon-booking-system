import type { Prisma, RefreshToken } from "@/generated/prisma/client.js";
import { BaseService } from "../../system/base-service";

class RevokeRefreshTokenService extends BaseService<
  RefreshToken["tokenHash"],
  Prisma.BatchPayload
> {
  protected async transaction(
    tokenHash: RefreshToken["tokenHash"],
  ): Promise<Prisma.BatchPayload> {
    return await this.database.refreshToken.deleteMany({
      where: { tokenHash },
    });
  }
}

export default RevokeRefreshTokenService;
