// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Domains are custom hostnames an account uses in place of Knock's, such as for the hosted preference center.
 */
export class Domains extends APIResource {
  /**
   * Returns a custom domain by its hostname.
   *
   * @example
   * ```ts
   * const domain = await client.domains.retrieve(
   *   'preferences.example.com',
   * );
   * ```
   */
  retrieve(hostname: string, options?: RequestOptions): APIPromise<Domain> {
    return this._client.get(path`/v1/domains/${hostname}`, options);
  }

  /**
   * Creates a domain with this hostname, or updates the existing one. `type` is
   * required when creating and can't change afterwards. Fields left out are
   * unchanged.
   *
   * A domain's environments, and a tracking link domain's `link_types`, can only
   * change once it is verified; sending different ones before then returns a 422
   * with the code `domain_not_verified`. Sending the current values is a no-op, so a
   * domain read with GET can always be sent back unchanged.
   *
   * @example
   * ```ts
   * const domain = await client.domains.update(
   *   'preferences.example.com',
   *   { domain: {} },
   * );
   * ```
   */
  update(
    hostname: string,
    body: DomainUpdateParams,
    options?: RequestOptions,
  ): APIPromise<DomainUpdateResponse> {
    return this._client.put(path`/v1/domains/${hostname}`, { body, ...options });
  }

  /**
   * Returns a paginated list of the account's custom domains, newest first.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const domain of client.domains.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: DomainListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<DomainsEntriesCursor, Domain> {
    return this._client.getAPIList('/v1/domains', EntriesCursor<Domain>, { query, ...options });
  }

  /**
   * Deletes a domain. A preference center domain that is active in any environment
   * returns a 422 with the code `domain_in_use`; set its `environments` to an empty
   * list first. That only clears this project's environments, so a domain still
   * active in another project of the account stays in use until it's removed there
   * too. A tracking link domain can be deleted at any time.
   *
   * @example
   * ```ts
   * await client.domains.delete('preferences.example.com');
   * ```
   */
  delete(hostname: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/domains/${hostname}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Starts checking the domain's DNS records and returns it with the status
   * `pending`. Poll the domain until its status is `verified` or `failed`. A domain
   * that is already pending or verified is returned unchanged.
   *
   * @example
   * ```ts
   * const response = await client.domains.verify(
   *   'preferences.example.com',
   * );
   * ```
   */
  verify(hostname: string, options?: RequestOptions): APIPromise<DomainVerifyResponse> {
    return this._client.put(path`/v1/domains/${hostname}/verify`, options);
  }
}

export type DomainsEntriesCursor = EntriesCursor<Domain>;

/**
 * A custom domain on the account. Every type has the same fields; a field the type
 * doesn't use is null.
 */
export interface Domain {
  /**
   * The timestamp of when the domain was created.
   */
  created_at: string;

  /**
   * The DNS records to publish so the domain can be verified.
   */
  dns_records: Array<Domain.DNSRecord>;

  /**
   * The domain's hostname, which identifies it within the account.
   */
  domain: string;

  /**
   * The slugs of the environments in this project the domain is active in. Only
   * verified domains can be active.
   */
  environments: Array<string>;

  /**
   * For a tracking link domain, the kinds of tracking it serves. Null for other
   * types.
   */
  link_types: Array<'longlink' | 'shortlink' | 'tracking_pixel'> | null;

  /**
   * Where the domain is in verification. `pending` while Knock checks its DNS
   * records.
   */
  status: 'not_started' | 'pending' | 'verified' | 'failed';

  /**
   * Why the last verification failed, if it did.
   */
  status_reason: string | null;

  /**
   * What the domain is used for. `preference_center` serves the Knock-hosted
   * preference center; `tracking_link` serves tracked links and open pixels in
   * messages.
   */
  type: 'preference_center' | 'tracking_link';

  /**
   * The timestamp of when the domain was last updated.
   */
  updated_at: string;
}

export namespace Domain {
  /**
   * A DNS record to publish for a custom domain.
   */
  export interface DNSRecord {
    /**
     * The fully qualified record name.
     */
    name: string;

    /**
     * The record type, such as `CNAME`.
     */
    type: string;

    /**
     * The record's value.
     */
    value: string;
  }
}

/**
 * Wraps the Domain response under the `domain` key.
 */
export interface DomainUpdateResponse {
  /**
   * A custom domain on the account. Every type has the same fields; a field the type
   * doesn't use is null.
   */
  domain: Domain;
}

/**
 * Wraps the Domain response under the `domain` key.
 */
export interface DomainVerifyResponse {
  /**
   * A custom domain on the account. Every type has the same fields; a field the type
   * doesn't use is null.
   */
  domain: Domain;
}

export interface DomainUpdateParams {
  /**
   * A request to create or update a domain. The fields it takes depend on `type`,
   * which is optional on updates, so an update can match more than one schema.
   */
  domain: DomainUpdateParams.PreferenceCenterDomainRequest | DomainUpdateParams.TrackingLinkDomainRequest;
}

export namespace DomainUpdateParams {
  /**
   * A request to create or update a preference center domain.
   */
  export interface PreferenceCenterDomainRequest {
    /**
     * The slugs of the environments in this project to activate the domain in,
     * replacing the current ones. Omit to leave them unchanged. Only a verified domain
     * can change environments. Activating a domain in an environment moves it from the
     * domain that had it.
     */
    environments?: Array<string> | null;

    /**
     * Required when creating the domain. Can't be changed afterwards.
     */
    type?: 'preference_center';
  }

  /**
   * A request to create or update a tracking link domain.
   */
  export interface TrackingLinkDomainRequest {
    /**
     * The slugs of the environments in this project to use the domain in, replacing
     * the current ones. Omit to leave them unchanged. Only a verified domain can
     * change environments. Only one is used when verified domains overlap, so avoid
     * assigning the same link type and environment to more than one.
     */
    environments?: Array<string> | null;

    /**
     * The kinds of tracking the domain serves, replacing the current ones. Omit to
     * leave them unchanged. Can be set on create, then changed only once the domain is
     * verified. Only one is used when verified domains overlap, so avoid assigning the
     * same link type and environment to more than one.
     */
    link_types?: Array<'longlink' | 'shortlink' | 'tracking_pixel'> | null;

    /**
     * Required when creating the domain. Can't be changed afterwards.
     */
    type?: 'tracking_link';
  }
}

export interface DomainListParams extends EntriesCursorParams {
  /**
   * Only return domains of this type.
   */
  type?: 'preference_center' | 'tracking_link';
}

export declare namespace Domains {
  export {
    type Domain as Domain,
    type DomainUpdateResponse as DomainUpdateResponse,
    type DomainVerifyResponse as DomainVerifyResponse,
    type DomainsEntriesCursor as DomainsEntriesCursor,
    type DomainUpdateParams as DomainUpdateParams,
    type DomainListParams as DomainListParams,
  };
}
