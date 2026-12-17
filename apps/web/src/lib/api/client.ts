import { createApiClient } from "@billnosh/api-client";

/** Browser same-origin client (proxied to the Rust API in development). */
export const api = createApiClient("");
