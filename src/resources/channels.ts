// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as BroadcastsAPI from './broadcasts';
import * as WorkflowsAPI from './workflows/workflows';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Channels extends APIResource {
  /**
   * Returns a channel with all environment-specific settings. Secrets in provider
   * settings are write-only and return as null, unless they are only a Liquid
   * variable (e.g., `{{ vars.api_key }}`). Each environment's `provider_secrets`
   * says which secrets are set.
   *
   * @example
   * ```ts
   * const channel = await client.channels.retrieve(
   *   'channel_key',
   * );
   * ```
   */
  retrieve(channelKey: string, options?: RequestOptions): APIPromise<Channel> {
    return this._client.get(path`/v1/channels/${channelKey}`, options);
  }

  /**
   * Creates or updates a channel by key. Channels are account-wide, so a change to
   * the channel's name, description or visibility takes effect in every environment,
   * without a commit. On an update, fields that are omitted or null are left
   * unchanged, and an empty `description` clears it. The provider is required when
   * creating a channel and can't be changed afterward.
   *
   * `environment_settings` sets the channel's settings per environment, keyed by
   * environment slug. An environment that is omitted or null is left unchanged, and
   * so is any field omitted from an environment's settings. `conditions: null`
   * removes the environment's conditions. Environment settings aren't committed:
   * they take effect in that environment, and its branches, as soon as the request
   * succeeds. The request needs `channels:manage` in every environment it names. The
   * Knock email channel's `from_address` is set by Knock and can't change.
   *
   * `provider_settings` sets the provider's credentials and options. Fields that are
   * omitted or null are left unchanged, and an empty string clears a field. Secrets
   * are write-only: reads return them as null, and `provider_secrets` says which are
   * set. So a secret that isn't sent keeps its stored value, and the redacted
   * placeholder `************` is refused. A secret that is only a Liquid variable,
   * such as `{{ vars.api_key }}`, reads back as sent. Fields that Knock sets and
   * keeps up to date, such as the Knock email channel's `allowed_emails`, are
   * ignored whatever value is sent. Secrets that Knock sets, such as a Slack
   * channel's `bot_token`, can only be sent as null. Knock manages the credentials
   * of Knock-managed email and Slack channels, so their provider settings can't be
   * set; they can be sent back as read, with secrets as null.
   *
   * The request is all or nothing: when any part is invalid, nothing is saved and
   * the errors name the field, such as
   * `environment_settings.production.channel_settings.from_address`. Errors never
   * include the values sent.
   *
   * A new channel's provider must be one that `listChannelProviders` returns, other
   * than Knock-managed email, which is set up in the dashboard. Otherwise the
   * request returns a 422 with the code `provider_unavailable`.
   *
   * @example
   * ```ts
   * const channel = await client.channels.update(
   *   'channel_key',
   *   { channel: {} },
   * );
   * ```
   */
  update(
    channelKey: string,
    body: ChannelUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ChannelUpdateResponse> {
    return this._client.put(path`/v1/channels/${channelKey}`, { body, ...options });
  }

  /**
   * Returns a paginated list of channels. Note: the list of channels is across the
   * entire account, not scoped to an environment.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const channel of client.channels.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ChannelListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<ChannelsEntriesCursor, Channel> {
    return this._client.getAPIList('/v1/channels', EntriesCursor<Channel>, { query, ...options });
  }

  /**
   * Archives (soft deletes) a channel by key. Channels are account-wide, so this
   * archives the channel in every environment, and the token needs `channels:manage`
   * in every environment. Workflow steps that already use the channel keep working,
   * but the channel can't be chosen for new steps. An archived channel can't be
   * restored, and its key can't be used for a new channel.
   *
   * Archiving a Knock-managed email channel also removes its sending domains.
   * Archiving a Slack channel managed by the Knock Slack extension clears its
   * credentials and detaches it from the extension, which stays installed.
   *
   * Returns a 422 with the code `channel_in_use` while a channel group includes the
   * channel, and with the code `default_guide_channel` for the channel that guides
   * send through.
   *
   * @example
   * ```ts
   * await client.channels.delete('channel_key');
   * ```
   */
  delete(channelKey: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/v1/channels/${channelKey}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns message and engagement counts for the messages sent through one channel
   * in an environment over a time range.
   *
   * The range defaults to the 14 days before `ending_at`, which defaults to now, and
   * can span at most 90 days. Events are counted in whole UTC hours, so the range is
   * widened to the start of the hour that `starting_at` falls in and the end of the
   * hour that `ending_at` falls in, or now if that's sooner. Ranges are cut to the
   * account's data retention window, and the response returns the range that was
   * counted.
   *
   * Message counts are the number of the channel's messages that reached each
   * status. Engagement counts are the number of messages that reached each
   * engagement status at least once, so a message read twice counts once.
   *
   * @example
   * ```ts
   * const response = await client.channels.analytics(
   *   'channel_key',
   * );
   * ```
   */
  analytics(
    channelKey: string,
    query: ChannelAnalyticsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ChannelAnalyticsResponse> {
    return this._client.get(path`/v1/channels/${channelKey}/analytics`, { query, ...options });
  }

  /**
   * Validates a channel payload without saving it. Takes the same payload and checks
   * the same permissions as `upsertChannel`, including every environment in
   * `environment_settings`, and returns the channel as it would be saved. For a
   * channel that doesn't exist yet, the `id` and timestamps in the response are
   * placeholders: nothing is saved, and the channel gets new values when it's
   * created.
   *
   * @example
   * ```ts
   * const response = await client.channels.validate(
   *   'channel_key',
   *   { channel: {} },
   * );
   * ```
   */
  validate(
    channelKey: string,
    body: ChannelValidateParams,
    options?: RequestOptions,
  ): APIPromise<ChannelValidateResponse> {
    return this._client.put(path`/v1/channels/${channelKey}/validate`, { body, ...options });
  }
}

export type ChannelsEntriesCursor = EntriesCursor<Channel>;

/**
 * A configured channel, which is a way to route messages to a provider.
 */
export interface Channel {
  /**
   * The unique identifier for the channel.
   */
  id: string;

  /**
   * The timestamp of when the channel was created.
   */
  created_at: string;

  /**
   * Unique identifier for the channel within a project (immutable once created).
   */
  key: string;

  /**
   * The human-readable name of the channel.
   */
  name: string;

  /**
   * The ID of the provider that this channel uses to deliver messages. Learn more
   * about the providers available
   * [in our documentation](https://docs.knock.app/integrations/overview).
   */
  provider: string;

  /**
   * The type of channel, determining what kind of messages it can send.
   */
  type: 'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http';

  /**
   * The timestamp of when the channel was last updated.
   */
  updated_at: string;

  /**
   * The timestamp of when the channel was deleted.
   */
  archived_at?: string | null;

  /**
   * Optional URL to a custom icon for the channel. Only used for display purposes in
   * the dashboard.
   */
  custom_icon_url?: string | null;

  /**
   * Optional description of the channel's purpose or usage.
   */
  description?: string | null;

  /**
   * Per-environment settings for this channel, keyed by environment slug (e.g.,
   * 'development', 'production'). Only included when requested via the `include`
   * parameter or when retrieving a single channel.
   */
  environment_settings?: { [key: string]: ChannelEnvironmentSettings } | null;

  /**
   * Whether the channel was created by a user or is managed by Knock (`system`).
   */
  visibility?: 'user' | 'system';

  /**
   * The resources where this channel is visible as a step destination (e.g.
   * workflow, broadcast).
   */
  visible_in?: Array<'workflow' | 'broadcast'>;
}

/**
 * Environment-specific settings for a channel.
 */
export interface ChannelEnvironmentSettings {
  /**
   * The unique identifier for these environment settings.
   */
  id: string;

  /**
   * Whether the channel is in sandbox mode for this environment. Sandbox mode may
   * prevent actual message delivery.
   */
  is_sandbox: boolean;

  /**
   * Whether the channel configuration is valid and ready to send messages in this
   * environment.
   */
  is_valid: boolean;

  /**
   * Channel-type-specific settings (e.g., from_address for email). Structure varies
   * by channel type.
   */
  channel_settings?: { [key: string]: unknown } | null;

  /**
   * A group of conditions to be evaluated.
   */
  conditions?: WorkflowsAPI.ConditionGroup | null;

  /**
   * Whether each of the provider's secrets is set, keyed by the secret's field in
   * `provider_settings`.
   */
  provider_secrets?: { [key: string]: ChannelEnvironmentSettings.ProviderSecrets } | null;

  /**
   * Provider-specific settings (e.g., API keys, credentials). Structure varies by
   * provider. Secrets are write-only and return as null, unless they are only a
   * Liquid variable such as `{{ vars.api_key }}`.
   */
  provider_settings?: { [key: string]: unknown } | null;
}

export namespace ChannelEnvironmentSettings {
  export interface ProviderSecrets {
    /**
     * Whether the secret has a value.
     */
    set: boolean;
  }
}

/**
 * A request to create or update a channel.
 */
export interface ChannelRequest {
  /**
   * An optional description of the channel's purpose or usage. When omitted or null
   * on an update, the existing description is kept. An empty string clears it.
   */
  description?: string | null;

  /**
   * Per-environment settings for the channel, keyed by root environment slug. An
   * environment that is omitted or null is left unchanged.
   */
  environment_settings?: { [key: string]: ChannelRequest.EnvironmentSettings | null } | null;

  /**
   * The human-readable name of the channel. Required when creating a channel. When
   * omitted or null on an update, the existing name is kept.
   */
  name?: string;

  /**
   * The ID of the provider that this channel uses to deliver messages, such as
   * `email_sendgrid`. Required when creating a channel, and it can't be changed
   * afterward. List the providers with `listChannelProviders`.
   */
  provider?: string;

  /**
   * The resources where this channel is visible as a step destination. Defaults to
   * both when creating a channel. When omitted or null on an update, the existing
   * value is kept.
   */
  visible_in?: Array<'workflow' | 'broadcast'> | null;
}

export namespace ChannelRequest {
  /**
   * A channel's settings in one environment. Fields that are omitted are left
   * unchanged.
   */
  export interface EnvironmentSettings {
    /**
     * Settings for the channel's type, such as `from_address` for an email channel.
     * Fields that are omitted are left unchanged.
     */
    channel_settings?: { [key: string]: unknown };

    /**
     * A group of conditions to be evaluated.
     */
    conditions?: WorkflowsAPI.ConditionGroup | null;

    /**
     * Whether the channel is in sandbox mode in this environment. Sandbox mode doesn't
     * send messages to the provider.
     */
    is_sandbox?: boolean;

    /**
     * The provider's credentials and options, such as `api_key`. Fields that are
     * omitted or null are left unchanged, and an empty string clears one. Secrets are
     * write-only, so a secret that isn't sent keeps its stored value. The redacted
     * placeholder `************` is refused. Knock-managed email and Slack channels
     * refuse provider settings.
     */
    provider_settings?: { [key: string]: unknown };
  }
}

/**
 * Chat channel settings. Only used as configuration as part of a workflow channel
 * step.
 */
export interface ChatChannelSettings {
  /**
   * Whether to resolve chat provider user IDs using a Knock user's email address.
   * Only relevant for Slack channels for the time being.
   */
  email_based_user_id_resolution?: boolean;

  /**
   * Whether to track link clicks on chat notifications.
   */
  link_tracking?: boolean;

  /**
   * Whether tracked chat links should use compact short URLs instead of long tracked
   * links. Only applied when link tracking is enabled. Not used by WhatsApp, which
   * already uses short links.
   */
  link_tracking_uses_short_links?: boolean;
}

/**
 * Email channel settings. Only used as configuration as part of a workflow channel
 * step.
 */
export interface EmailChannelSettings {
  /**
   * The BCC address on email notifications. Supports liquid.
   */
  bcc_address?: string | null;

  /**
   * The CC address on email notifications. Supports liquid.
   */
  cc_address?: string | null;

  /**
   * Whether Knock inlines CSS styles into HTML elements for better email client
   * compatibility. Defaults to `true`.
   */
  css_inlining_enabled?: boolean;

  /**
   * The email address from which this channel will send. Supports liquid.
   */
  from_address?: string | null;

  /**
   * The name from which this channel will send. Supports liquid.
   */
  from_name?: string | null;

  /**
   * A JSON template for any custom overrides to merge into the API payload that is
   * sent to the email provider. Supports liquid.
   */
  json_overrides?: string | null;

  /**
   * Whether to track link clicks on email notifications.
   */
  link_tracking?: boolean;

  /**
   * Whether to track opens on email notifications.
   */
  open_tracking?: boolean;

  /**
   * The Reply-to address on email notifications. Supports liquid.
   */
  reply_to_address?: string | null;

  /**
   * The email address to which this channel will send. Defaults to
   * `recipient.email`. Supports liquid.
   */
  to_address?: string;
}

/**
 * In-app feed channel settings. Only used as configuration as part of a workflow
 * channel step.
 */
export interface InAppFeedChannelSettings {
  /**
   * Whether to track link clicks on in-app feed notifications.
   */
  link_tracking?: boolean;
}

/**
 * Push channel settings. Only used as configuration as part of a workflow channel
 * step.
 */
export interface PushChannelSettings {
  /**
   * A JSON template for any custom overrides to merge into the API payload that is
   * sent to the push provider. Supports liquid.
   */
  json_overrides?: string | null;

  /**
   * Whether to deregister a push-token when a push send hard bounces. This is to
   * prevent the same token from being used for future pushes.
   */
  token_deregistration?: boolean;
}

/**
 * SMS channel settings. Only used as configuration as part of a workflow channel
 * step.
 */
export interface SMSChannelSettings {
  /**
   * A JSON template for any custom overrides to merge into the API payload that is
   * sent to the SMS provider. Supports liquid.
   */
  json_overrides?: string | null;

  /**
   * Whether to track link clicks on SMS notifications.
   */
  link_tracking?: boolean;
}

/**
 * Wraps the Channel response under the `channel` key.
 */
export interface ChannelUpdateResponse {
  /**
   * A configured channel, which is a way to route messages to a provider.
   */
  channel: Channel;
}

/**
 * Message and engagement counts for the messages sent through one channel in an
 * environment over a time range.
 */
export interface ChannelAnalyticsResponse {
  /**
   * The end of the range that was counted: the end of the hour that the requested
   * end falls in, or now if that's sooner.
   */
  ending_at: string;

  /**
   * Engagement with messages.
   */
  engagement: BroadcastsAPI.AnalyticsMessageEngagement;

  /**
   * The number of message status events of each kind.
   */
  messages: BroadcastsAPI.AnalyticsMessageCounts;

  /**
   * The start of the range that was counted, on the hour. Later than the requested
   * start when the account's data retention window cut the range.
   */
  starting_at: string;
}

/**
 * Wraps the Channel response under the `channel` key.
 */
export interface ChannelValidateResponse {
  /**
   * A configured channel, which is a way to route messages to a provider.
   */
  channel: Channel;
}

export interface ChannelUpdateParams {
  /**
   * A request to create or update a channel.
   */
  channel: ChannelRequest;
}

export interface ChannelListParams extends EntriesCursorParams {
  /**
   * A channel id to filter the results by.
   */
  id?: string;

  /**
   * Associated resources to include in the response. Accepts `environment_settings`
   * to include per-environment channel configuration.
   */
  include?: Array<'environment_settings'>;
}

export interface ChannelAnalyticsParams {
  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from the account's default environment.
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

export interface ChannelValidateParams {
  /**
   * A request to create or update a channel.
   */
  channel: ChannelRequest;
}

export declare namespace Channels {
  export {
    type Channel as Channel,
    type ChannelEnvironmentSettings as ChannelEnvironmentSettings,
    type ChannelRequest as ChannelRequest,
    type ChatChannelSettings as ChatChannelSettings,
    type EmailChannelSettings as EmailChannelSettings,
    type InAppFeedChannelSettings as InAppFeedChannelSettings,
    type PushChannelSettings as PushChannelSettings,
    type SMSChannelSettings as SMSChannelSettings,
    type ChannelUpdateResponse as ChannelUpdateResponse,
    type ChannelAnalyticsResponse as ChannelAnalyticsResponse,
    type ChannelValidateResponse as ChannelValidateResponse,
    type ChannelsEntriesCursor as ChannelsEntriesCursor,
    type ChannelUpdateParams as ChannelUpdateParams,
    type ChannelListParams as ChannelListParams,
    type ChannelAnalyticsParams as ChannelAnalyticsParams,
    type ChannelValidateParams as ChannelValidateParams,
  };
}
