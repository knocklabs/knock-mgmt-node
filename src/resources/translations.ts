// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Translations are per-locale string files that can be used in your templates.
 */
export class Translations extends APIResource {
  /**
   * Retrieve a translation by its locale and namespace, in a given environment.
   *
   * @example
   * ```ts
   * const translation = await client.translations.retrieve(
   *   'locale_code',
   * );
   * ```
   */
  retrieve(
    localeCode: string,
    query: TranslationRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TranslationRetrieveResponse> {
    return this._client.get(path`/v1/translations/${localeCode}`, { query, ...options });
  }

  /**
   * Returns a paginated list of translations available in a given environment. The
   * translations are returned in alphabetical order by locale code.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const translation of client.translations.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: TranslationListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<TranslationsEntriesCursor, Translation> {
    return this._client.getAPIList('/v1/translations', EntriesCursor<Translation>, { query, ...options });
  }

  /**
   * Archives a translation, identified by its locale code, namespace and tenant,
   * across all environments, not only the one in the request. The token needs the
   * `translations:manage` permission in every environment that holds a copy of the
   * translation.
   *
   * Archiving renames the translation's locale code in every environment, so a new
   * translation can use it. Templates that use the translation's keys fall back to
   * the base language or default locale, when one exists. Restore it with the
   * unarchive endpoint, using its original locale code.
   *
   * Returns a 404 when no live translation matches, including when it's already
   * archived.
   *
   * @example
   * ```ts
   * const translation = await client.translations.delete(
   *   'locale_code',
   * );
   * ```
   */
  delete(
    localeCode: string,
    params: TranslationDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TranslationDeleteResponse> {
    const { environment, namespace, tenant } = params ?? {};
    return this._client.delete(path`/v1/translations/${localeCode}`, {
      query: { environment, namespace, tenant },
      ...options,
    });
  }

  /**
   * Discards the uncommitted changes to a translation in a given environment,
   * returning it to its last committed version. Other environments aren't changed.
   *
   * Returns the translation unchanged when it has no uncommitted changes. Returns a
   * 422 when the translation has never been committed, or can't be changed in the
   * environment.
   *
   * @example
   * ```ts
   * const response = await client.translations.discard(
   *   'locale_code',
   * );
   * ```
   */
  discard(
    localeCode: string,
    params: TranslationDiscardParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TranslationDiscardResponse> {
    const { branch, environment, format, namespace, tenant } = params ?? {};
    return this._client.put(path`/v1/translations/${localeCode}/discard`, {
      query: { branch, environment, format, namespace, tenant },
      ...options,
    });
  }

  /**
   * Restores an archived translation by its original locale code, namespace and
   * tenant, with every copy archived alongside it in other environments. The token
   * needs the `translations:manage` permission in every environment that holds a
   * copy of the archived translation.
   *
   * When the translation was archived more than once, the most recent archive in the
   * environment is restored.
   *
   * Returns a 404 when the translation isn't archived in the environment, including
   * when an earlier or concurrent request already restored it. Returns a 422 with
   * the code `key_in_use` when a live translation in any environment uses the locale
   * code, namespace and tenant.
   *
   * @example
   * ```ts
   * const response = await client.translations.unarchive(
   *   'locale_code',
   * );
   * ```
   */
  unarchive(
    localeCode: string,
    params: TranslationUnarchiveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TranslationUnarchiveResponse> {
    const { environment, format, namespace, tenant } = params ?? {};
    return this._client.put(path`/v1/translations/${localeCode}/unarchive`, {
      query: { environment, format, namespace, tenant },
      ...options,
    });
  }

  /**
   * Updates a translation of a given locale code + namespace, or creates a new one
   * if it does not yet exist.
   *
   * The write targets the environment in the request. Accounts that allow writes in
   * every environment can create and update in that environment. Pass force to write
   * outside the request's origin environment. When writes are limited to
   * development, this endpoint accepts the development environment unless force is
   * set.
   *
   * @example
   * ```ts
   * const response = await client.translations.upsert(
   *   'locale_code',
   *   {
   *     namespace: 'namespace',
   *     translation: {
   *       content: '{"hello":"Hello, world!"}',
   *       format: 'json',
   *     },
   *   },
   * );
   * ```
   */
  upsert(
    localeCode: string,
    params: TranslationUpsertParams,
    options?: RequestOptions,
  ): APIPromise<TranslationUpsertResponse> {
    const {
      namespace,
      allow_empty,
      annotate,
      branch,
      commit,
      commit_message,
      environment,
      force,
      format,
      tenant,
      ...body
    } = params;
    return this._client.put(path`/v1/translations/${localeCode}`, {
      query: {
        namespace,
        allow_empty,
        annotate,
        branch,
        commit,
        commit_message,
        environment,
        force,
        format,
        tenant,
      },
      body,
      ...options,
    });
  }

  /**
   * Validates a translation payload without persisting it.
   *
   * Validation uses the environment in the request. Accounts that allow writes in
   * every environment can validate in that environment. When writes are limited to
   * development, this endpoint accepts the development environment.
   *
   * @example
   * ```ts
   * const response = await client.translations.validate(
   *   'locale_code',
   *   {
   *     translation: {
   *       content: '{"hello":"Hello, world!"}',
   *       format: 'json',
   *     },
   *   },
   * );
   * ```
   */
  validate(
    localeCode: string,
    params: TranslationValidateParams,
    options?: RequestOptions,
  ): APIPromise<TranslationValidateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/translations/${localeCode}/validate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }
}

export type TranslationsEntriesCursor = EntriesCursor<Translation>;

/**
 * A translation object.
 */
export interface Translation {
  /**
   * A JSON encoded string containing the key-value pairs of translation references
   * and translation strings.
   */
  content: string;

  /**
   * The timestamp of when the translation was created.
   */
  created_at: string;

  /**
   * Indicates whether content is a JSON encoded object string or a string in the PO
   * format.
   */
  format: 'json' | 'po';

  /**
   * The locale code for the translation object.
   */
  locale_code: string;

  /**
   * The timestamp of when the translation was last updated.
   */
  updated_at: string;

  /**
   * The slug of the environment in which the translation exists.
   */
  environment?: string;

  /**
   * An optional namespace for the translation to help categorize your translations.
   */
  namespace?: string;

  /**
   * The SHA hash of the translation data.
   */
  sha?: string;

  /**
   * An optional tenant identifier to scope the translation to a specific tenant.
   */
  tenant?: string;
}

/**
 * A translation object with a content attribute used to update or create a
 * translation.
 */
export interface TranslationRequest {
  /**
   * A JSON encoded string containing the key-value pairs of translation references
   * and translation strings.
   */
  content: string;

  /**
   * Indicates whether content is a JSON encoded object string or a string in the PO
   * format.
   */
  format: 'json' | 'po';
}

/**
 * Wraps the Translation response under the `translation` key.
 */
export interface TranslationRetrieveResponse {
  /**
   * A translation object.
   */
  translation: Translation;
}

/**
 * The response from archiving a translation.
 */
export interface TranslationDeleteResponse {
  /**
   * The result of the archive operation.
   */
  result: string;
}

/**
 * Wraps the Translation response under the `translation` key.
 */
export interface TranslationDiscardResponse {
  /**
   * A translation object.
   */
  translation: Translation;
}

/**
 * Wraps the Translation response under the `translation` key.
 */
export interface TranslationUnarchiveResponse {
  /**
   * A translation object.
   */
  translation: Translation;
}

/**
 * Wraps the Translation response under the `translation` key.
 */
export interface TranslationUpsertResponse {
  /**
   * A translation object.
   */
  translation: Translation;
}

/**
 * Wraps the Translation response under the `translation` key.
 */
export interface TranslationValidateResponse {
  /**
   * A translation object.
   */
  translation: Translation;
}

export interface TranslationRetrieveParams {
  /**
   * Whether to annotate the resource. Only used in the Knock CLI.
   */
  annotate?: boolean;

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

  /**
   * Optionally specify the returned content format. Supports 'json' and 'po'.
   * Defaults to 'json'.
   */
  format?: 'json' | 'po';

  /**
   * Whether to hide uncommitted changes. When true, only committed changes will be
   * returned. When false, both committed and uncommitted changes will be returned.
   */
  hide_uncommitted_changes?: boolean;

  /**
   * A specific namespace to filter translations for.
   */
  namespace?: string;

  /**
   * A specific tenant to scope the translation to.
   */
  tenant?: string;
}

export interface TranslationListParams extends EntriesCursorParams {
  /**
   * Whether to annotate the resource. Only used in the Knock CLI.
   */
  annotate?: boolean;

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

  /**
   * Optionally specify the returned content format. Supports 'json' and 'po'.
   * Defaults to 'json'.
   */
  format?: 'json' | 'po';

  /**
   * Whether to hide uncommitted changes. When true, only committed changes will be
   * returned. When false, both committed and uncommitted changes will be returned.
   */
  hide_uncommitted_changes?: boolean;

  /**
   * A specific locale code to filter translations for.
   */
  locale_code?: string;

  /**
   * A specific namespace to filter translations for.
   */
  namespace?: string;

  /**
   * A specific tenant to filter translations for.
   */
  tenant?: string;
}

export interface TranslationDeleteParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * The namespace of the translation. Omit it for a translation without one.
   */
  namespace?: string;

  /**
   * The tenant of the translation. Omit it for a translation without one.
   */
  tenant?: string;
}

export interface TranslationDiscardParams {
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

  /**
   * Optionally specify the returned content format. Supports 'json' and 'po'.
   * Defaults to 'json'.
   */
  format?: 'json' | 'po';

  /**
   * The namespace of the translation. Omit it for a translation without one.
   */
  namespace?: string;

  /**
   * The tenant of the translation. Omit it for a translation without one.
   */
  tenant?: string;
}

export interface TranslationUnarchiveParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * Optionally specify the returned content format. Supports 'json' and 'po'.
   * Defaults to 'json'.
   */
  format?: 'json' | 'po';

  /**
   * The namespace of the translation. Omit it for a translation without one.
   */
  namespace?: string;

  /**
   * The tenant of the translation. Omit it for a translation without one.
   */
  tenant?: string;
}

export interface TranslationUpsertParams {
  /**
   * Query param: An optional namespace that identifies the translation.
   */
  namespace: string;

  /**
   * Body param: A translation object with a content attribute used to update or
   * create a translation.
   */
  translation: TranslationRequest;

  /**
   * Query param: When used with commit, creates a new version with identical content
   * and commits it if there are no unpublished changes.
   */
  allow_empty?: boolean;

  /**
   * Query param: Whether to annotate the resource. Only used in the Knock CLI.
   */
  annotate?: boolean;

  /**
   * Query param: The slug of a branch to use. When `environment` is omitted, the
   * branch is resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * Query param: Whether to commit the resource at the same time as modifying it.
   */
  commit?: boolean;

  /**
   * Query param: The message to commit the resource with, only used if `commit` is
   * `true`.
   */
  commit_message?: string;

  /**
   * Query param: The environment slug. When omitted, the account's default
   * environment is used.
   */
  environment?: string;

  /**
   * Query param: When set to true, forces the upsert to override existing content
   * regardless of environment restrictions. This bypasses the development-only
   * environment check and origin environment checks.
   */
  force?: boolean;

  /**
   * Query param: Optionally specify the returned content format. Supports 'json' and
   * 'po'. Defaults to 'json'.
   */
  format?: 'json' | 'po';

  /**
   * Query param: An optional tenant to scope the translation to.
   */
  tenant?: string;
}

export interface TranslationValidateParams {
  /**
   * Body param: A translation object with a content attribute used to update or
   * create a translation.
   */
  translation: TranslationRequest;

  /**
   * Query param: The slug of a branch to use. When `environment` is omitted, the
   * branch is resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * Query param: The environment slug. When omitted, the account's default
   * environment is used.
   */
  environment?: string;
}

export declare namespace Translations {
  export {
    type Translation as Translation,
    type TranslationRequest as TranslationRequest,
    type TranslationRetrieveResponse as TranslationRetrieveResponse,
    type TranslationDeleteResponse as TranslationDeleteResponse,
    type TranslationDiscardResponse as TranslationDiscardResponse,
    type TranslationUnarchiveResponse as TranslationUnarchiveResponse,
    type TranslationUpsertResponse as TranslationUpsertResponse,
    type TranslationValidateResponse as TranslationValidateResponse,
    type TranslationsEntriesCursor as TranslationsEntriesCursor,
    type TranslationRetrieveParams as TranslationRetrieveParams,
    type TranslationListParams as TranslationListParams,
    type TranslationDeleteParams as TranslationDeleteParams,
    type TranslationDiscardParams as TranslationDiscardParams,
    type TranslationUnarchiveParams as TranslationUnarchiveParams,
    type TranslationUpsertParams as TranslationUpsertParams,
    type TranslationValidateParams as TranslationValidateParams,
  };
}
