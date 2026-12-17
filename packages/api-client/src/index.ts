import createClient from "openapi-fetch";
import type { paths } from "./schema";

export type { paths };
export type { components, operations } from "./schema";

/** Typed Billnosh API client. Uses same-origin `/api` by default. */
export function createApiClient(baseUrl = "") {
  return createClient<paths>({ baseUrl });
}
