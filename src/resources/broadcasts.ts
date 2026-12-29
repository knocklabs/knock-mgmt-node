// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as GoalsAPI from './goals/goals';
import * as WorkflowsAPI from './workflows/workflows';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Broadcasts extends APIResource {
  /**
   * Get a broadcast by its key in a given environment.
   *
   * @example
   * ```ts
   * const broadcast = await client.broadcasts.retrieve(
   *   'broadcast_key',
   * );
   * ```
   */
  retrieve(
    broadcastKey: string,
    query: BroadcastRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Broadcast> {
    return this._client.get(path`/v1/broadcasts/${broadcastKey}`, { query, ...options });
  }

  /**
   * Returns a paginated list of broadcasts available in a given environment. The
   * broadcasts are returned ordered by creation time (newest first).
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const broadcast of client.broadcasts.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: BroadcastListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<BroadcastsEntriesCursor, Broadcast> {
    return this._client.getAPIList('/v1/broadcasts', EntriesCursor<Broadcast>, { query, ...options });
  }

  /**
   * Archives a broadcast in a given environment. A broadcast lives in one
   * environment, so no other environment is changed.
   *
   * Archiving renames the broadcast's key, so a new broadcast can use the key. It
   * also cancels a scheduled send, returning the broadcast to draft, and detaches
   * its goal. A sent broadcast can be archived too. Restore it with the unarchive
   * endpoint, using its original key.
   *
   * Returns a 404 when no live broadcast has the key, including when it's already
   * archived.
   *
   * @example
   * ```ts
   * const broadcast = await client.broadcasts.delete(
   *   'broadcast_key',
   * );
   * ```
   */
  delete(
    broadcastKey: string,
    params: BroadcastDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BroadcastDeleteResponse> {
    const { branch, environment } = params ?? {};
    return this._client.delete(path`/v1/broadcasts/${broadcastKey}`, {
      query: { branch, environment },
      ...options,
    });
  }

  /**
   * Returns recipient, run, message and engagement counts for one sent broadcast in
   * an environment, over all of the broadcast's messages since it was sent.
   *
   * Message and engagement counts are the number of the broadcast's messages that
   * reached each status. A message read twice counts once.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.analytics(
   *   'broadcast_key',
   * );
   * ```
   */
  analytics(
    broadcastKey: string,
    query: BroadcastAnalyticsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BroadcastAnalyticsResponse> {
    return this._client.get(path`/v1/broadcasts/${broadcastKey}/analytics`, { query, ...options });
  }

  /**
   * Cancels sending a scheduled broadcast. The broadcast will return to draft
   * status.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.cancel(
   *   'broadcast_key',
   * );
   * ```
   */
  cancel(
    broadcastKey: string,
    params: BroadcastCancelParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BroadcastCancelResponse> {
    const { branch, environment } = params ?? {};
    return this._client.put(path`/v1/broadcasts/${broadcastKey}/cancel`, {
      query: { branch, environment },
      ...options,
    });
  }

  /**
   * Runs the current version of a broadcast for the provided recipient without
   * publishing the broadcast.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.run(
   *   'broadcast_key',
   *   { recipient: { id: 'user_1' } },
   * );
   * ```
   */
  run(
    broadcastKey: string,
    params: BroadcastRunParams,
    options?: RequestOptions,
  ): APIPromise<BroadcastRunResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/broadcasts/${broadcastKey}/run`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Sends a broadcast immediately or schedules it to send at a future time.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.send(
   *   'broadcast_key',
   * );
   * ```
   */
  send(
    broadcastKey: string,
    params: BroadcastSendParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BroadcastSendResponse> {
    const { branch, environment, ...body } = params ?? {};
    return this._client.put(path`/v1/broadcasts/${broadcastKey}/send`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Restores an archived broadcast in a given environment by its original key. When
   * the key was archived more than once, the most recent archive is restored.
   *
   * A broadcast that was scheduled when it was archived comes back as a draft, and a
   * sent broadcast stays sent.
   *
   * Returns a 404 when the key isn't archived in the environment, including when an
   * earlier or concurrent request already restored it. Returns a 422 with the code
   * `key_in_use` when a live broadcast uses the key.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.unarchive(
   *   'broadcast_key',
   * );
   * ```
   */
  unarchive(
    broadcastKey: string,
    params: BroadcastUnarchiveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BroadcastUnarchiveResponse> {
    const { branch, environment } = params ?? {};
    return this._client.put(path`/v1/broadcasts/${broadcastKey}/unarchive`, {
      query: { branch, environment },
      ...options,
    });
  }

  /**
   * Updates a broadcast of a given key, or creates a new one if it does not yet
   * exist.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.upsert(
   *   'broadcast_key',
   *   {
   *     broadcast: {
   *       name: 'My Broadcast',
   *       steps: [
   *         {
   *           ref: 'channel_1',
   *           template: {
   *             markdown_body: 'Hello **{{ recipient.name }}**',
   *           },
   *           type: 'channel',
   *         },
   *       ],
   *     },
   *   },
   * );
   * ```
   */
  upsert(
    broadcastKey: string,
    params: BroadcastUpsertParams,
    options?: RequestOptions,
  ): APIPromise<BroadcastUpsertResponse> {
    const { annotate, branch, environment, ...body } = params;
    return this._client.put(path`/v1/broadcasts/${broadcastKey}`, {
      query: { annotate, branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Validates a broadcast payload without persisting it.
   *
   * @example
   * ```ts
   * const response = await client.broadcasts.validate(
   *   'broadcast_key',
   *   {
   *     broadcast: {
   *       name: 'My Broadcast',
   *       steps: [
   *         {
   *           ref: 'channel_1',
   *           template: {
   *             markdown_body: 'Hello **{{ recipient.name }}**',
   *           },
   *           type: 'channel',
   *         },
   *       ],
   *     },
   *   },
   * );
   * ```
   */
  validate(
    broadcastKey: string,
    params: BroadcastValidateParams,
    options?: RequestOptions,
  ): APIPromise<BroadcastValidateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/broadcasts/${broadcastKey}/validate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }
}

export type BroadcastsEntriesCursor = EntriesCursor<Broadcast>;

/**
 * The number of message status events of each kind.
 */
export interface AnalyticsMessageCounts {
  /**
   * Messages that bounced.
   */
  bounced: number;

  /**
   * Messages created.
   */
  created: number;

  /**
   * Messages the provider reported as delivered.
   */
  delivered: number;

  /**
   * Messages that weren't sent because the channel is in sandbox mode.
   */
  not_sent: number;

  /**
   * Messages sent to the provider.
   */
  sent: number;

  /**
   * Messages the provider reported as undelivered.
   */
  undelivered: number;
}

/**
 * Engagement with messages.
 */
export interface AnalyticsMessageEngagement {
  /**
   * The number of messages that reached each engagement status at least once. A
   * message read twice counts once.
   */
  messages: AnalyticsMessageEngagement.Messages;
}

export namespace AnalyticsMessageEngagement {
  /**
   * The number of messages that reached each engagement status at least once. A
   * message read twice counts once.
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
     * Messages with a tracked link that was clicked.
     */
    link_clicked: number;

    /**
     * Messages read.
     */
    read: number;

    /**
     * Messages seen.
     */
    seen: number;
  }
}

/**
 * A broadcast object.
 */
export interface Broadcast {
  /**
   * The timestamp of when the broadcast was created. (read-only).
   */
  created_at: string;

  /**
   * The slug of the environment in which the broadcast exists. (read-only).
   */
  environment: string;

  /**
   * The unique key string for the broadcast object. Must be at minimum 3 characters
   * and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.
   */
  key: string;

  /**
   * A name for the broadcast. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * The SHA hash of the workflow data. (read-only).
   */
  sha: string;

  /**
   * The current status of the broadcast. One of: `draft`, `scheduled`, `sent`.
   */
  status: 'draft' | 'scheduled' | 'sent';

  /**
   * A list of broadcast step objects in the broadcast. Broadcasts support channel,
   * delay, branch, random cohort, update data, update object, update tenant, update
   * user, and wait for event steps.
   */
  steps: Array<
    | WorkflowsAPI.WorkflowWebhookStep
    | WorkflowsAPI.WorkflowInAppFeedStep
    | WorkflowsAPI.WorkflowInAppGuideStep
    | WorkflowsAPI.WorkflowChatStep
    | WorkflowsAPI.WorkflowSMSStep
    | WorkflowsAPI.WorkflowPushStep
    | WorkflowsAPI.WorkflowEmailStep
    | WorkflowsAPI.WorkflowBranchStep
    | WorkflowsAPI.WorkflowDelayStep
    | WorkflowsAPI.WorkflowRandomCohortStep
    | WorkflowsAPI.WorkflowUpdateDataStep
    | WorkflowsAPI.WorkflowUpdateObjectStep
    | WorkflowsAPI.WorkflowUpdateTenantStep
    | WorkflowsAPI.WorkflowUpdateUserStep
    | WorkflowWaitForEventStep
  >;

  /**
   * The timestamp of when the broadcast was last updated. (read-only).
   */
  updated_at: string;

  /**
   * Whether the broadcast and its steps are in a valid state. (read-only).
   */
  valid: boolean;

  /**
   * The timestamp of when the broadcast was archived.
   */
  archived_at?: string | null;

  /**
   * A list of categories that the broadcast belongs to.
   */
  categories?: Array<string>;

  /**
   * An arbitrary string attached to a broadcast object. Useful for adding notes
   * about the broadcast for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string;

  /**
   * The timestamp of when the broadcast is scheduled to be sent.
   */
  scheduled_at?: string | null;

  /**
   * The timestamp of when the broadcast was sent. (read-only).
   */
  sent_at?: string | null;

  /**
   * A map of broadcast settings.
   */
  settings?: Broadcast.Settings;

  /**
   * A list of resource tags attached to the broadcast. Tags must exist in the
   * project's tag catalog.
   */
  tags?: Array<string>;

  /**
   * The key of the audience to target for this broadcast.
   */
  target_audience_key?: string;
}

export namespace Broadcast {
  /**
   * A map of broadcast settings.
   */
  export interface Settings {
    /**
     * Whether the broadcast is commercial. Defaults to true.
     */
    is_commercial?: boolean;

    /**
     * Whether to ignore recipient preferences for a given type of notification. If
     * true, will send for every channel in the workflow even if the recipient has
     * opted out of a certain kind. Defaults to false.
     */
    override_preferences?: boolean;
  }
}

/**
 * A broadcast request for upserting a broadcast.
 */
export interface BroadcastRequest {
  /**
   * A name for the broadcast. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * A list of broadcast step objects in the broadcast. Broadcasts support channel,
   * delay, branch, random cohort, update data, update object, update tenant, update
   * user, and wait for event steps.
   */
  steps: Array<
    | WorkflowsAPI.WorkflowWebhookStep
    | WorkflowsAPI.WorkflowInAppFeedStep
    | WorkflowsAPI.WorkflowInAppGuideStep
    | WorkflowsAPI.WorkflowChatStep
    | WorkflowsAPI.WorkflowSMSStep
    | WorkflowsAPI.WorkflowPushStep
    | WorkflowsAPI.WorkflowEmailStep
    | WorkflowsAPI.WorkflowBranchStep
    | WorkflowsAPI.WorkflowDelayStep
    | WorkflowsAPI.WorkflowRandomCohortStep
    | WorkflowsAPI.WorkflowUpdateDataStep
    | WorkflowsAPI.WorkflowUpdateObjectStep
    | WorkflowsAPI.WorkflowUpdateTenantStep
    | WorkflowsAPI.WorkflowUpdateUserStep
    | WorkflowWaitForEventStep
  >;

  /**
   * A list of categories that the broadcast belongs to.
   */
  categories?: Array<string>;

  /**
   * An arbitrary string attached to a broadcast object. Useful for adding notes
   * about the broadcast for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string;

  /**
   * The timestamp of when the broadcast is scheduled to be sent.
   */
  scheduled_at?: string | null;

  /**
   * A map of broadcast settings.
   */
  settings?: BroadcastRequest.Settings;

  /**
   * A list of resource tags attached to the broadcast. Tags must exist in the
   * project's tag catalog.
   */
  tags?: Array<string>;

  /**
   * The key of the audience to target for this broadcast.
   */
  target_audience_key?: string;
}

export namespace BroadcastRequest {
  /**
   * A map of broadcast settings.
   */
  export interface Settings {
    /**
     * Whether the broadcast is commercial. Defaults to true.
     */
    is_commercial?: boolean;

    /**
     * Whether to ignore recipient preferences for a given type of notification. If
     * true, will send for every channel in the workflow even if the recipient has
     * opted out of a certain kind. Defaults to false.
     */
    override_preferences?: boolean;
  }
}

/**
 * A wait for event function step that pauses a workflow until a matching event is
 * received.
 */
export interface WorkflowWaitForEventStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the wait for event step. When `event.event_type` is `message`
   * or `workflow`, `match_conditions` is required.
   */
  settings:
    | WorkflowWaitForEventStep.UnionMember0
    | WorkflowWaitForEventStep.UnionMember1
    | WorkflowWaitForEventStep.UnionMember2
    | WorkflowWaitForEventStep.UnionMember3
    | WorkflowWaitForEventStep.UnionMember4;

  /**
   * The type of the workflow step.
   */
  type: 'wait_for_event';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: WorkflowsAPI.ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;
}

export namespace WorkflowWaitForEventStep {
  /**
   * Settings for waiting on an integration source event.
   */
  export interface UnionMember0 {
    /**
     * An integration source event to wait for.
     */
    event: GoalsAPI.WorkflowWaitForEventIntegrationSourceEvent;

    /**
     * A duration of time, represented as a unit and a value.
     */
    expires_after?: WorkflowsAPI.Duration | null;

    /**
     * A list of condition groups the incoming event must match to resolve the wait.
     */
    match_conditions?: Array<UnionMember0.MatchCondition>;

    /**
     * The action to take when a matching event is received.
     */
    on_match?: 'continue' | 'halt';

    /**
     * The action to take when the wait expires before a match.
     */
    on_timeout?: 'continue' | 'halt';
  }

  export namespace UnionMember0 {
    export interface MatchCondition {
      /**
       * A list of conditions.
       */
      conditions?: Array<WorkflowsAPI.Condition>;

      /**
       * The operator used to join the conditions in the group.
       */
      operator?: 'and';
    }
  }

  /**
   * Settings for waiting on a message event.
   */
  export interface UnionMember1 {
    /**
     * A message event to wait for from a message source.
     */
    event: UnionMember1.Event;

    /**
     * Required when waiting for a message event. A list of condition groups the
     * incoming event must match to resolve the wait.
     */
    match_conditions: Array<UnionMember1.MatchCondition>;

    /**
     * A duration of time, represented as a unit and a value.
     */
    expires_after?: WorkflowsAPI.Duration | null;

    /**
     * The action to take when a matching event is received.
     */
    on_match?: 'continue' | 'halt';

    /**
     * The action to take when the wait expires before a match.
     */
    on_timeout?: 'continue' | 'halt';
  }

  export namespace UnionMember1 {
    /**
     * A message event to wait for from a message source.
     */
    export interface Event {
      /**
       * The message lifecycle event to wait for.
       */
      event_key:
        | 'created'
        | 'queued'
        | 'sent'
        | 'not_sent'
        | 'delivered'
        | 'delivery_attempted'
        | 'undelivered'
        | 'bounced'
        | 'complaint'
        | 'read'
        | 'unread'
        | 'seen'
        | 'unseen'
        | 'archived'
        | 'unarchived'
        | 'interacted'
        | 'link_clicked';

      /**
       * The type of event to wait for.
       */
      event_type: 'message';

      /**
       * The key of the message source to scope the wait to.
       */
      source_key: string;

      /**
       * The type of message source to scope the wait to.
       */
      source_type: 'workflow' | 'broadcast' | 'guide';
    }

    export interface MatchCondition {
      /**
       * A list of conditions.
       */
      conditions?: Array<WorkflowsAPI.Condition>;

      /**
       * The operator used to join the conditions in the group.
       */
      operator?: 'and';
    }
  }

  /**
   * Settings for waiting on a workflow event.
   */
  export interface UnionMember2 {
    /**
     * A workflow lifecycle event to wait for from a child workflow run for the same
     * recipient.
     */
    event: UnionMember2.Event;

    /**
     * Required when waiting for a workflow event. A list of condition groups the
     * incoming event must match to resolve the wait.
     */
    match_conditions: Array<UnionMember2.MatchCondition>;

    /**
     * A duration of time, represented as a unit and a value.
     */
    expires_after?: WorkflowsAPI.Duration | null;

    /**
     * The action to take when a matching event is received.
     */
    on_match?: 'continue' | 'halt';

    /**
     * The action to take when the wait expires before a match.
     */
    on_timeout?: 'continue' | 'halt';
  }

  export namespace UnionMember2 {
    /**
     * A workflow lifecycle event to wait for from a child workflow run for the same
     * recipient.
     */
    export interface Event {
      /**
       * The workflow lifecycle event to wait for.
       */
      event_key: 'started' | 'completed';

      /**
       * The type of event to wait for.
       */
      event_type: 'workflow';

      /**
       * The key of the workflow whose lifecycle event should match this wait.
       */
      source_key: string;
    }

    export interface MatchCondition {
      /**
       * A list of conditions.
       */
      conditions?: Array<WorkflowsAPI.Condition>;

      /**
       * The operator used to join the conditions in the group.
       */
      operator?: 'and';
    }
  }

  /**
   * Settings for waiting on an audience membership event.
   */
  export interface UnionMember3 {
    /**
     * An audience membership event to wait for when a recipient enters or exits an
     * audience.
     */
    event: GoalsAPI.WorkflowWaitForEventAudienceEvent;

    /**
     * A duration of time, represented as a unit and a value.
     */
    expires_after?: WorkflowsAPI.Duration | null;

    /**
     * A list of condition groups the incoming event must match to resolve the wait.
     */
    match_conditions?: Array<UnionMember3.MatchCondition>;

    /**
     * The action to take when a matching event is received.
     */
    on_match?: 'continue' | 'halt';

    /**
     * The action to take when the wait expires before a match.
     */
    on_timeout?: 'continue' | 'halt';
  }

  export namespace UnionMember3 {
    export interface MatchCondition {
      /**
       * A list of conditions.
       */
      conditions?: Array<WorkflowsAPI.Condition>;

      /**
       * The operator used to join the conditions in the group.
       */
      operator?: 'and';
    }
  }

  /**
   * Settings for waiting on a recipient change event.
   */
  export interface UnionMember4 {
    /**
     * A recipient updated event to wait for from the workflow recipient.
     */
    event: UnionMember4.Event;

    /**
     * A duration of time, represented as a unit and a value.
     */
    expires_after?: WorkflowsAPI.Duration | null;

    /**
     * A list of condition groups the incoming event must match to resolve the wait.
     */
    match_conditions?: Array<UnionMember4.MatchCondition>;

    /**
     * The action to take when a matching event is received.
     */
    on_match?: 'continue' | 'halt';

    /**
     * The action to take when the wait expires before a match.
     */
    on_timeout?: 'continue' | 'halt';
  }

  export namespace UnionMember4 {
    /**
     * A recipient updated event to wait for from the workflow recipient.
     */
    export interface Event {
      /**
       * The type of event to wait for.
       */
      event_type: 'recipient';

      /**
       * Recipient lifecycle event to wait for. Always "updated" today.
       */
      event_key?: 'updated';
    }

    export interface MatchCondition {
      /**
       * A list of conditions.
       */
      conditions?: Array<WorkflowsAPI.Condition>;

      /**
       * The operator used to join the conditions in the group.
       */
      operator?: 'and';
    }
  }
}

/**
 * The response from archiving a broadcast.
 */
export interface BroadcastDeleteResponse {
  /**
   * The result of the archive operation.
   */
  result: string;
}

/**
 * Recipient, run, message and engagement counts for one sent broadcast, over all
 * of its messages since it was sent.
 */
export interface BroadcastAnalyticsResponse {
  /**
   * Engagement with messages.
   */
  engagement: AnalyticsMessageEngagement;

  /**
   * The number of message status events of each kind.
   */
  messages: AnalyticsMessageCounts;

  /**
   * The number of workflow runs the broadcast triggered, one per recipient.
   */
  runs: BroadcastAnalyticsResponse.Runs;

  /**
   * When the broadcast was sent.
   */
  sent_at: string;

  /**
   * The number of distinct recipients the broadcast's messages went to. A recipient
   * who got messages in two tenants counts twice.
   */
  unique_recipients: number;
}

export namespace BroadcastAnalyticsResponse {
  /**
   * The number of workflow runs the broadcast triggered, one per recipient.
   */
  export interface Runs {
    /**
     * Runs triggered, whatever their outcome.
     */
    triggered: number;
  }
}

/**
 * Wraps the Broadcast response under the `broadcast` key.
 */
export interface BroadcastCancelResponse {
  /**
   * A broadcast object.
   */
  broadcast: Broadcast;
}

/**
 * A response to a broadcast run request.
 */
export interface BroadcastRunResponse {
  /**
   * The ID of the broadcast run.
   */
  broadcast_run_id: string;

  /**
   * The ID of the run request.
   */
  request_id: string;
}

/**
 * Wraps the Broadcast response under the `broadcast` key.
 */
export interface BroadcastSendResponse {
  /**
   * A broadcast object.
   */
  broadcast: Broadcast;
}

/**
 * Wraps the Broadcast response under the `broadcast` key.
 */
export interface BroadcastUnarchiveResponse {
  /**
   * A broadcast object.
   */
  broadcast: Broadcast;
}

/**
 * Wraps the Broadcast response under the `broadcast` key.
 */
export interface BroadcastUpsertResponse {
  /**
   * A broadcast object.
   */
  broadcast: Broadcast;
}

/**
 * Wraps the Broadcast response under the `broadcast` key.
 */
export interface BroadcastValidateResponse {
  /**
   * A broadcast object.
   */
  broadcast: Broadcast;
}

export interface BroadcastRetrieveParams {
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
}

export interface BroadcastListParams extends EntriesCursorParams {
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
}

export interface BroadcastDeleteParams {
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

export interface BroadcastAnalyticsParams {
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

export interface BroadcastCancelParams {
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

export interface BroadcastRunParams {
  /**
   * Body param: The user to run the broadcast for.
   */
  recipient: BroadcastRunParams.Recipient;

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
   * Body param: Settings that control how the broadcast run executes.
   */
  settings?: BroadcastRunParams.Settings;

  /**
   * Body param: The id of a message-sending channel step to run on its own. Prefer
   * `step_ref`, which takes priority when both are set. Guide steps, legacy in-app
   * steps, and unknown ids are rejected.
   */
  step_id?: string | null;

  /**
   * Body param: When set, runs only the message-sending channel step with this
   * `ref`. Takes priority over `step_id`. Guide steps, legacy in-app steps, and
   * unknown refs are rejected.
   */
  step_ref?: string | null;

  /**
   * Body param: The tenant to associate the broadcast run with. Must not contain
   * whitespace.
   */
  tenant?: string | null;
}

export namespace BroadcastRunParams {
  /**
   * The user to run the broadcast for.
   */
  export interface Recipient {
    /**
     * The ID of the user.
     */
    id: string;
  }

  /**
   * Settings that control how the broadcast run executes.
   */
  export interface Settings {
    /**
     * Whether to generate messages without sending them to downstream providers. When
     * omitted, each channel's sandbox mode setting in the environment applies. When
     * false, messages are sent even through channels in sandbox mode.
     */
    sandbox_mode?: boolean;

    /**
     * Whether to skip delay steps during the run.
     */
    skip_delay?: boolean;
  }
}

export interface BroadcastSendParams {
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
   * Body param: When to send the broadcast. If provided, the broadcast will be
   * scheduled to send at this time. Must be in ISO 8601 UTC format. If not provided,
   * the broadcast will be sent immediately.
   */
  send_at?: string;
}

export interface BroadcastUnarchiveParams {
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

export interface BroadcastUpsertParams {
  /**
   * Body param: A broadcast request for upserting a broadcast.
   */
  broadcast: BroadcastRequest;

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
   * Query param: The environment slug. When omitted, the account's default
   * environment is used.
   */
  environment?: string;
}

export interface BroadcastValidateParams {
  /**
   * Body param: A broadcast request for upserting a broadcast.
   */
  broadcast: BroadcastRequest;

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

export declare namespace Broadcasts {
  export {
    type AnalyticsMessageCounts as AnalyticsMessageCounts,
    type AnalyticsMessageEngagement as AnalyticsMessageEngagement,
    type Broadcast as Broadcast,
    type BroadcastRequest as BroadcastRequest,
    type WorkflowWaitForEventStep as WorkflowWaitForEventStep,
    type BroadcastDeleteResponse as BroadcastDeleteResponse,
    type BroadcastAnalyticsResponse as BroadcastAnalyticsResponse,
    type BroadcastCancelResponse as BroadcastCancelResponse,
    type BroadcastRunResponse as BroadcastRunResponse,
    type BroadcastSendResponse as BroadcastSendResponse,
    type BroadcastUnarchiveResponse as BroadcastUnarchiveResponse,
    type BroadcastUpsertResponse as BroadcastUpsertResponse,
    type BroadcastValidateResponse as BroadcastValidateResponse,
    type BroadcastsEntriesCursor as BroadcastsEntriesCursor,
    type BroadcastRetrieveParams as BroadcastRetrieveParams,
    type BroadcastListParams as BroadcastListParams,
    type BroadcastDeleteParams as BroadcastDeleteParams,
    type BroadcastAnalyticsParams as BroadcastAnalyticsParams,
    type BroadcastCancelParams as BroadcastCancelParams,
    type BroadcastRunParams as BroadcastRunParams,
    type BroadcastSendParams as BroadcastSendParams,
    type BroadcastUnarchiveParams as BroadcastUnarchiveParams,
    type BroadcastUpsertParams as BroadcastUpsertParams,
    type BroadcastValidateParams as BroadcastValidateParams,
  };
}
