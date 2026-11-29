import { BaseService } from "../../system/base-service";
import type { User } from "@/generated/prisma/client.js";

class FindUserByEmailService extends BaseService<User["email"], User | null> {
  protected async transaction(email: User["email"]): Promise<User | null> {
    return await this.database.user.findUnique({
      where: { email },
    });
  }
}

export default FindUserByEmailService;
