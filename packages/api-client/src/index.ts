import createClient, { type Client, type ClientOptions } from "openapi-fetch";

import type { components, paths } from "./schema";

export type { components, operations, paths } from "./schema";

export type ApiSchemas = components["schemas"];
export type ApiClient = Client<paths>;

/**
 * Creates a typed client. Generated paths already start with `/api/v1`, so
 * `baseUrl` is only the origin; leave it empty for same-origin requests.
 */
export function createApiClient(options: ClientOptions = {}): ApiClient {
  return createClient<paths>({ baseUrl: "", ...options });
}
