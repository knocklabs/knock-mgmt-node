// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as WorkflowsAPI from './workflows/workflows';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Guides extends APIResource {
  /**
   * Get a guide by its key.
   *
   * @example
   * ```ts
   * const guide = await client.guides.retrieve('guide_key');
   * ```
   */
  retrieve(
    guideKey: string,
    query: GuideRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Guide> {
    return this._client.get(path`/v1/guides/${guideKey}`, { query, ...options });
  }

  /**
   * Returns a paginated list of guides available in a given environment.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const guide of client.guides.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: GuideListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<GuidesEntriesCursor, Guide> {
    return this._client.getAPIList('/v1/guides', EntriesCursor<Guide>, { query, ...options });
  }

  /**
   * Activates (or deactivates) a guide in a given environment. You can either set
   * the active status immediately or schedule it.
   *
   * Note: This immediately enables or disables a guide in a given environment
   * without needing to go through environment promotion.
   *
   * @example
   * ```ts
   * const response = await client.guides.activate('guide_key', {
   *   status: true,
   * });
   * ```
   */
  activate(
    guideKey: string,
    params: GuideActivateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideActivateResponse> {
    const { branch, environment, ...body } = params ?? {};
    return this._client.put(path`/v1/guides/${guideKey}/activate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Returns the audience size and engagement counts for one guide in an environment
   * over a time range.
   *
   * The range defaults to the 14 days before `ending_at`, which defaults to now, and
   * can span at most 90 days. Events are counted in whole UTC hours, so the range is
   * widened to the start of the hour that `starting_at` falls in and the end of the
   * hour that `ending_at` falls in, or now if that's sooner. Ranges are cut to the
   * account's data retention window, and the response returns the range that was
   * counted.
   *
   * Engagement counts are the approximate number of the guide's messages that
   * reached each status at least once, so a message seen twice counts once. The
   * audience size is counted at the time of the request, whatever the range. A guide
   * that hasn't been published in the environment has no audience or messages yet,
   * so its counts are zero.
   *
   * @example
   * ```ts
   * const response = await client.guides.analytics('guide_key');
   * ```
   */
  analytics(
    guideKey: string,
    query: GuideAnalyticsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideAnalyticsResponse> {
    return this._client.get(path`/v1/guides/${guideKey}/analytics`, { query, ...options });
  }

  /**
   * Archives a given guide across all environments.
   *
   * @example
   * ```ts
   * const response = await client.guides.archive('guide_key');
   * ```
   */
  archive(
    guideKey: string,
    params: GuideArchiveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideArchiveResponse> {
    const { environment } = params ?? {};
    return this._client.delete(path`/v1/guides/${guideKey}`, { query: { environment }, ...options });
  }

  /**
   * Discards the uncommitted changes to a guide in a given environment, returning it
   * to its last committed version. Other environments aren't changed.
   *
   * Returns the guide unchanged when it has no uncommitted changes. Returns a 422
   * when the guide has never been committed, or can't be changed in the environment.
   *
   * @example
   * ```ts
   * const response = await client.guides.discard('guide_key');
   * ```
   */
  discard(
    guideKey: string,
    params: GuideDiscardParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideDiscardResponse> {
    const { branch, environment } = params ?? {};
    return this._client.put(path`/v1/guides/${guideKey}/discard`, {
      query: { branch, environment },
      ...options,
    });
  }

  /**
   * Unarchives the newest archive of a guide by key, with every copy archived
   * alongside it in other environments. Each restored copy comes back inactive.
   *
   * Returns a 404 when the key isn't archived, including when an earlier or
   * concurrent request already restored it. Returns a 422 with the code `key_in_use`
   * when a live guide uses the key.
   *
   * @example
   * ```ts
   * const response = await client.guides.unarchive('guide_key');
   * ```
   */
  unarchive(
    guideKey: string,
    params: GuideUnarchiveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideUnarchiveResponse> {
    const { environment } = params ?? {};
    return this._client.put(path`/v1/guides/${guideKey}/unarchive`, { query: { environment }, ...options });
  }

  /**
   * Updates a guide of a given key, or creates a new one if it does not yet exist.
   *
   * The write targets the environment in the request. Accounts that allow writes in
   * every environment can create and update in that environment. Pass force to write
   * outside the request's origin environment. When writes are limited to
   * development, this endpoint accepts the development environment unless force is
   * set.
   *
   * @example
   * ```ts
   * const response = await client.guides.upsert('guide_key', {
   *   guide: {
   *     channel_key: 'in-app-guide',
   *     name: 'Getting Started Guide',
   *     steps: [
   *       {
   *         ref: 'welcome-step',
   *         schema_key: 'tooltip',
   *         schema_semver: '1.0.0',
   *         schema_variant_key: 'default',
   *       },
   *     ],
   *   },
   * });
   * ```
   */
  upsert(
    guideKey: string,
    params: GuideUpsertParams,
    options?: RequestOptions,
  ): APIPromise<GuideUpsertResponse> {
    const { allow_empty, annotate, branch, commit, commit_message, environment, force, ...body } = params;
    return this._client.put(path`/v1/guides/${guideKey}`, {
      query: { allow_empty, annotate, branch, commit, commit_message, environment, force },
      body,
      ...options,
    });
  }

  /**
   * Validates a guide payload without persisting it.
   *
   * Validation uses the environment in the request. Accounts that allow writes in
   * every environment can validate in that environment. When writes are limited to
   * development, this endpoint accepts the development environment.
   *
   * @example
   * ```ts
   * const response = await client.guides.validate('guide_key', {
   *   guide: {
   *     channel_key: 'in-app-guide',
   *     name: 'Getting Started Guide',
   *     steps: [
   *       {
   *         ref: 'welcome-step',
   *         schema_key: 'tooltip',
   *         schema_semver: '1.0.0',
   *         schema_variant_key: 'default',
   *       },
   *     ],
   *   },
   * });
   * ```
   */
  validate(
    guideKey: string,
    params: GuideValidateParams,
    options?: RequestOptions,
  ): APIPromise<GuideValidateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/guides/${guideKey}/validate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }
}

export type GuidesEntriesCursor = EntriesCursor<Guide>;

/**
 * A guide defines an in-app guide that can be displayed to users based on priority
 * and other conditions.
 */
export interface Guide {
  /**
   * Whether the guide is active.
   */
  active: boolean;

  /**
   * The timestamp of when the guide was created.
   */
  created_at: string;

  /**
   * The slug of the environment in which the guide exists.
   */
  environment: string;

  /**
   * The unique key string for the guide object. Must be at minimum 3 characters and
   * at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.
   */
  key: string;

  /**
   * A name for the guide. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * The SHA hash of the guide.
   */
  sha: string;

  /**
   * The timestamp of when the guide was last updated.
   */
  updated_at: string;

  /**
   * A list of activation url patterns that describe when the guide should be shown.
   */
  activation_url_patterns?: Array<GuideActivationURLPattern>;

  /**
   * A list of rules on the current URL's pathname that describe when the guide
   * should be shown. Can't be combined with `activation_url_patterns`.
   */
  activation_url_rules?: Array<GuideActivationURLRule>;

  /**
   * The time the guide is scheduled to become active, set by activating the guide
   * with a `from` time. (read-only).
   */
  active_from?: string | null;

  /**
   * The time the guide is scheduled to become inactive, set by activating the guide
   * with an `until` time. (read-only).
   */
  active_until?: string | null;

  /**
   * The key of the channel in which the guide exists.
   */
  channel_key?: string;

  /**
   * An arbitrary string attached to a guide object. Useful for adding notes about
   * the guide for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string | null;

  /**
   * A group of conditions to be evaluated.
   */
  guide_audience_conditions?: WorkflowsAPI.ConditionGroup | null;

  /**
   * Whether engagement with the guide (seen, interacted, archived) is tracked per
   * tenant rather than once per user. Only available when per-tenant guide scoping
   * is enabled for the account.
   */
  scoped_per_tenant?: boolean;

  /**
   * The semver of the guide.
   */
  semver?: string;

  /**
   * A list of guide step objects in the guide.
   */
  steps?: Array<GuideStep>;

  /**
   * Use tags to organize resources internally within your account. For example, by
   * team or product area.
   */
  tags?: Array<string>;

  /**
   * The key of the target audience for the guide. When not set, will default to
   * targeting all users.
   */
  target_audience_key?: string | null;

  /**
   * Whether a user must be a member of the target audience within the current tenant
   * to see the guide. Only returned when `target_audience_key` is set.
   */
  target_audience_strict_tenancy?: boolean;

  /**
   * A group of conditions to be evaluated.
   */
  target_property_conditions?: WorkflowsAPI.ConditionGroup | null;

  /**
   * The type of the guide. This is derived from the message type of the guide steps.
   */
  type?: string;

  /**
   * Whether the guide is valid.
   */
  valid?: boolean;
}

/**
 * A rule that controls when a guide should be shown based on the user's location
 * in the application. At least one of `pathname` or `search` must be provided.
 */
export interface GuideActivationURLPattern {
  /**
   * Whether to allow or block the guide at the specified location.
   */
  directive: 'allow' | 'block';

  /**
   * The URL pathname pattern to match against. Must be a valid URI path.
   */
  pathname?: string;

  /**
   * The URL query string pattern to match against (without the leading '?').
   * Supports URLPattern API syntax.
   */
  search?: string;
}

/**
 * A rule that allows or blocks a guide based on the pathname of the user's current
 * URL.
 */
export interface GuideActivationURLRule {
  /**
   * The value to compare the URL part with.
   */
  argument: string;

  /**
   * Whether to allow or block the guide when the rule matches.
   */
  directive: 'allow' | 'block';

  /**
   * How to compare the URL part with the argument.
   */
  operator: 'equal_to' | 'contains';

  /**
   * The part of the URL to match against.
   */
  variable: 'pathname';
}

/**
 * A request to create or update a guide.
 */
export interface GuideRequest {
  /**
   * The key of the channel in which the guide exists.
   */
  channel_key: string;

  /**
   * A name for the guide. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * A list of guide step objects in the guide.
   */
  steps: Array<GuideStep>;

  /**
   * A list of activation url patterns that describe when the guide should be shown.
   */
  activation_url_patterns?: Array<GuideActivationURLPattern>;

  /**
   * A list of rules on the current URL's pathname that describe when the guide
   * should be shown. Can't be combined with `activation_url_patterns`.
   */
  activation_url_rules?: Array<GuideActivationURLRule>;

  /**
   * An arbitrary string attached to a guide object. Useful for adding notes about
   * the guide for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string | null;

  /**
   * A group of conditions to be evaluated.
   */
  guide_audience_conditions?: WorkflowsAPI.ConditionGroup | null;

  /**
   * Whether engagement with the guide (seen, interacted, archived) is tracked per
   * tenant rather than once per user. Only available when per-tenant guide scoping
   * is enabled for the account.
   */
  scoped_per_tenant?: boolean;

  /**
   * Use tags to organize resources internally within your account. For example, by
   * team or product area.
   */
  tags?: Array<string>;

  /**
   * The key of the target audience for the guide. When not set, will default to
   * targeting all users.
   */
  target_audience_key?: string | null;

  /**
   * Whether a user must be a member of the target audience within the current tenant
   * to see the guide. Only returned when `target_audience_key` is set.
   */
  target_audience_strict_tenancy?: boolean;

  /**
   * A group of conditions to be evaluated.
   */
  target_property_conditions?: WorkflowsAPI.ConditionGroup | null;
}

/**
 * A step in a guide that corresponds to a piece of UI and its content.
 */
export interface GuideStep {
  /**
   * The unique reference string for the step. Must be at minimum 3 characters and at
   * maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.
   */
  ref: string;

  /**
   * The key of the template schema to use for this step.
   */
  schema_key: string;

  /**
   * The semantic version of the template schema to use.
   */
  schema_semver: string;

  /**
   * The key of the template schema variant to use.
   */
  schema_variant_key: string;

  /**
   * A JSON Schema for the step's `values`, built from its message type variant. Only
   * returned when the request sets `include_json_schema=true`.
   */
  json_schema?: { [key: string]: unknown };

  /**
   * A name for the step.
   */
  name?: string;

  /**
   * A map of values that make up the step's content. Each value must conform to its
   * respective template schema field settings.
   */
  values?: { [key: string]: unknown };
}

/**
 * Wraps the Guide response under the `guide` key.
 */
export interface GuideActivateResponse {
  /**
   * A guide defines an in-app guide that can be displayed to users based on priority
   * and other conditions.
   */
  guide: Guide;
}

/**
 * The audience size and engagement counts for one guide in an environment over a
 * time range.
 */
export interface GuideAnalyticsResponse {
  /**
   * The number of users the guide targets at the time of the request, whatever the
   * range: the members of its target audience, or every user in the environment when
   * it has none.
   */
  audience_count: number;

  /**
   * The end of the range that was counted: the end of the hour that the requested
   * end falls in, or now if that's sooner.
   */
  ending_at: string;

  /**
   * Engagement with the guide's messages.
   */
  engagement: GuideAnalyticsResponse.Engagement;

  /**
   * The start of the range that was counted, on the hour. Later than the requested
   * start when the account's data retention window cut the range.
   */
  starting_at: string;
}

export namespace GuideAnalyticsResponse {
  /**
   * Engagement with the guide's messages.
   */
  export interface Engagement {
    /**
     * The approximate number of the guide's messages that reached each engagement
     * status at least once. A message seen twice counts once.
     */
    messages: Engagement.Messages;
  }

  export namespace Engagement {
    /**
     * The approximate number of the guide's messages that reached each engagement
     * status at least once. A message seen twice counts once.
     */
    export interface Messages {
      /**
       * Messages archived.
       */
      archived: number;

      /**
       * Messages interacted with.
       */
      interacted: number;

      /**
       * Messages seen.
       */
      seen: number;
    }
  }
}

/**
 * The response from archiving a guide.
 */
export interface GuideArchiveResponse {
  /**
   * The result of the archive operation.
   */
  result: string;
}

/**
 * Wraps the Guide response under the `guide` key.
 */
export interface GuideDiscardResponse {
  /**
   * A guide defines an in-app guide that can be displayed to users based on priority
   * and other conditions.
   */
  guide: Guide;
}

/**
 * Wraps the Guide response under the `guide` key.
 */
export interface GuideUnarchiveResponse {
  /**
   * A guide defines an in-app guide that can be displayed to users based on priority
   * and other conditions.
   */
  guide: Guide;
}

/**
 * Wraps the Guide response under the `guide` key.
 */
export interface GuideUpsertResponse {
  /**
   * A guide defines an in-app guide that can be displayed to users based on priority
   * and other conditions.
   */
  guide: Guide;
}

/**
 * Wraps the Guide response under the `guide` key.
 */
export interface GuideValidateResponse {
  /**
   * A guide defines an in-app guide that can be displayed to users based on priority
   * and other conditions.
   */
  guide: Guide;
}

export interface GuideRetrieveParams {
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
   * Whether to hide uncommitted changes. When true, only committed changes will be
   * returned. When false, both committed and uncommitted changes will be returned.
   */
  hide_uncommitted_changes?: boolean;

  /**
   * Whether to include a `json_schema` for each step's `values`, built from its
   * message type variant.
   */
  include_json_schema?: boolean;
}

export interface GuideListParams extends EntriesCursorParams {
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
   * Whether to hide uncommitted changes. When true, only committed changes will be
   * returned. When false, both committed and uncommitted changes will be returned.
   */
  hide_uncommitted_changes?: boolean;

  /**
   * Whether to include a `json_schema` for each step's `values`, built from its
   * message type variant.
   */
  include_json_schema?: boolean;
}

export type GuideActivateParams =
  | GuideActivateParams.GuideBooleanActivationParams
  | GuideActivateParams.GuideScheduledActivationParams;

export declare namespace GuideActivateParams {
  export interface GuideBooleanActivationParams {
    /**
     * Body param: Whether to activate or deactivate the guide.
     */
    status: boolean;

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

  export interface GuideScheduledActivationParams {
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

    /**
     * Body param: When to activate the guide. If provided, the guide will be scheduled
     * to activate at this time. Must be in ISO 8601 UTC format.
     */
    from?: string;

    /**
     * Body param: When to deactivate the guide. If provided, the guide will be
     * scheduled to deactivate at this time. Must be in ISO 8601 UTC format.
     */
    until?: string;
  }
}

export interface GuideAnalyticsParams {
  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * The end of the range, as an RFC 3339 timestamp. Defaults to now.
   */
  ending_at?: string;

  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * The start of the range, as an RFC 3339 timestamp. Defaults to the start of the
   * UTC day 14 days before `ending_at`.
   */
  starting_at?: string;
}

export interface GuideArchiveParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface GuideDiscardParams {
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

export interface GuideUnarchiveParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface GuideUpsertParams {
  /**
   * Body param: A request to create or update a guide.
   */
  guide: GuideRequest;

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
}

export interface GuideValidateParams {
  /**
   * Body param: A request to create or update a guide.
   */
  guide: GuideRequest;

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

export declare namespace Guides {
  export {
    type Guide as Guide,
    type GuideActivationURLPattern as GuideActivationURLPattern,
    type GuideActivationURLRule as GuideActivationURLRule,
    type GuideRequest as GuideRequest,
    type GuideStep as GuideStep,
    type GuideActivateResponse as GuideActivateResponse,
    type GuideAnalyticsResponse as GuideAnalyticsResponse,
    type GuideArchiveResponse as GuideArchiveResponse,
    type GuideDiscardResponse as GuideDiscardResponse,
    type GuideUnarchiveResponse as GuideUnarchiveResponse,
    type GuideUpsertResponse as GuideUpsertResponse,
    type GuideValidateResponse as GuideValidateResponse,
    type GuidesEntriesCursor as GuidesEntriesCursor,
    type GuideRetrieveParams as GuideRetrieveParams,
    type GuideListParams as GuideListParams,
    type GuideActivateParams as GuideActivateParams,
    type GuideAnalyticsParams as GuideAnalyticsParams,
    type GuideArchiveParams as GuideArchiveParams,
    type GuideDiscardParams as GuideDiscardParams,
    type GuideUnarchiveParams as GuideUnarchiveParams,
    type GuideUpsertParams as GuideUpsertParams,
    type GuideValidateParams as GuideValidateParams,
  };
}
