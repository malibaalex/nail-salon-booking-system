import RevokeRefreshTokenService from "./revoke";
import RotateRefreshTokenService from "./rotate";
import SaveRefreshTokenService from "./save";

const RefreshToken = {
  Save: new SaveRefreshTokenService(),
  Rotate: new RotateRefreshTokenService(),
  Rovoke: new RevokeRefreshTokenService(),
};

export default RefreshToken;
