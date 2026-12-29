import { createApiClient } from "@billnosh/api-client";

/** Same-origin browser client (D9); requests go to relative `/api/v1/...` paths. */
export const apiClient = createApiClient({ credentials: "same-origin" });
