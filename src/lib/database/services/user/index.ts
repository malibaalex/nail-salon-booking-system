import FindUserByEmailService from "./user-find-by-email";
import FindUserByIdService from "./user-find-by-id";
import UpdateUserService from "./user-update";

const User = {
  Update: new UpdateUserService(),
  FindByEmail: new FindUserByEmailService(),
  FindById: new FindUserByIdService(),
};

export default User;
