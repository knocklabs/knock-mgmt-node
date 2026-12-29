// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as AnalyticsAPI from './analytics';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Analytics report message counts and engagement for the resources in an environment.
 */
export class Analytics extends APIResource {
  /**
   * Returns aggregate message counts for one environment over a time range, with
   * totals, unique recipients and a daily series broken down by workflow, guide,
   * channel, channel type, delivery status and engagement status.
   *
   * The range defaults to the 14 days before `ending_at`, which defaults to now, and
   * can span at most 90 days. Messages are counted in whole days in `timezone`, so
   * the range is widened to the start of the day that `starting_at` falls in and the
   * end of the day that `ending_at` falls in, or now if that's sooner. Ranges are
   * cut to the account's data retention window, and the response returns the range
   * that was counted.
   *
   * @example
   * ```ts
   * const response = await client.analytics.messages();
   * ```
   */
  messages(
    query: AnalyticsMessagesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AnalyticsMessagesResponse> {
    return this._client.get('/v1/analytics/messages', { query, ...options });
  }
}

/**
 * Message counts keyed by the value of each attribute. A dimension with no
 * messages is an empty object.
 */
export interface MessageAnalyticsBreakdown {
  /**
   * Message counts keyed by channel key. Messages sent through a channel that has
   * since been deleted aren't counted here, so these counts can sum to less than the
   * total.
   */
  channel: { [key: string]: number };

  /**
   * Message counts keyed by channel type.
   */
  channel_type: { [key: string]: number };

  /**
   * Message counts keyed by delivery status.
   */
  delivery_status: { [key: string]: number };

  /**
   * Message counts keyed by engagement status.
   */
  engagement_status: { [key: string]: number };

  /**
   * Message counts keyed by guide key.
   */
  guide: { [key: string]: number };

  /**
   * Message counts keyed by workflow key.
   */
  workflow: { [key: string]: number };
}

/**
 * Aggregate message counts for one environment over a time range, with a daily
 * series.
 */
export interface AnalyticsMessagesResponse {
  /**
   * The end of the range that was counted, at the end of a day in `timezone` or the
   * time of the request if that's sooner.
   */
  ending_at: string;

  /**
   * Message counts per day, oldest first.
   */
  series: Array<AnalyticsMessagesResponse.Series>;

  /**
   * The start of the range that was counted, at the start of a day in `timezone`.
   * Later than the requested start when the account's data retention window cut the
   * range.
   */
  starting_at: string;

  /**
   * The IANA timezone used to bucket the series into days.
   */
  timezone: string;

  /**
   * The number of messages in the range.
   */
  total: number;

  /**
   * Message counts keyed by the value of each attribute. A dimension with no
   * messages is an empty object.
   */
  totals_by: MessageAnalyticsBreakdown;

  /**
   * The number of distinct recipients of those messages.
   */
  unique_recipients: number | null;
}

export namespace AnalyticsMessagesResponse {
  /**
   * Message counts for one day.
   */
  export interface Series {
    /**
     * The number of messages that day.
     */
    count: number;

    /**
     * The day, in the response's timezone.
     */
    date: string;

    /**
     * Message counts keyed by the value of each attribute. A dimension with no
     * messages is an empty object.
     */
    grouped_by: AnalyticsAPI.MessageAnalyticsBreakdown;
  }
}

export interface AnalyticsMessagesParams {
  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * Only count messages from these broadcasts, by broadcast key. Can't be combined
   * with `workflow`. Accepts one value or an array of up to 50.
   */
  broadcast?: string | Array<string>;

  /**
   * Only count messages sent through these channels, by channel key. Archived
   * channels with the key are included. Accepts one value or an array of up to 50.
   */
  channel?: string | Array<string>;

  /**
   * Only count messages sent through these channel types. Accepts one value or an
   * array of up to 50.
   */
  channel_type?:
    | 'email'
    | 'in_app_feed'
    | 'push'
    | 'sms'
    | 'chat'
    | 'in_app_guide'
    | Array<'email' | 'in_app_feed' | 'push' | 'sms' | 'chat' | 'in_app_guide'>;

  /**
   * Only count messages with these delivery statuses. With this filter, counts are
   * of delivery status events on the day each happened, and the engagement status
   * breakdown is empty. Accepts one value or an array of up to 50.
   */
  delivery_status?:
    | 'sent'
    | 'delivered'
    | 'delivery_attempted'
    | 'undelivered'
    | 'not_sent'
    | 'bounced'
    | Array<'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'>;

  /**
   * The end of the range, as an RFC 3339 timestamp. Defaults to now.
   */
  ending_at?: string;

  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * Only count messages from these guides, by guide key. Accepts one value or an
   * array of up to 50.
   */
  guide?: string | Array<string>;

  /**
   * The start of the range, as an RFC 3339 timestamp. Defaults to 14 days before
   * `ending_at`.
   */
  starting_at?: string;

  /**
   * Only count messages sent within these tenants, by tenant id. Accepts one value
   * or an array of up to 50.
   */
  tenant?: string | Array<string>;

  /**
   * The IANA timezone used to bucket counts into days. Defaults to UTC.
   */
  timezone?: string;

  /**
   * Only count messages from these workflows, by workflow key. Can't be combined
   * with `broadcast`. Accepts one value or an array of up to 50.
   */
  workflow?: string | Array<string>;
}

export declare namespace Analytics {
  export {
    type MessageAnalyticsBreakdown as MessageAnalyticsBreakdown,
    type AnalyticsMessagesResponse as AnalyticsMessagesResponse,
    type AnalyticsMessagesParams as AnalyticsMessagesParams,
  };
}
