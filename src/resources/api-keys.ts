// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * API keys authenticate requests to the Knock API in an environment.
 */
export class APIKeys extends APIResource {
  /**
   * Creates an API key in an environment. The response includes the `key` itself,
   * which is only returned this once. A `public` key gets the `user` scope when the
   * environment has a signing key or already has a `user`-scoped public key, and the
   * `environment` scope otherwise.
   *
   * @example
   * ```ts
   * const apiKey = await client.apiKeys.create({
   *   name: 'Backend server',
   *   type: 'secret',
   * });
   * ```
   */
  create(params: APIKeyCreateParams, options?: RequestOptions): APIPromise<APIKey> {
    const { environment, ...body } = params;
    return this._client.post('/v1/api_keys', { query: { environment }, body, ...options });
  }

  /**
   * Returns a paginated list of the API keys in an environment, most recent first.
   * The keys themselves are never returned, only an obfuscated form of each.
   * Branches use the API keys of the environment they're based on.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const apiKey of client.apiKeys.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: APIKeyListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<APIKeysEntriesCursor, APIKey> {
    return this._client.getAPIList('/v1/api_keys', EntriesCursor<APIKey>, { query, ...options });
  }

  /**
   * Permanently deletes an API key. The key stops working immediately, so any
   * integration still using it will fail. A revoked key can't be restored.
   *
   * @example
   * ```ts
   * await client.apiKeys.delete(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  delete(
    id: string,
    params: APIKeyDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const { environment } = params ?? {};
    return this._client.delete(path`/v1/api_keys/${id}`, {
      query: { environment },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Given an authenticated service token, exchanges it for an API key that can be
   * used to make requests to the public API. Returns the environment's secret key by
   * default. Pass `type=public` to get its public key instead, for client-side
   * integrations.
   *
   * @example
   * ```ts
   * const response = await client.apiKeys.exchange();
   * ```
   */
  exchange(
    params: APIKeyExchangeParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<APIKeyExchangeResponse> {
    const { environment, type } = params ?? {};
    return this._client.post('/v1/api_keys/exchange', { query: { environment, type }, ...options });
  }
}

export type APIKeysEntriesCursor = EntriesCursor<APIKey>;

/**
 * An API key that authenticates requests to the Knock API in an environment.
 */
export interface APIKey {
  /**
   * The unique identifier for the API key.
   */
  id: string;

  /**
   * The timestamp of when the API key was created.
   */
  created_at: string;

  /**
   * The name of the API key. `null` when the key was created without one.
   */
  name: string | null;

  /**
   * The API key with everything but its prefix and last 4 characters hidden, to help
   * you recognize it.
   */
  obfuscated_key: string;

  /**
   * What the API key can access. An `environment` key can be used without a user
   * token. A `user` key needs a user token signed with the environment's signing
   * key, and can only act for that user. Secret keys are always `environment`.
   */
  scope: 'environment' | 'user';

  /**
   * The type of the API key. Use `secret` keys on your server only, and `public`
   * keys in client-side code.
   */
  type: 'secret' | 'public';

  /**
   * The timestamp of when the API key was last updated.
   */
  updated_at: string;

  /**
   * The API key itself, to send as the bearer token in requests to the Knock API.
   * Only returned when the API key is created.
   */
  key?: string;
}

/**
 * Returns an API key that can be used to make requests to the public API.
 */
export interface APIKeyExchangeResponse {
  /**
   * The API key exchanged from the service token, of the requested `type`.
   */
  api_key: string;
}

export interface APIKeyCreateParams {
  /**
   * Body param: A name that helps you recognize the API key.
   */
  name: string;

  /**
   * Body param: The type of API key to create. Use `secret` keys on your server
   * only, and `public` keys in client-side code.
   */
  type: 'secret' | 'public';

  /**
   * Query param: The environment slug. When omitted, the account's default
   * environment is used.
   */
  environment?: string;
}

export interface APIKeyListParams extends EntriesCursorParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * Filter API keys by type: `secret` or `public`.
   */
  type?: 'secret' | 'public';
}

export interface APIKeyDeleteParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface APIKeyExchangeParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * The type of API key to return: `secret` or `public`.
   */
  type?: 'secret' | 'public';
}

export declare namespace APIKeys {
  export {
    type APIKey as APIKey,
    type APIKeyExchangeResponse as APIKeyExchangeResponse,
    type APIKeysEntriesCursor as APIKeysEntriesCursor,
    type APIKeyCreateParams as APIKeyCreateParams,
    type APIKeyListParams as APIKeyListParams,
    type APIKeyDeleteParams as APIKeyDeleteParams,
    type APIKeyExchangeParams as APIKeyExchangeParams,
  };
}
