import type { Prisma, User } from "@/generated/prisma/client.js";
import { BaseService } from "../../system/base-service";

type UpdateUserInput = {
  id: User["id"];
  data: Prisma.UserUncheckedUpdateInput;
};

class UpdateUserService extends BaseService<UpdateUserInput, User> {
  protected async transaction({ id, data }: UpdateUserInput): Promise<User> {
    return await this.database.user.update({
      where: { id },
      data,
    });
  }
}

export default UpdateUserService;
