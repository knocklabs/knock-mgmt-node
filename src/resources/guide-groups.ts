// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as GuideGroupsAPI from './guide-groups';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Guides let you define in-app guides that can be displayed to users based on priority and other conditions.
 */
export class GuideGroups extends APIResource {
  /**
   * Returns a guide group by its key. The display sequence lists every guide in the
   * environment that isn't archived. Returns a 404 for any key other than `default`.
   *
   * @example
   * ```ts
   * const guideGroup = await client.guideGroups.retrieve(
   *   'guide_group_key',
   * );
   * ```
   */
  retrieve(
    guideGroupKey: string,
    query: GuideGroupRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideGroup> {
    return this._client.get(path`/v1/guide_groups/${guideGroupKey}`, { query, ...options });
  }

  /**
   * Updates a guide group's display interval, preview URL, and display sequence.
   * Every field is optional, and a field left out stays as it is. Pass null to clear
   * the display interval or the preview URL.
   *
   * The display sequence replaces the whole order and needs both lists. Each key
   * must name a guide in the environment that isn't archived, and may appear only
   * once. Guides left out keep their relative order and go to the back as throttled.
   *
   * The change applies to the environment immediately, including production. It is
   * not committed or promoted. Nothing changes when any field is invalid. Returns a
   * 404 for any key other than `default`.
   *
   * @example
   * ```ts
   * const guideGroup = await client.guideGroups.update(
   *   'guide_group_key',
   *   { guide_group: {} },
   * );
   * ```
   */
  update(
    guideGroupKey: string,
    params: GuideGroupUpdateParams,
    options?: RequestOptions,
  ): APIPromise<GuideGroupUpdateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/guide_groups/${guideGroupKey}`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Returns the guide groups in a given environment. Each environment has one group,
   * with the key `default`.
   *
   * @example
   * ```ts
   * const guideGroups = await client.guideGroups.list();
   * ```
   */
  list(
    query: GuideGroupListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<GuideGroupListResponse> {
    return this._client.get('/v1/guide_groups', { query, ...options });
  }
}

/**
 * A guide group sets the order guides are shown in and how long to wait between
 * them. Each environment has one group, with the key `default`, that holds every
 * guide in the environment.
 */
export interface GuideGroup {
  /**
   * The timestamp of when the guide group was created.
   */
  created_at: string;

  /**
   * How long to wait after one throttled guide is shown before showing the next, as
   * a unit and a value.
   */
  display_interval: GuideGroupDisplayInterval | null;

  /**
   * The order the group's guides are shown in, as lists of guide keys. Unthrottled
   * guides come first.
   */
  display_sequence: GuideGroupDisplaySequence;

  /**
   * The key of the guide group. Always `default`.
   */
  key: string;

  /**
   * The name of the guide group.
   */
  name: string;

  /**
   * The URL that guide previews open, unless a guide sets its own.
   */
  preview_url: string | null;

  /**
   * The timestamp of when the guide group was last updated.
   */
  updated_at: string;
}

/**
 * How long to wait after one throttled guide is shown before showing the next, as
 * a unit and a value.
 */
export interface GuideGroupDisplayInterval {
  /**
   * The unit of time.
   */
  unit: 'minutes' | 'hours' | 'days';

  /**
   * The number of units. Must be greater than 0.
   */
  value: number;
}

/**
 * The order the group's guides are shown in, as lists of guide keys. Unthrottled
 * guides come first.
 */
export interface GuideGroupDisplaySequence {
  /**
   * The keys of the guides that wait for the group's display interval, in display
   * order.
   */
  throttled: Array<string>;

  /**
   * The keys of the guides that skip the group's display interval, in display order.
   */
  unthrottled: Array<string>;
}

/**
 * Wraps the GuideGroup response under the `guide_group` key.
 */
export interface GuideGroupUpdateResponse {
  /**
   * A guide group sets the order guides are shown in and how long to wait between
   * them. Each environment has one group, with the key `default`, that holds every
   * guide in the environment.
   */
  guide_group: GuideGroup;
}

/**
 * A paginated list of GuideGroup. Contains a list of entries and page information.
 */
export interface GuideGroupListResponse {
  /**
   * A list of entries.
   */
  entries: Array<GuideGroup>;

  /**
   * The information about a paginated result.
   */
  page_info: Shared.PageInfo;
}

export interface GuideGroupRetrieveParams {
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

export interface GuideGroupUpdateParams {
  /**
   * Body param: The guide group fields to change. Every field is optional, and a
   * field left out stays as it is.
   */
  guide_group: GuideGroupUpdateParams.GuideGroup;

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

export namespace GuideGroupUpdateParams {
  /**
   * The guide group fields to change. Every field is optional, and a field left out
   * stays as it is.
   */
  export interface GuideGroup {
    /**
     * How long to wait after one throttled guide is shown before showing the next, as
     * a unit and a value.
     */
    display_interval?: GuideGroupsAPI.GuideGroupDisplayInterval | null;

    /**
     * The order the group's guides are shown in, as lists of guide keys. Unthrottled
     * guides come first.
     */
    display_sequence?: GuideGroupsAPI.GuideGroupDisplaySequence;

    /**
     * An http or https URL that guide previews open, unless a guide sets its own. Pass
     * null to clear it.
     */
    preview_url?: string | null;
  }
}

export interface GuideGroupListParams {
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

export declare namespace GuideGroups {
  export {
    type GuideGroup as GuideGroup,
    type GuideGroupDisplayInterval as GuideGroupDisplayInterval,
    type GuideGroupDisplaySequence as GuideGroupDisplaySequence,
    type GuideGroupUpdateResponse as GuideGroupUpdateResponse,
    type GuideGroupListResponse as GuideGroupListResponse,
    type GuideGroupRetrieveParams as GuideGroupRetrieveParams,
    type GuideGroupUpdateParams as GuideGroupUpdateParams,
    type GuideGroupListParams as GuideGroupListParams,
  };
}
