import { withErrorHandling } from "@/lib/core/http/handlers/wrappers";
import { logoutController } from "./logout-controller";

export const POST = withErrorHandling(logoutController);
