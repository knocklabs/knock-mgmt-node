// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as WorkflowsAPI from './workflows';
import * as ChannelsAPI from '../channels';
import * as MembersAPI from '../members';
import * as TemplatesAPI from '../templates';
import * as GoalsAPI from '../goals/goals';
import * as StepsAPI from './steps';
import { StepPreviewTemplateParams, StepPreviewTemplateResponse, Steps } from './steps';
import { APIPromise } from '../../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Workflows let you express your cross-channel notification logic.
 */
export class Workflows extends APIResource {
  steps: StepsAPI.Steps = new StepsAPI.Steps(this._client);

  /**
   * Retrieve a workflow by its key in a given environment.
   *
   * @example
   * ```ts
   * const workflow = await client.workflows.retrieve(
   *   'workflow_key',
   * );
   * ```
   */
  retrieve(
    workflowKey: string,
    query: WorkflowRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowRetrieveResponse> {
    return this._client.get(path`/v1/workflows/${workflowKey}`, { query, ...options });
  }

  /**
   * Returns a paginated list of workflows available in a given environment. The
   * workflows are returned alphabetically by `key`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const workflow of client.workflows.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: WorkflowListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WorkflowsEntriesCursor, Workflow> {
    return this._client.getAPIList('/v1/workflows', EntriesCursor<Workflow>, { query, ...options });
  }

  /**
   * Archives a workflow by key across all environments, not only the one in the
   * request. The token needs the `workflows:manage` permission in every environment
   * that holds a copy of the workflow.
   *
   * Archiving renames the workflow's key in every environment, so a new workflow can
   * use the key. The archived workflow is deactivated and read-only. The response
   * returns `result` with the value `success`, and the workflow with its archived
   * key. Restore it with the unarchive endpoint, using its original key.
   *
   * Returns a 404 when no live workflow has the key, including when it's already
   * archived.
   *
   * @example
   * ```ts
   * const workflow = await client.workflows.delete(
   *   'workflow_key',
   * );
   * ```
   */
  delete(
    workflowKey: string,
    params: WorkflowDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowDeleteResponse> {
    const { environment } = params ?? {};
    return this._client.delete(path`/v1/workflows/${workflowKey}`, { query: { environment }, ...options });
  }

  /**
   * Activates (or deactivates) a workflow in a given environment. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows#workflow-status).
   *
   * Note: This immediately enables or disables a workflow in a given environment
   * without needing to go through environment promotion.
   *
   * @example
   * ```ts
   * const response = await client.workflows.activate(
   *   'workflow_key',
   *   { status: true },
   * );
   * ```
   */
  activate(
    workflowKey: string,
    params: WorkflowActivateParams,
    options?: RequestOptions,
  ): APIPromise<WorkflowActivateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/workflows/${workflowKey}/activate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Discards the uncommitted changes to a workflow in a given environment, returning
   * it to its last committed version. Other environments aren't changed.
   *
   * Returns the workflow unchanged when it has no uncommitted changes. Returns a 422
   * when the workflow has never been committed, or can't be changed in the
   * environment.
   *
   * @example
   * ```ts
   * const response = await client.workflows.discard(
   *   'workflow_key',
   * );
   * ```
   */
  discard(
    workflowKey: string,
    params: WorkflowDiscardParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowDiscardResponse> {
    const { branch, environment } = params ?? {};
    return this._client.put(path`/v1/workflows/${workflowKey}/discard`, {
      query: { branch, environment },
      ...options,
    });
  }

  /**
   * Runs the latest version of a committed workflow in a given environment using the
   * params provided.
   *
   * @example
   * ```ts
   * const response = await client.workflows.run(
   *   'workflow_key',
   *   { recipients: [{ id: 'user_1' }] },
   * );
   * ```
   */
  run(
    workflowKey: string,
    params: WorkflowRunParams,
    options?: RequestOptions,
  ): APIPromise<WorkflowRunResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/workflows/${workflowKey}/run`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }

  /**
   * Restores an archived workflow by its original key, with every copy archived
   * alongside it in other environments. The token needs the `workflows:manage`
   * permission in every environment that holds a copy of the archived workflow.
   *
   * The workflow comes back inactive with its original key, so activate it to run it
   * again. When the key was archived more than once, the most recent archive in the
   * environment is restored.
   *
   * Returns a 404 when the key isn't archived in the environment, including when an
   * earlier or concurrent request already restored it. Returns a 422 with the code
   * `key_in_use` when a live workflow uses the key.
   *
   * @example
   * ```ts
   * const response = await client.workflows.unarchive(
   *   'workflow_key',
   * );
   * ```
   */
  unarchive(
    workflowKey: string,
    params: WorkflowUnarchiveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WorkflowUnarchiveResponse> {
    const { environment } = params ?? {};
    return this._client.put(path`/v1/workflows/${workflowKey}/unarchive`, {
      query: { environment },
      ...options,
    });
  }

  /**
   * Updates a workflow of a given key, or creates a new one if it does not yet
   * exist.
   *
   * The write targets the environment in the request. Accounts that allow writes in
   * every environment can create and update in that environment. Pass force to write
   * outside the request's origin environment. When writes are limited to
   * development, this endpoint accepts the development environment unless force is
   * set.
   *
   * @example
   * ```ts
   * const response = await client.workflows.upsert(
   *   'workflow_key',
   *   {
   *     workflow: {
   *       name: 'My Workflow',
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
    workflowKey: string,
    params: WorkflowUpsertParams,
    options?: RequestOptions,
  ): APIPromise<WorkflowUpsertResponse> {
    const { allow_empty, annotate, branch, commit, commit_message, environment, force, ...body } = params;
    return this._client.put(path`/v1/workflows/${workflowKey}`, {
      query: { allow_empty, annotate, branch, commit, commit_message, environment, force },
      body,
      ...options,
    });
  }

  /**
   * Validates a workflow payload without persisting it. Some read-only fields will
   * be empty as they are generated by the system when persisted.
   *
   * Validation uses the environment in the request. Accounts that allow writes in
   * every environment can validate in that environment. When writes are limited to
   * development, this endpoint accepts the development environment.
   *
   * @example
   * ```ts
   * const response = await client.workflows.validate(
   *   'workflow_key',
   *   {
   *     workflow: {
   *       name: 'My Workflow',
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
    workflowKey: string,
    params: WorkflowValidateParams,
    options?: RequestOptions,
  ): APIPromise<WorkflowValidateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/workflows/${workflowKey}/validate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }
}

export type WorkflowsEntriesCursor = EntriesCursor<Workflow>;

/**
 * A condition to be evaluated.
 */
export interface Condition {
  /**
   * The operator to use in the evaluation of the condition.
   */
  operator:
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
    | 'is_not_audience_member';

  /**
   * The variable to be evaluated. Variables can be either static values or dynamic
   * properties. Static values will always be JSON decoded so will support strings,
   * lists, objects, numbers, and booleans. Dynamic values should be path
   * expressions.
   */
  variable: string;

  /**
   * The argument to be evaluated. Arguments can be either static values or dynamic
   * properties. Static values will always be JSON decoded so will support strings,
   * lists, objects, numbers, and booleans. Dynamic values should be path
   * expressions.
   */
  argument?: string | null;
}

/**
 * A group of conditions to be evaluated.
 */
export type ConditionGroup = ConditionGroupAllMatch | ConditionGroup.ConditionGroupAnyMatch;

export namespace ConditionGroup {
  /**
   * A group of conditions that any must be met. Can contain nested alls.
   */
  export interface ConditionGroupAnyMatch {
    /**
     * An array of conditions or nested condition groups to evaluate.
     */
    any?: Array<WorkflowsAPI.Condition | WorkflowsAPI.ConditionGroupAllMatch>;
  }
}

/**
 * A group of conditions that must all be met.
 */
export interface ConditionGroupAllMatch {
  /**
   * A list of conditions.
   */
  all?: Array<Condition>;
}

/**
 * A duration of time, represented as a unit and a value.
 */
export interface Duration {
  /**
   * The unit of time.
   */
  unit: 'minutes' | 'hours' | 'days' | 'weeks' | 'months';

  /**
   * The value of the duration.
   */
  value: number;
}

/**
 * A goal condition: an event plus, for a source event, optional match conditions.
 */
export interface ExitCriteriaItems {
  /**
   * The event to track. Supports goal_completed, integration_source, and audience.
   */
  event:
    | ExitCriteriaItems.GoalCompletedEvent
    | ExitCriteriaItems.ExitCriteriaIntegrationSourceEvent
    | GoalsAPI.WorkflowWaitForEventAudienceEvent;

  /**
   * Optional list of condition groups. The rule matches when any group matches, and
   * a group matches when all of its conditions match. Only for integration_source.
   * Must be empty for goal_completed and audience.
   */
  match_conditions?: Array<ConditionGroup>;
}

export namespace ExitCriteriaItems {
  /**
   * The workflow's attached goal completed.
   */
  export interface GoalCompletedEvent {
    /**
     * The type of event.
     */
    event_type: 'goal_completed';
  }

  /**
   * An integration source event that exits the run.
   */
  export interface ExitCriteriaIntegrationSourceEvent {
    /**
     * The name of the event.
     */
    event_key: string;

    /**
     * The type of event.
     */
    event_type: 'integration_source';

    /**
     * The key of the integration source that emits the event.
     */
    integration_source_key: string;

    /**
     * JSON path into the source event that yields the recipient user ID, for example,
     * body.userId. For legacy sources, use the field name without prefixing body.
     */
    recipient_path: string;
  }
}

/**
 * A user recipient with optional identify properties. When email or name are
 * provided, the user is created or updated as part of the workflow run. The
 * collection is always `$users` and should not be sent.
 */
export interface InlineIdentifyUserRequest {
  /**
   * The ID of the user.
   */
  id: string;

  /**
   * The email address to set on the user.
   */
  email?: string | null;

  /**
   * The display name to set on the user.
   */
  name?: string | null;
}

/**
 * A send window time for a notification. Describes a single day.
 */
export interface SendWindow {
  /**
   * The day of the week.
   */
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

  /**
   * The type of send window.
   */
  type: 'send' | 'do_not_send';

  /**
   * The start time of the send window.
   */
  from?: string | null;

  /**
   * The end time of the send window.
   */
  until?: string | null;
}

/**
 * A workflow object. Read more in the
 * [docs](https://docs.knock.app/concepts/workflows).
 */
export interface Workflow {
  /**
   * Whether the workflow is
   * [active](https://docs.knock.app/concepts/workflows#workflow-status) in the
   * current environment. (read-only).
   */
  active: boolean;

  /**
   * The timestamp of when the workflow was created. (read-only).
   */
  created_at: string;

  /**
   * The slug of the environment in which the workflow exists. (read-only).
   */
  environment: string;

  /**
   * The unique key string for the workflow object. Must be at minimum 3 characters
   * and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.
   */
  key: string;

  /**
   * A name for the workflow. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * The SHA hash of the workflow data. (read-only).
   */
  sha: string;

  /**
   * A list of workflow step objects in the workflow.
   */
  steps: Array<WorkflowStep>;

  /**
   * The timestamp of when the workflow was last updated. (read-only).
   */
  updated_at: string;

  /**
   * Whether the workflow and its steps are in a valid state. (read-only).
   */
  valid: boolean;

  /**
   * A list of
   * [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that
   * the workflow belongs to.
   */
  categories?: Array<string>;

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * The timestamp of when the workflow was deleted. (read-only).
   */
  deleted_at?: string;

  /**
   * An arbitrary string attached to a workflow object. Useful for adding notes about
   * the workflow for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string;

  /**
   * Exits in-flight workflow runs when any entry matches. Each entry is a goal
   * condition. At most five entries.
   */
  exit_criteria?: Array<ExitCriteriaItems> | null;

  /**
   * A map of workflow settings.
   */
  settings?: Workflow.Settings;

  /**
   * Use tags to organize resources internally within your account. For example, by
   * team or product area.
   */
  tags?: Array<string>;

  /**
   * A JSON schema for the expected structure of the workflow trigger's `data`
   * payload (available in templates as `{{ data.field_name }}`). Used to validate
   * trigger requests. Read more in the
   * [docs](https://docs.knock.app/developer-tools/validating-trigger-data).
   */
  trigger_data_json_schema?: { [key: string]: unknown };

  /**
   * Events that automatically trigger this workflow: audience triggers (a user
   * enters an audience) or source event triggers (an event is received from an
   * integration source). All entries must share the same `type`. Omit or pass an
   * empty list for workflows triggered via the API.
   */
  trigger_events?: Array<WorkflowTriggerEvents>;

  /**
   * The frequency at which the workflow should be triggered. One of:
   * `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults
   * to `every_trigger`. Read more in
   * [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).
   */
  trigger_frequency?: 'every_trigger' | 'once_per_recipient' | 'once_per_recipient_per_tenant';
}

export namespace Workflow {
  /**
   * A map of workflow settings.
   */
  export interface Settings {
    /**
     * Whether the workflow is commercial. Defaults to false.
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
 * An AI agent function step. Fetches data from an AI model and merges it into the
 * workflow's `data` scope for use in later steps. Supports Liquid templating in
 * the prompt. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/ai-agent-function).
 */
export interface WorkflowAIAgentStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the AI agent step.
   */
  settings: WorkflowAIAgentStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'ai_agent';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowAIAgentStep {
  /**
   * The settings for the AI agent step.
   */
  export interface Settings {
    /**
     * The AI model to use in `provider:model` format.
     */
    model:
      | 'anthropic:claude-haiku-4-5'
      | 'anthropic:claude-sonnet-5'
      | 'anthropic:claude-opus-5'
      | 'anthropic:claude-sonnet-4-5'
      | 'anthropic:claude-sonnet-4-6'
      | 'anthropic:claude-opus-4-5'
      | 'anthropic:claude-opus-4-6'
      | 'openai:gpt-5.6-sol'
      | 'openai:gpt-5.6-terra'
      | 'openai:gpt-5.6-luna'
      | 'openai:gpt-5.2-chat-latest'
      | 'openai:gpt-5.2'
      | 'openai:gpt-5.2-pro';

    /**
     * The prompt template for the AI request. Supports Liquid templating.
     */
    request_prompt: string;

    /**
     * The type of response to expect from the AI model.
     */
    response_type: 'text' | 'json';

    /**
     * Whether to halt the workflow if the AI fetch fails.
     */
    halt_on_error?: boolean | null;

    /**
     * A JSON schema string for structured output. Required when `response_type` is
     * `json`. Must not be set when `response_type` is `text`.
     */
    response_schema?: string | null;

    /**
     * Whether to enable web search for the AI request.
     */
    web_search_enabled?: boolean | null;
  }
}

/**
 * A batch function step. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/batch-function).
 */
export interface WorkflowBatchStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the batch step.
   */
  settings: WorkflowBatchStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'batch';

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

export namespace WorkflowBatchStep {
  /**
   * The settings for the batch step.
   */
  export interface Settings {
    /**
     * The execution mode of the batch step. One of: `accumulate` or `flush_leading`.
     * When set to `flush_leading`, the first item in the batch will be executed
     * immediately, and the rest will be batched. See
     * [these docs](https://docs.knock.app/designing-workflows/batch-function#immediately-flushing-the-first-item-in-a-batch)
     * for more information.
     */
    batch_execution_mode?: 'accumulate' | 'flush_leading' | null;

    /**
     * The maximum number of batch items allowed in a batch. Between: 2 and 1000.
     */
    batch_items_max_limit?: number | null;

    /**
     * The maximum number of batch items allowed to be rendered into a template.
     * Between: 1 and 100. Defaults to 10.
     */
    batch_items_render_limit?: number | null;

    /**
     * The data property to use to batch notifications per recipient.
     */
    batch_key?: string | null;

    /**
     * The order describing whether to return the first or last ten batch items in the
     * activities variable. One of: `asc` or `desc`.
     */
    batch_order?: 'asc' | 'desc' | null;

    /**
     * The data path to resolve the batch window. The resolved value must be an
     * ISO-8601 timestamp 90 days or less from when the batch opens.
     */
    batch_until_field_path?: string | null;

    /**
     * A duration of time, represented as a unit and a value.
     */
    batch_window?: WorkflowsAPI.Duration | null;

    /**
     * A duration of time, represented as a unit and a value.
     */
    batch_window_extension_limit?: WorkflowsAPI.Duration | null;

    /**
     * The type of the batch window used. One of: `fixed` or `sliding`.
     */
    batch_window_type?: 'fixed' | 'sliding' | null;

    /**
     * Whether the batch is pinned to the opening workflow version or continues on the
     * latest compatible version. One of: `pinned` or `latest`. New batch steps default
     * to `latest`. Configs that omit the field hydrate as `pinned`. When set to
     * `latest`, compatible triggers share a cross-version batch and resume on the
     * latest published workflow after close.
     */
    workflow_version_mode?: 'pinned' | 'latest' | null;
  }
}

/**
 * A branch function step. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/branch-function).
 */
export interface WorkflowBranchStep {
  /**
   * A list of workflow branches to be evaluated.
   */
  branches: Array<WorkflowBranchStep.Branch>;

  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The type of step.
   */
  type: 'branch';

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string;

  /**
   * A name for the workflow step.
   */
  name?: string | null;
}

export namespace WorkflowBranchStep {
  /**
   * A branch in a branch step.
   */
  export interface Branch {
    /**
     * A group of conditions to be evaluated.
     */
    conditions?: WorkflowsAPI.ConditionGroup | null;

    /**
     * The name of the branch.
     */
    name?: string;

    /**
     * A list of steps that will be executed if the branch is chosen.
     */
    steps?: Array<WorkflowsAPI.WorkflowStep>;

    /**
     * If the workflow should halt at the end of the branch. Defaults to false if not
     * provided.
     */
    terminates?: boolean;
  }
}

/**
 * A chat step within a workflow. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowChatStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * A chat template.
   */
  template: TemplatesAPI.ChatTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * Chat channel settings. Only used as configuration as part of a workflow channel
   * step.
   */
  channel_overrides?: ChannelsAPI.ChatChannelSettings | null;

  /**
   * The type of the channel step. Always `chat` for chat steps.
   */
  channel_type?: 'chat';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * A delay function step. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/delay-function).
 */
export interface WorkflowDelayStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the delay step. Set `delay_for` for a fixed delay,
   * `delay_until_field_path` for a dynamic delay, both for a relative delay, or
   * `delay_until_time_windows` to wait until a weekly schedule is open.
   */
  settings: WorkflowDelayStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'delay';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowDelayStep {
  /**
   * The settings for the delay step. Set `delay_for` for a fixed delay,
   * `delay_until_field_path` for a dynamic delay, both for a relative delay, or
   * `delay_until_time_windows` to wait until a weekly schedule is open.
   */
  export interface Settings {
    /**
     * A duration of time, represented as a unit and a value.
     */
    delay_for?: WorkflowsAPI.Duration | null;

    /**
     * When set will use the path to resolve the delay into a timestamp from the
     * property referenced. The resolved timestamp must be 365 days or less from when
     * the step runs.
     */
    delay_until_field_path?: string;

    /**
     * A weekly schedule of when the delay can resume. Must include one window per day,
     * and at least one day must be open. Cannot be combined with `delay_for` or
     * `delay_until_field_path`.
     */
    delay_until_time_windows?: Array<Settings.DelayUntilTimeWindow> | null;

    /**
     * Whether the delay is pinned to the opening workflow version or continues on the
     * latest compatible version when the delay elapses. One of: `pinned` or `latest`.
     * New delay steps default to `latest`. Configs that omit the field hydrate as
     * `pinned`.
     */
    workflow_version_mode?: 'pinned' | 'latest' | null;
  }

  export namespace Settings {
    /**
     * A time window for a delay step. Describes a single day and when the delay can
     * resume on it.
     */
    export interface DelayUntilTimeWindow {
      /**
       * The day of the week.
       */
      day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

      /**
       * Whether the delay can resume on this day. A `closed` day does not support `from`
       * and `until`.
       */
      type: 'open' | 'closed';

      /**
       * The time the window opens. When blank, the window is open all day.
       */
      from?: string | null;

      /**
       * The time the window closes. When blank, the window is open until the end of the
       * day.
       */
      until?: string | null;
    }
  }
}

/**
 * An email step within a workflow. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowEmailStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * An email message template.
   */
  template: TemplatesAPI.EmailTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * Email channel settings. Only used as configuration as part of a workflow channel
   * step.
   */
  channel_overrides?: ChannelsAPI.EmailChannelSettings | null;

  /**
   * The category of channel for this step. Always `email` for email steps. This
   * identifies the type of notification (email, sms, push, etc.) while `channel_key`
   * specifies which configured provider instance to use.
   */
  channel_type?: 'email';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * A fetch function step. Retrieves data from an external source and merges it into
 * the workflow's `data` scope for use in later steps. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/fetch-function).
 */
export interface WorkflowFetchStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * A request template for a fetch function step.
   */
  settings: TemplatesAPI.RequestTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'http_fetch';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

/**
 * An in-app feed step within a workflow. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowInAppFeedStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * An in-app feed template.
   */
  template: TemplatesAPI.InAppFeedTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * In-app feed channel settings. Only used as configuration as part of a workflow
   * channel step.
   */
  channel_overrides?: ChannelsAPI.InAppFeedChannelSettings | null;

  /**
   * The type of the channel step. Always `in_app_feed` for in-app feed steps.
   */
  channel_type?: 'in_app_feed';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * An in-app guide step within a workflow. References a guide that will be shown to
 * recipients who execute this step. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowInAppGuideStep {
  /**
   * The type of the channel step. Always `in_app_guide` for in-app guide steps.
   */
  channel_type: 'in_app_guide';

  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * The key of the guide to reference. When a recipient executes this step they are
   * added to the managed audience that backs the guide's workflow-derived targeting.
   */
  guide_key?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * A push step within a workflow. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowPushStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * A push notification template.
   */
  template: TemplatesAPI.PushTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * Push channel settings. Only used as configuration as part of a workflow channel
   * step.
   */
  channel_overrides?: ChannelsAPI.PushChannelSettings | null;

  /**
   * The type of the channel step. Always `push` for push steps.
   */
  channel_type?: 'push';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * An experiment step. Deterministically assigns recipients to percentage-based
 * cohorts for A/B testing and experimentation.
 */
export interface WorkflowRandomCohortStep {
  /**
   * A list of cohort branches. Must have between 2 and 10 branches, and percentages
   * must sum to 100.
   */
  cohort_branches: Array<WorkflowRandomCohortStepBranch>;

  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The type of step.
   */
  type: 'random_cohort';

  /**
   * The key used to deterministically assign recipients to cohorts. Defaults to the
   * recipient ID if not provided.
   */
  cohort_key?: string | null;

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

/**
 * A cohort branch in an experiment step.
 */
export interface WorkflowRandomCohortStepBranch {
  /**
   * The percentage of recipients to assign to this cohort. Must be between 0 and 100
   * with at most 1 decimal place. All branch percentages must sum to 100. Sent as a
   * number in requests; returned as a decimal string in responses (e.g. "50",
   * "33.3").
   */
  percentage: string;

  /**
   * The name of the cohort branch.
   */
  name?: string;

  /**
   * A list of steps that will be executed for recipients assigned to this cohort.
   */
  steps?: Array<WorkflowStep>;

  /**
   * If the workflow should halt at the end of the branch. Defaults to false if not
   * provided.
   */
  terminates?: boolean;
}

/**
 * A workflow request for upserting a workflow.
 */
export interface WorkflowRequest {
  /**
   * A name for the workflow. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * A list of workflow step objects in the workflow.
   */
  steps: Array<WorkflowStep>;

  /**
   * A list of
   * [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that
   * the workflow belongs to.
   */
  categories?: Array<string>;

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow object. Useful for adding notes about
   * the workflow for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string;

  /**
   * Exits in-flight workflow runs when any entry matches. Each entry is a goal
   * condition. At most five entries.
   */
  exit_criteria?: Array<ExitCriteriaItems> | null;

  /**
   * A map of workflow settings.
   */
  settings?: WorkflowRequest.Settings;

  /**
   * Use tags to organize resources internally within your account. For example, by
   * team or product area.
   */
  tags?: Array<string>;

  /**
   * A JSON schema for the expected structure of the workflow trigger's `data`
   * payload (available in templates as `{{ data.field_name }}`). Used to validate
   * trigger requests. Read more in the
   * [docs](https://docs.knock.app/developer-tools/validating-trigger-data).
   */
  trigger_data_json_schema?: { [key: string]: unknown };

  /**
   * Events that automatically trigger this workflow: audience triggers (a user
   * enters an audience) or source event triggers (an event is received from an
   * integration source). All entries must share the same `type`. Omit or pass an
   * empty list for workflows triggered via the API.
   */
  trigger_events?: Array<WorkflowTriggerEvents>;

  /**
   * The frequency at which the workflow should be triggered. One of:
   * `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults
   * to `every_trigger`. Read more in
   * [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).
   */
  trigger_frequency?: 'every_trigger' | 'once_per_recipient' | 'once_per_recipient_per_tenant';
}

export namespace WorkflowRequest {
  /**
   * A map of workflow settings.
   */
  export interface Settings {
    /**
     * Whether the workflow is commercial. Defaults to false.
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
 * A SMS step within a workflow. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowSMSStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * An SMS template.
   */
  template: TemplatesAPI.SMSTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * SMS channel settings. Only used as configuration as part of a workflow channel
   * step.
   */
  channel_overrides?: ChannelsAPI.SMSChannelSettings | null;

  /**
   * The type of the channel step. Always `sms` for SMS steps.
   */
  channel_type?: 'sms';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * A step within a workflow. Each workflow step, regardless of its type, share a
 * common set of core attributes (`type`, `ref`, `name`, `description`,
 * `conditions`).
 */
export type WorkflowStep =
  | WorkflowWebhookStep
  | WorkflowInAppFeedStep
  | WorkflowInAppGuideStep
  | WorkflowChatStep
  | WorkflowSMSStep
  | WorkflowPushStep
  | WorkflowEmailStep
  | WorkflowAIAgentStep
  | WorkflowDelayStep
  | WorkflowStep.WorkflowWaitForEventStep
  | WorkflowBatchStep
  | WorkflowFetchStep
  | WorkflowUpdateDataStep
  | WorkflowUpdateObjectStep
  | WorkflowUpdateTenantStep
  | WorkflowUpdateUserStep
  | WorkflowThrottleStep
  | WorkflowBranchStep
  | WorkflowRandomCohortStep
  | WorkflowTriggerWorkflowStep;

export namespace WorkflowStep {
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
      event: UnionMember0.Event;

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
      /**
       * An integration source event to wait for.
       */
      export interface Event {
        /**
         * The name of the event to wait for.
         */
        event_key: string;

        /**
         * The type of event to wait for.
         */
        event_type: 'integration_source';

        /**
         * The key of the integration source that emits the event to wait for.
         */
        integration_source_key: string;

        /**
         * JSON path into the source event that yields the recipient user ID, for example,
         * body.userId. For legacy sources, use the field name without prefixing body. When
         * omitted, a default will be automatically set.
         */
        recipient_path?: string | null;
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
}

/**
 * A throttle function step. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/throttle-function).
 */
export interface WorkflowThrottleStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the throttle step.
   */
  settings: WorkflowThrottleStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'throttle';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowThrottleStep {
  /**
   * The settings for the throttle step.
   */
  export interface Settings {
    /**
     * The data property to use to throttle notifications per recipient.
     */
    throttle_key?: string | null;

    /**
     * The maximum number of workflows to allow within the duration window. Defaults
     * to 1.
     */
    throttle_limit?: number | null;

    /**
     * A duration of time, represented as a unit and a value.
     */
    throttle_window?: WorkflowsAPI.Duration | null;

    /**
     * The data path to resolve a dynamic throttle window. The resolved value must be
     * an ISO-8601 timestamp. See more in the
     * [docs](https://docs.knock.app/designing-workflows/throttle-function#set-a-dynamic-throttle-window).
     */
    throttle_window_field_path?: string | null;
  }
}

/**
 * A trigger event that can automatically trigger a workflow. Can be an audience
 * trigger or a source event trigger.
 */
export type WorkflowTriggerEvents =
  | WorkflowTriggerEvents.AudienceTrigger
  | WorkflowTriggerEvents.SourceEventTrigger;

export namespace WorkflowTriggerEvents {
  /**
   * An audience trigger that automatically triggers the workflow when a user enters
   * an audience. Read more in the
   * [docs](https://docs.knock.app/send-notifications/triggering-workflows/audiences).
   */
  export interface AudienceTrigger {
    /**
     * The action type that triggers the workflow.
     */
    audience_action_type: 'member_added';

    /**
     * The unique key of the audience that triggers the workflow.
     */
    audience_key: string;

    /**
     * The trigger event type.
     */
    type: 'audience';
  }

  /**
   * A source event trigger that triggers the workflow when an event is received from
   * an integration source. Read more in the
   * [docs](https://docs.knock.app/integrations/sources/streams).
   */
  export interface SourceEventTrigger {
    /**
     * The name of the event that triggers the workflow.
     */
    event_name: string;

    /**
     * The type of event. Currently only 'track' is supported.
     */
    event_type: 'track';

    /**
     * The trigger event type.
     */
    type: 'source_event';

    /**
     * The ID of the integration source that emits the event. One of
     * `integration_source_id` or `integration_source_key` is required. Ignored when
     * `integration_source_key` is also given and resolves.
     */
    integration_source_id?: string;

    /**
     * The key of the integration source that emits the event. One of
     * `integration_source_id` or `integration_source_key` is required. Takes
     * precedence over `integration_source_id` when both are given. Prefer this field,
     * since keys are portable across accounts.
     */
    integration_source_key?: string;

    /**
     * Optional parameters to customize the triggered workflow run.
     */
    trigger_parameters?: SourceEventTrigger.TriggerParameters | null;
  }

  export namespace SourceEventTrigger {
    /**
     * Optional parameters to customize the triggered workflow run.
     */
    export interface TriggerParameters {
      /**
       * A liquid template string that will be evaluated to determine the actor.
       */
      actor?: string | null;

      /**
       * A liquid template string that will be evaluated to determine the cancellation
       * key.
       */
      cancellation_key?: string | null;

      /**
       * A liquid template string that will be evaluated and passed as the data payload.
       */
      data?: string | null;

      /**
       * A liquid template string that will be evaluated to determine recipients.
       */
      recipients?: string | null;

      /**
       * A liquid template string that will be evaluated to determine the tenant.
       */
      tenant?: string | null;
    }
  }
}

/**
 * A workflow trigger function step. Read more in the
 * [docs](https://docs.knock.app/designing-workflows/trigger-workflow-function).
 */
export interface WorkflowTriggerWorkflowStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the workflow trigger workflow step.
   */
  settings: WorkflowTriggerWorkflowStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'trigger_workflow';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * A description for the workflow step.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;
}

export namespace WorkflowTriggerWorkflowStep {
  /**
   * The settings for the workflow trigger workflow step.
   */
  export interface Settings {
    /**
     * The actor to trigger the workflow with. Supports liquid.
     */
    actor?: string;

    /**
     * The cancellation key to trigger the workflow with. Supports liquid.
     */
    cancellation_key?: string;

    /**
     * The data to be supplied to the workflow. Supports liquid.
     */
    data?: string;

    /**
     * The recipients or recipient to trigger the workflow for. Supports liquid.
     */
    recipients?: string;

    /**
     * The tenant to trigger the workflow with. Supports liquid.
     */
    tenant?: string;

    /**
     * The key of the workflow to trigger. Supports liquid.
     */
    workflow_key?: string;
  }
}

/**
 * An update data function step. Merges data into the workflow's `data` scope for
 * use in subsequent steps.
 */
export interface WorkflowUpdateDataStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the update data step.
   */
  settings: WorkflowUpdateDataStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'update_data';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowUpdateDataStep {
  /**
   * The settings for the update data step.
   */
  export interface Settings {
    /**
     * A JSON string or Liquid template that evaluates to the data to merge into the
     * workflow's data scope.
     */
    data: string;
  }
}

/**
 * An update object step. Updates properties of a specific object referenced in the
 * workflow.
 */
export interface WorkflowUpdateObjectStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the update object step.
   */
  settings: WorkflowUpdateObjectStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'update_object';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowUpdateObjectStep {
  /**
   * The settings for the update object step.
   */
  export interface Settings {
    /**
     * The global identifier (GID) of the object to update. Format:
     * gid://Object/{collection}/{id}
     */
    recipient_gid: string;

    /**
     * A JSON string or Liquid template that evaluates to the properties to update on
     * the object.
     */
    update_properties: string;
  }
}

/**
 * An update tenant step. Updates properties of a specific tenant referenced in the
 * workflow.
 */
export interface WorkflowUpdateTenantStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the update tenant step.
   */
  settings: WorkflowUpdateTenantStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'update_tenant';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowUpdateTenantStep {
  /**
   * The settings for the update tenant step.
   */
  export interface Settings {
    /**
     * The recipient mode determining how the tenant is selected. 'current' uses the
     * workflow's current tenant. 'reference' uses a specific tenant ID.
     */
    recipient_mode: 'current' | 'reference';

    /**
     * A JSON string or Liquid template that evaluates to the properties to update on
     * the tenant.
     */
    update_properties: string;

    /**
     * The global identifier (GID) of the tenant to update. Required when
     * recipient_mode is 'reference'. Format: gid://Object/$tenants/{id}
     */
    recipient_gid?: string | null;
  }
}

/**
 * An update user step. Updates properties of a specific user referenced in the
 * workflow.
 */
export interface WorkflowUpdateUserStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * The settings for the update user step.
   */
  settings: WorkflowUpdateUserStep.Settings;

  /**
   * The type of the workflow step.
   */
  type: 'update_user';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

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

export namespace WorkflowUpdateUserStep {
  /**
   * The settings for the update user step.
   */
  export interface Settings {
    /**
     * The recipient mode determining how the user is selected. 'current' uses the
     * workflow's current user. 'reference' uses a specific user ID.
     */
    recipient_mode: 'current' | 'reference';

    /**
     * A JSON string or Liquid template that evaluates to the properties to update on
     * the user.
     */
    update_properties: string;

    /**
     * The global identifier (GID) of the user to update. Required when recipient_mode
     * is 'reference'. Format: gid://Object/$users/{id}
     */
    recipient_gid?: string | null;
  }
}

/**
 * A webhook step within a workflow to send an HTTP request to a generic channel.
 * Read more in the
 * [docs](https://docs.knock.app/designing-workflows/channel-step).
 */
export interface WorkflowWebhookStep {
  /**
   * The reference key of the workflow step. Must be unique per workflow.
   */
  ref: string;

  /**
   * A webhook template. By default, a webhook step will use the request settings you
   * configured in your webhook channel. You can override this as you see fit on a
   * per-step basis.
   */
  template: TemplatesAPI.WebhookTemplate;

  /**
   * The type of the workflow step.
   */
  type: 'channel';

  /**
   * The key of the channel group to which the channel step will be sending a
   * notification. Either `channel_key` or `channel_group_key` must be provided, but
   * not both.
   */
  channel_group_key?: string | null;

  /**
   * The key of a specific configured channel instance (e.g., 'knock-email',
   * 'postmark', 'sendgrid-marketing') to send the notification through. Either
   * `channel_key` or `channel_group_key` must be provided, but not both.
   */
  channel_key?: string | null;

  /**
   * The type of the channel step. Always `http` for webhook steps.
   */
  channel_type?: 'http';

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * An arbitrary string attached to a workflow step. Useful for adding notes about
   * the workflow for internal purposes.
   */
  description?: string | null;

  /**
   * A name for the workflow step.
   */
  name?: string | null;

  /**
   * A list of send window objects. Must include one send window object per day of
   * the week.
   */
  send_windows?: Array<SendWindow> | null;
}

/**
 * A workflow object.
 */
export interface WorkflowRetrieveResponse {
  /**
   * Whether the workflow is
   * [active](https://docs.knock.app/concepts/workflows#workflow-status) in the
   * current environment. (read-only).
   */
  active: boolean;

  /**
   * The timestamp of when the workflow was created. (read-only).
   */
  created_at: string;

  /**
   * The slug of the environment in which the workflow exists. (read-only).
   */
  environment: string;

  /**
   * The unique key string for the workflow object. Must be at minimum 3 characters
   * and at maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.
   */
  key: string;

  /**
   * A name for the workflow. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * The SHA hash of the workflow data. (read-only).
   */
  sha: string;

  /**
   * A list of workflow step objects in the workflow.
   */
  steps: Array<WorkflowStep>;

  /**
   * The timestamp of when the workflow was last updated. (read-only).
   */
  updated_at: string;

  /**
   * Whether the workflow and its steps are in a valid state. (read-only).
   */
  valid: boolean;

  /**
   * A list of
   * [categories](https://docs.knock.app/concepts/workflows#workflow-categories) that
   * the workflow belongs to.
   */
  categories?: Array<string>;

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: ConditionGroup | null;

  /**
   * Information about a user within the Knock dashboard. Not to be confused with an
   * external user (recipient) of a workflow.
   */
  created_by?: MembersAPI.MemberUser | null;

  /**
   * The timestamp of when the workflow was deleted. (read-only).
   */
  deleted_at?: string;

  /**
   * An arbitrary string attached to a workflow object. Useful for adding notes about
   * the workflow for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string;

  /**
   * Exits in-flight workflow runs when any entry matches. Each entry is a goal
   * condition. At most five entries.
   */
  exit_criteria?: Array<ExitCriteriaItems> | null;

  /**
   * A map of workflow settings.
   */
  settings?: WorkflowRetrieveResponse.Settings;

  /**
   * Use tags to organize resources internally within your account. For example, by
   * team or product area.
   */
  tags?: Array<string>;

  /**
   * A JSON schema for the expected structure of the workflow trigger's `data`
   * payload (available in templates as `{{ data.field_name }}`). Used to validate
   * trigger requests. Read more in the
   * [docs](https://docs.knock.app/developer-tools/validating-trigger-data).
   */
  trigger_data_json_schema?: { [key: string]: unknown };

  /**
   * Events that automatically trigger this workflow: audience triggers (a user
   * enters an audience) or source event triggers (an event is received from an
   * integration source). All entries must share the same `type`. Omit or pass an
   * empty list for workflows triggered via the API.
   */
  trigger_events?: Array<WorkflowTriggerEvents>;

  /**
   * The frequency at which the workflow should be triggered. One of:
   * `once_per_recipient`, `once_per_recipient_per_tenant`, `every_trigger`. Defaults
   * to `every_trigger`. Read more in
   * [docs](https://docs.knock.app/send-notifications/triggering-workflows/overview#controlling-workflow-trigger-frequency).
   */
  trigger_frequency?: 'every_trigger' | 'once_per_recipient' | 'once_per_recipient_per_tenant';

  /**
   * Information about a user within the Knock dashboard. Not to be confused with an
   * external user (recipient) of a workflow.
   */
  updated_by?: MembersAPI.MemberUser | null;
}

export namespace WorkflowRetrieveResponse {
  /**
   * A map of workflow settings.
   */
  export interface Settings {
    /**
     * Whether the workflow is commercial. Defaults to false.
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
 * The response from archiving a workflow.
 */
export interface WorkflowDeleteResponse {
  /**
   * The result of the archive operation.
   */
  result: string;

  /**
   * A workflow object. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows).
   */
  workflow: Workflow;
}

/**
 * Wraps the Workflow response under the `workflow` key.
 */
export interface WorkflowActivateResponse {
  /**
   * A workflow object. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows).
   */
  workflow: Workflow;
}

/**
 * Wraps the Workflow response under the `workflow` key.
 */
export interface WorkflowDiscardResponse {
  /**
   * A workflow object. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows).
   */
  workflow: Workflow;
}

/**
 * A response to a run workflow request.
 */
export interface WorkflowRunResponse {
  /**
   * The ID of the workflow run.
   */
  workflow_run_id: string;
}

/**
 * Wraps the Workflow response under the `workflow` key.
 */
export interface WorkflowUnarchiveResponse {
  /**
   * A workflow object. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows).
   */
  workflow: Workflow;
}

/**
 * Wraps the Workflow response under the `workflow` key.
 */
export interface WorkflowUpsertResponse {
  /**
   * A workflow object. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows).
   */
  workflow: Workflow;
}

/**
 * Wraps the Workflow response under the `workflow` key.
 */
export interface WorkflowValidateResponse {
  /**
   * A workflow object. Read more in the
   * [docs](https://docs.knock.app/concepts/workflows).
   */
  workflow: Workflow;
}

export interface WorkflowRetrieveParams {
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

export interface WorkflowListParams extends EntriesCursorParams {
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

export interface WorkflowDeleteParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface WorkflowActivateParams {
  /**
   * Body param: Whether to activate or deactivate the workflow. Set to `true` by
   * default, which will activate the workflow.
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

export interface WorkflowDiscardParams {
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

export interface WorkflowRunParams {
  /**
   * Body param: A list of recipients to run the workflow for. Supports user IDs,
   * object references, or inline identify user objects (id + optional email/name).
   */
  recipients: Array<string | WorkflowRunParams.ObjectRecipientReference | InlineIdentifyUserRequest>;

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
   * Body param: The actor to reference in the the workflow run.
   */
  actor?: string | WorkflowRunParams.ObjectRecipientReference | InlineIdentifyUserRequest | null;

  /**
   * Body param: A key to cancel the workflow run.
   */
  cancellation_key?: string | null;

  /**
   * Body param: A map of data to be used in the workflow run. The structure should
   * conform to the workflow's `trigger_data_json_schema` if one is defined.
   * Available in templates as `{{ data.field_name }}`. See
   * [trigger data validation docs](https://docs.knock.app/developer-tools/validating-trigger-data).
   */
  data?: { [key: string]: unknown };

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
   * Body param: The tenant to associate the workflow run with. Must not contain
   * whitespace.
   */
  tenant?: string;
}

export namespace WorkflowRunParams {
  /**
   * An object reference.
   */
  export interface ObjectRecipientReference {
    /**
     * The ID of the object.
     */
    id: string;

    /**
     * The collection of the object.
     */
    collection: string;
  }

  /**
   * An object reference.
   */
  export interface ObjectRecipientReference {
    /**
     * The ID of the object.
     */
    id: string;

    /**
     * The collection of the object.
     */
    collection: string;
  }
}

export interface WorkflowUnarchiveParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface WorkflowUpsertParams {
  /**
   * Body param: A workflow request for upserting a workflow.
   */
  workflow: WorkflowRequest;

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

export interface WorkflowValidateParams {
  /**
   * Body param: A workflow request for upserting a workflow.
   */
  workflow: WorkflowRequest;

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

Workflows.Steps = Steps;

export declare namespace Workflows {
  export {
    type Condition as Condition,
    type ConditionGroup as ConditionGroup,
    type ConditionGroupAllMatch as ConditionGroupAllMatch,
    type Duration as Duration,
    type ExitCriteriaItems as ExitCriteriaItems,
    type InlineIdentifyUserRequest as InlineIdentifyUserRequest,
    type SendWindow as SendWindow,
    type Workflow as Workflow,
    type WorkflowAIAgentStep as WorkflowAIAgentStep,
    type WorkflowBatchStep as WorkflowBatchStep,
    type WorkflowBranchStep as WorkflowBranchStep,
    type WorkflowChatStep as WorkflowChatStep,
    type WorkflowDelayStep as WorkflowDelayStep,
    type WorkflowEmailStep as WorkflowEmailStep,
    type WorkflowFetchStep as WorkflowFetchStep,
    type WorkflowInAppFeedStep as WorkflowInAppFeedStep,
    type WorkflowInAppGuideStep as WorkflowInAppGuideStep,
    type WorkflowPushStep as WorkflowPushStep,
    type WorkflowRandomCohortStep as WorkflowRandomCohortStep,
    type WorkflowRandomCohortStepBranch as WorkflowRandomCohortStepBranch,
    type WorkflowRequest as WorkflowRequest,
    type WorkflowSMSStep as WorkflowSMSStep,
    type WorkflowStep as WorkflowStep,
    type WorkflowThrottleStep as WorkflowThrottleStep,
    type WorkflowTriggerEvents as WorkflowTriggerEvents,
    type WorkflowTriggerWorkflowStep as WorkflowTriggerWorkflowStep,
    type WorkflowUpdateDataStep as WorkflowUpdateDataStep,
    type WorkflowUpdateObjectStep as WorkflowUpdateObjectStep,
    type WorkflowUpdateTenantStep as WorkflowUpdateTenantStep,
    type WorkflowUpdateUserStep as WorkflowUpdateUserStep,
    type WorkflowWebhookStep as WorkflowWebhookStep,
    type WorkflowRetrieveResponse as WorkflowRetrieveResponse,
    type WorkflowDeleteResponse as WorkflowDeleteResponse,
    type WorkflowActivateResponse as WorkflowActivateResponse,
    type WorkflowDiscardResponse as WorkflowDiscardResponse,
    type WorkflowRunResponse as WorkflowRunResponse,
    type WorkflowUnarchiveResponse as WorkflowUnarchiveResponse,
    type WorkflowUpsertResponse as WorkflowUpsertResponse,
    type WorkflowValidateResponse as WorkflowValidateResponse,
    type WorkflowsEntriesCursor as WorkflowsEntriesCursor,
    type WorkflowRetrieveParams as WorkflowRetrieveParams,
    type WorkflowListParams as WorkflowListParams,
    type WorkflowDeleteParams as WorkflowDeleteParams,
    type WorkflowActivateParams as WorkflowActivateParams,
    type WorkflowDiscardParams as WorkflowDiscardParams,
    type WorkflowRunParams as WorkflowRunParams,
    type WorkflowUnarchiveParams as WorkflowUnarchiveParams,
    type WorkflowUpsertParams as WorkflowUpsertParams,
    type WorkflowValidateParams as WorkflowValidateParams,
  };

  export {
    Steps as Steps,
    type StepPreviewTemplateResponse as StepPreviewTemplateResponse,
    type StepPreviewTemplateParams as StepPreviewTemplateParams,
  };
}
