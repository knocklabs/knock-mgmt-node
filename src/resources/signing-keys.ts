// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';

/**
 * Signing keys are used to sign user tokens for an environment when enhanced security mode is enabled.
 */
export class SigningKeys extends APIResource {
  /**
   * Creates a signing key for a given environment. By default, Knock generates it,
   * and the response includes the `private_key`, which is only returned once. To
   * keep the private key out of Knock, generate the key pair yourself and send its
   * `public_key`. The response then has no `private_key`. Creating a signing key
   * replaces the environment's existing one. User tokens signed with the previous
   * private key may stop being accepted, or may keep working for a while. If a
   * private key has leaked, contact support to fully revoke it. The new key takes
   * effect asynchronously, so tokens signed with it may be rejected for a short time
   * after this request returns. The `environment` is required, and signing keys
   * can't be created on a branch.
   *
   * @example
   * ```ts
   * const signingKey = await client.signingKeys.create({
   *   environment: 'development',
   * });
   * ```
   */
  create(params: SigningKeyCreateParams, options?: RequestOptions): APIPromise<SigningKey> {
    const { environment, ...body } = params;
    return this._client.post('/v1/signing_keys', { query: { environment }, body, ...options });
  }

  /**
   * Returns a paginated list of signing keys for a given environment. An environment
   * has at most one signing key. The private key is never included.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const signingKey of client.signingKeys.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: SigningKeyListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SigningKeysEntriesCursor, SigningKey> {
    return this._client.getAPIList('/v1/signing_keys', EntriesCursor<SigningKey>, { query, ...options });
  }
}

export type SigningKeysEntriesCursor = EntriesCursor<SigningKey>;

/**
 * A signing key for an environment, used to sign user tokens when enhanced
 * security mode is enabled.
 */
export interface SigningKey {
  /**
   * The unique identifier of the signing key.
   */
  id: string;

  /**
   * The timestamp of when the signing key was created.
   */
  created_at: string;

  /**
   * The RSA private key used to sign user tokens, PEM-encoded in PKCS#8 format. Only
   * returned when Knock generates the key, in the response that creates it. Knock
   * does not store it, so it can't be retrieved later.
   */
  private_key?: string;
}

export interface SigningKeyCreateParams {
  /**
   * Query param: The slug of the environment to create the signing key in.
   */
  environment: string;

  /**
   * Body param: The public key of a key pair you generated, PEM-encoded with a
   * `BEGIN PUBLIC KEY` header. It must be an RSA key of 2048 to 4096 bits with the
   * public exponent 65537, and it can't already be in use by an environment in your
   * account. Use a separate key pair for each environment, and never reuse one you
   * have replaced, because user tokens signed with it may still be accepted in its
   * previous environment. When omitted, Knock generates the key pair.
   */
  public_key?: string;
}

export interface SigningKeyListParams extends EntriesCursorParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export declare namespace SigningKeys {
  export {
    type SigningKey as SigningKey,
    type SigningKeysEntriesCursor as SigningKeysEntriesCursor,
    type SigningKeyCreateParams as SigningKeyCreateParams,
    type SigningKeyListParams as SigningKeyListParams,
  };
}
