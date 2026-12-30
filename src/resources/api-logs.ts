// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * API logs record the requests made to the Knock API in an environment and the responses they got.
 */
export class APILogs extends APIResource {
  /**
   * Returns the log of one request to the Knock API in the environment, by the
   * request id returned in the request's `x-request-id` response header.
   *
   * Logs are accessible up to your account's retention policy. Customer data is
   * hidden as in the list endpoint.
   *
   * @example
   * ```ts
   * const apiLog = await client.apiLogs.retrieve('request_id');
   * ```
   */
  retrieve(
    requestID: string,
    query: APILogRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APILog> {
    return this._client.get(path`/v1/api_logs/${requestID}`, { query, ...options });
  }

  /**
   * Returns the requests made to the Knock API in one environment, most recent
   * first, with the response each got.
   *
   * Logs are accessible up to your account's retention policy. Key names in the
   * account's log obfuscation terms are filtered when a log is written. When the
   * environment hides customer data from the caller, values in request and response
   * bodies are replaced with `[filtered]`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const apiLog of client.apiLogs.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: APILogListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<APILogsEntriesCursor, APILog> {
    return this._client.getAPIList('/v1/api_logs', EntriesCursor<APILog>, { query, ...options });
  }
}

export type APILogsEntriesCursor = EntriesCursor<APILog>;

/**
 * A log of a request to the Knock API and the response it got. When the
 * environment hides customer data from the caller, values in the request and
 * response bodies are replaced with `[filtered]`. Large bodies are truncated when
 * the log is written.
 */
export interface APILog {
  /**
   * Whether the response was replayed from an earlier request with the same
   * idempotency key.
   */
  idempotent_replayed: boolean;

  /**
   * When the request was logged.
   */
  inserted_at: string;

  /**
   * Details that only apply to some requests. Set for requests that trigger a
   * workflow, and `null` otherwise.
   */
  metadata: APILog.Metadata | null;

  /**
   * The request as Knock received it.
   */
  request: APILog.Request;

  /**
   * The unique id of the request, returned to the caller in the `x-request-id`
   * response header.
   */
  request_id: string;

  /**
   * The response Knock sent.
   */
  response: APILog.Response;

  /**
   * The HTTP status code of the response.
   */
  status_code: number | null;

  /**
   * The `idempotency-key` header the request was sent with, if any.
   */
  idempotency_key?: string | null;

  /**
   * The id of the earlier request whose response was replayed, if any.
   */
  original_request_id?: string | null;
}

export namespace APILog {
  /**
   * Details that only apply to some requests. Set for requests that trigger a
   * workflow, and `null` otherwise.
   */
  export interface Metadata {
    /**
     * The number of workflow runs the request started.
     */
    workflow_run_count: number;

    /**
     * The errors across the workflow runs the request started, leaving out errors from
     * failed steps that a replay replaced.
     */
    workflow_run_current_error_count: number;

    /**
     * The errors across the workflow runs the request started, including errors from
     * earlier executions of steps that were replayed.
     */
    workflow_run_error_count: number;
  }

  /**
   * The request as Knock received it.
   */
  export interface Request {
    /**
     * The parsed request body.
     */
    body?: { [key: string]: unknown } | null;

    /**
     * The headers, keyed by lowercase name. Credentials and other sensitive headers
     * are replaced with `[filtered]`.
     */
    headers?: { [key: string]: string };

    /**
     * The HTTP method.
     */
    method?: string;

    /**
     * The request path.
     */
    path?: string;

    /**
     * The parameters taken from the request path.
     */
    path_params?: { [key: string]: unknown } | null;

    /**
     * The query string parameters.
     */
    query_params?: { [key: string]: unknown } | null;

    /**
     * The full request URL, including the query string.
     */
    url?: string | null;
  }

  /**
   * The response Knock sent.
   */
  export interface Response {
    /**
     * The response body, parsed as JSON when it is JSON and otherwise returned as a
     * string.
     */
    body?: unknown;

    /**
     * The headers, keyed by lowercase name. Credentials and other sensitive headers
     * are replaced with `[filtered]`.
     */
    headers?: { [key: string]: string };
  }
}

export interface APILogRetrieveParams {
  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface APILogListParams extends EntriesCursorParams {
  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * Only return requests logged before this RFC 3339 timestamp.
   */
  ending_at?: string;

  /**
   * Only return requests to these groups of endpoints, named by the first segment of
   * the path after `/v1`. Accepts one value or an array.
   */
  endpoint_type?:
    | 'audiences'
    | 'bulk_operations'
    | 'feeds'
    | 'integrations'
    | 'messages'
    | 'objects'
    | 'preferences'
    | 'providers'
    | 'schedules'
    | 'tenants'
    | 'users'
    | 'workflows'
    | Array<
        | 'audiences'
        | 'bulk_operations'
        | 'feeds'
        | 'integrations'
        | 'messages'
        | 'objects'
        | 'preferences'
        | 'providers'
        | 'schedules'
        | 'tenants'
        | 'users'
        | 'workflows'
      >;

  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * Only return requests to these exact paths, such as
   * `/v1/workflows/new-comment/trigger`. Only workflow endpoint paths can be
   * filtered on, so `endpoint_type` must be omitted or `workflows`. Accepts one
   * value or an array.
   */
  path?: string | Array<string>;

  /**
   * Only return requests logged at or after this RFC 3339 timestamp.
   */
  starting_at?: string;

  /**
   * Only return requests that succeeded (status code below 400) or failed (400 or
   * above).
   */
  status?: 'succeeded' | 'failed';
}

export declare namespace APILogs {
  export {
    type APILog as APILog,
    type APILogsEntriesCursor as APILogsEntriesCursor,
    type APILogRetrieveParams as APILogRetrieveParams,
    type APILogListParams as APILogListParams,
  };
}
