// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as ChannelsAPI from './channels';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ChannelGroups extends APIResource {
  /**
   * Get a channel group by its key.
   *
   * @example
   * ```ts
   * const channelGroup = await client.channelGroups.retrieve(
   *   'channel_group_key',
   * );
   * ```
   */
  retrieve(channelGroupKey: string, options?: RequestOptions): APIPromise<ChannelGroup> {
    return this._client.get(path`/v1/channel_groups/${channelGroupKey}`, options);
  }

  /**
   * Returns a paginated list of channel groups. Note: the list of channel groups is
   * across the entire account, not scoped to an environment.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const channelGroup of client.channelGroups.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ChannelGroupListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ChannelGroupsEntriesCursor, ChannelGroup> {
    return this._client.getAPIList('/v1/channel_groups', EntriesCursor<ChannelGroup>, { query, ...options });
  }

  /**
   * Archives (soft deletes) a channel group by key. Channel groups are account-wide,
   * so this deletes the group in every environment.
   *
   * Returns a 422 with the code `channel_group_in_use` while a workflow that isn't
   * archived, or a broadcast that hasn't been sent, targets the group in any
   * environment or branch. Knock checks both a workflow's saved changes and its
   * published version. Deleting a group frees its key, so upserting the same key
   * afterward creates a new channel group.
   *
   * @example
   * ```ts
   * await client.channelGroups.delete('channel_group_key');
   * ```
   */
  delete(channelGroupKey: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/channel_groups/${channelGroupKey}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Creates or updates a channel group by key. Channel groups are account-wide, so a
   * change takes effect immediately in every environment, without a commit.
   *
   * When `operator` is `any` and the group has more than one rule, every rule except
   * the last must be an `if` or `unless` rule. Returns a 422 when an `always` rule
   * comes before the last rule.
   *
   * @example
   * ```ts
   * const response = await client.channelGroups.upsert(
   *   'channel_group_key',
   *   {
   *     channel_group: {
   *       channel_type: 'push',
   *       name: 'Push Notification Group',
   *     },
   *   },
   * );
   * ```
   */
  upsert(
    channelGroupKey: string,
    body: ChannelGroupUpsertParams,
    options?: RequestOptions,
  ): APIPromise<ChannelGroupUpsertResponse> {
    return this._client.put(path`/v1/channel_groups/${channelGroupKey}`, { body, ...options });
  }
}

export type ChannelGroupsEntriesCursor = EntriesCursor<ChannelGroup>;

/**
 * A group of channels with rules for when they are applicable.
 */
export interface ChannelGroup {
  /**
   * Rules for determining which channels should be used.
   */
  channel_rules: Array<ChannelGroupRule>;

  /**
   * The type of channels contained in this group.
   */
  channel_type: 'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http';

  /**
   * The timestamp of when the channel group was created.
   */
  created_at: string;

  /**
   * Unique identifier for the channel group within a project.
   */
  key: string;

  /**
   * The human-readable name of the channel group.
   */
  name: string;

  /**
   * How many matching rules send. `any` sends through the first matching rule's
   * channel only. `all` sends through every matching rule's channel.
   */
  operator: 'any' | 'all';

  /**
   * Whether this channel group was created by the system or a user.
   */
  source: 'system' | 'user';

  /**
   * The timestamp of when the channel group was last updated.
   */
  updated_at: string;

  /**
   * The timestamp of when the channel group was archived (soft deleted).
   */
  archived_at?: string | null;

  /**
   * The resources where this channel group is visible as a step destination (e.g.
   * workflow, broadcast).
   */
  visible_in?: Array<'workflow' | 'broadcast'>;
}

/**
 * A rule that determines if a channel should be executed as part of a channel
 * group.
 */
export interface ChannelGroupRule {
  /**
   * A configured channel, which is a way to route messages to a provider.
   */
  channel: ChannelsAPI.Channel;

  /**
   * The timestamp of when the rule was created.
   */
  created_at: string;

  /**
   * The order index of this rule within the channel group.
   */
  index: number;

  /**
   * The type of rule (if = conditional, unless = negative conditional, always =
   * always apply).
   */
  rule_type: 'if' | 'unless' | 'always';

  /**
   * The timestamp of when the rule was last updated.
   */
  updated_at: string;

  /**
   * For conditional rules, the value to compare against. For `is_in_random_cohort`,
   * a 0–100 percentage with at most one decimal place.
   */
  argument?: string | null;

  /**
   * For conditional rules, the operator to apply. For `is_in_random_cohort`,
   * `variable` must be `recipient.id` and `argument` is a 0–100 percentage.
   */
  operator?:
    | 'equal_to'
    | 'not_equal_to'
    | 'greater_than'
    | 'less_than'
    | 'greater_than_or_equal_to'
    | 'less_than_or_equal_to'
    | 'contains'
    | 'not_contains'
    | 'contains_all'
    | 'not_contains_all'
    | 'is_timestamp_before'
    | 'is_timestamp_on_or_after'
    | 'is_timestamp_between'
    | 'is_between'
    | 'empty'
    | 'not_empty'
    | 'exists'
    | 'not_exists'
    | 'is_timestamp'
    | 'is_timestamp_before_now'
    | 'is_timestamp_on_or_after_now'
    | 'is_audience_member'
    | 'is_not_audience_member'
    | 'is_in_random_cohort'
    | null;

  /**
   * For conditional rules, the variable to evaluate. For `is_in_random_cohort`, must
   * be `recipient.id`.
   */
  variable?: string | null;
}

/**
 * Wraps the ChannelGroup response under the `channel_group` key.
 */
export interface ChannelGroupUpsertResponse {
  /**
   * A group of channels with rules for when they are applicable.
   */
  channel_group: ChannelGroup;
}

export interface ChannelGroupListParams extends EntriesCursorParams {}

export interface ChannelGroupUpsertParams {
  /**
   * A request to create or update a channel group.
   */
  channel_group: ChannelGroupUpsertParams.ChannelGroup;
}

export namespace ChannelGroupUpsertParams {
  /**
   * A request to create or update a channel group.
   */
  export interface ChannelGroup {
    /**
     * The type of channels contained in this group.
     */
    channel_type: 'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http';

    /**
     * The human-readable name of the channel group.
     */
    name: string;

    /**
     * Rules for determining which channels should be used.
     */
    channel_rules?: Array<ChannelGroup.ChannelRule>;

    /**
     * How many matching rules send. `any` sends through the first matching rule's
     * channel only. `all` sends through every matching rule's channel. Defaults to
     * `any`.
     */
    operator?: 'any' | 'all';

    /**
     * Optional. Where the channel group is visible as a step destination. Defaults to
     * both workflow and broadcast when creating; omitted on update preserves the
     * existing value.
     */
    visible_in?: Array<'workflow' | 'broadcast'>;
  }

  export namespace ChannelGroup {
    /**
     * A rule that determines if a channel should be executed as part of a channel
     * group.
     */
    export interface ChannelRule {
      /**
       * The key of the channel this rule applies to.
       */
      channel_key: string;

      /**
       * The type of rule (if = conditional, unless = negative conditional, always =
       * always apply).
       */
      rule_type: 'if' | 'unless' | 'always';

      /**
       * For conditional rules, the value to compare against. Required for `if` and
       * `unless` rules unless the operator takes no value, such as `exists`. For
       * `is_in_random_cohort`, a 0–100 percentage with at most one decimal place.
       */
      argument?: string | null;

      /**
       * The order index of this rule within the channel group.
       */
      index?: number;

      /**
       * For conditional rules, the operator to apply. Required for `if` and `unless`
       * rules. For `is_in_random_cohort`, `variable` must be `recipient.id` and
       * `argument` is a 0–100 percentage.
       */
      operator?:
        | 'equal_to'
        | 'not_equal_to'
        | 'greater_than'
        | 'less_than'
        | 'greater_than_or_equal_to'
        | 'less_than_or_equal_to'
        | 'contains'
        | 'not_contains'
        | 'contains_all'
        | 'not_contains_all'
        | 'is_timestamp_before'
        | 'is_timestamp_on_or_after'
        | 'is_timestamp_between'
        | 'is_between'
        | 'empty'
        | 'not_empty'
        | 'exists'
        | 'not_exists'
        | 'is_timestamp'
        | 'is_timestamp_before_now'
        | 'is_timestamp_on_or_after_now'
        | 'is_audience_member'
        | 'is_not_audience_member'
        | 'is_in_random_cohort'
        | null;

      /**
       * For conditional rules, the variable to evaluate. Required for `if` and `unless`
       * rules, except with an audience operator. For `is_in_random_cohort`, must be
       * `recipient.id`.
       */
      variable?: string | null;
    }
  }
}

export declare namespace ChannelGroups {
  export {
    type ChannelGroup as ChannelGroup,
    type ChannelGroupRule as ChannelGroupRule,
    type ChannelGroupUpsertResponse as ChannelGroupUpsertResponse,
    type ChannelGroupsEntriesCursor as ChannelGroupsEntriesCursor,
    type ChannelGroupListParams as ChannelGroupListParams,
    type ChannelGroupUpsertParams as ChannelGroupUpsertParams,
  };
}
