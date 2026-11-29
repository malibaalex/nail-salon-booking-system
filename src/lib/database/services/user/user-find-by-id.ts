import { BaseService } from "../../system/base-service";
import { User } from "@/generated/prisma/client";

class FindUserByIdService extends BaseService<User["id"], User | null> {
  protected async transaction(id: User["id"]): Promise<User | null> {
    return await this.database.user.findUnique({
      where: { id },
    });
  }
}

export default FindUserByIdService;
