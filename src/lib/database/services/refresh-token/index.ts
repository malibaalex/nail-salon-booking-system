import RevokeRefreshTokenService from "./refresh-token-revoke";
import RotateRefreshTokenService from "./refresh-token-rotate";
import SaveRefreshTokenService from "./refresh-token-save";

const RefreshToken = {
  Save: new SaveRefreshTokenService(),
  Rotate: new RotateRefreshTokenService(),
  Revoke: new RevokeRefreshTokenService(),
};

export default RefreshToken;
