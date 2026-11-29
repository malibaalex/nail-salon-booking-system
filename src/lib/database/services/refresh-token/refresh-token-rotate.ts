import type { Prisma, RefreshToken } from "@/generated/prisma/client.js";
import { BaseService } from "../../system/base-service";

type RotateRefreshTokenInput = Pick<
  Prisma.RefreshTokenUncheckedCreateInput,
  "userId" | "expiresAt"
> & {
  oldTokenHash: RefreshToken["tokenHash"];
  newTokenHash: RefreshToken["tokenHash"];
};

class RotateRefreshTokenService extends BaseService<
  RotateRefreshTokenInput,
  RefreshToken | null
> {
  protected async transaction(
    data: RotateRefreshTokenInput,
  ): Promise<RefreshToken | null> {
    return await this.database.$transaction(async (tx) => {
      const { count } = await tx.refreshToken.deleteMany({
        where: { tokenHash: data.oldTokenHash, userId: data.userId },
      });
      if (count === 0) return null; // lost the race: another request already rotated it

      return await tx.refreshToken.create({
        data: {
          userId: data.userId,
          tokenHash: data.newTokenHash,
          expiresAt: data.expiresAt,
        },
      });
    });
  }
}

export default RotateRefreshTokenService;
