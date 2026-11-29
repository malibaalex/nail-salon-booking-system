import { type Prisma, type RefreshToken } from "@/generated/prisma/client.js";
import { BaseService } from "../../system/base-service";

type SaveRefreshTokenInput = Pick<
  Prisma.RefreshTokenUncheckedCreateInput,
  "userId" | "expiresAt"
> & {
  token: string;
};

class SaveRefreshTokenService extends BaseService<
  SaveRefreshTokenInput,
  RefreshToken
> {
  protected async transaction(
    data: SaveRefreshTokenInput,
  ): Promise<RefreshToken> {
    return await this.database.refreshToken.create({
      data: {
        tokenHash: data.token,
        userId: data.userId,
        expiresAt: data.expiresAt,
      },
    });
  }
}

export default SaveRefreshTokenService;
