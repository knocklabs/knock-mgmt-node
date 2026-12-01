// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class ChannelProviders extends APIResource {
  /**
   * Returns a channel provider with the settings it takes. This includes providers
   * that existing channels use but new channels can't, which `listChannelProviders`
   * leaves out. Settings marked `secret` are write-only: a channel's secret values
   * are never returned.
   *
   * Returns a 404 when no provider has the id, or when the provider isn't enabled
   * for the account.
   *
   * @example
   * ```ts
   * const channelProvider =
   *   await client.channelProviders.retrieve('provider_id');
   * ```
   */
  retrieve(providerID: string, options?: RequestOptions): APIPromise<ChannelProvider> {
    return this._client.get(path`/v1/channel_providers/${providerID}`, options);
  }

  /**
   * Returns the providers available for creating channels, with the settings each
   * provider takes. Providers that existing channels use but new channels can't are
   * left out; get them with `getChannelProvider`. Settings marked `secret` are
   * write-only: a channel's secret values are never returned.
   *
   * Some providers require more settings depending on another setting's value, such
   * as the certificate or token fields for APNs' `auth_scheme`. Those are checked
   * when the channel's settings are saved.
   *
   * @example
   * ```ts
   * const channelProviders =
   *   await client.channelProviders.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<ChannelProviderListResponse> {
    return this._client.get('/v1/channel_providers', options);
  }
}

/**
 * A channel provider, with the settings it takes.
 */
export interface ChannelProvider {
  /**
   * The provider's id, used as a channel's `provider`.
   */
  id: string;

  /**
   * The type of channel the provider sends messages through.
   */
  channel_type: 'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http';

  /**
   * The provider's display name.
   */
  name: string;

  /**
   * The settings the provider takes in a channel's environment settings.
   */
  settings: Array<ChannelProvider.Setting>;
}

export namespace ChannelProvider {
  /**
   * A setting a channel provider takes in a channel's environment settings.
   */
  export interface Setting {
    /**
     * The value the setting takes when a channel doesn't set it, or null when it has
     * no default.
     */
    default: unknown;

    /**
     * The values the setting accepts, or null when it accepts any value.
     */
    enum: Array<string> | null;

    /**
     * The setting's key in a channel's provider settings.
     */
    name: string;

    /**
     * Whether the provider always requires the setting.
     */
    required: boolean;

    /**
     * Whether the setting is a secret. Secret values are write-only and never
     * returned.
     */
    secret: boolean;

    /**
     * The JSON type of the setting's value.
     */
    type: 'string' | 'boolean' | 'integer' | 'number' | 'object' | 'array';
  }
}

/**
 * Channel providers available for creating channels.
 */
export interface ChannelProviderListResponse {
  /**
   * Channel providers.
   */
  entries: Array<ChannelProvider>;
}

export declare namespace ChannelProviders {
  export {
    type ChannelProvider as ChannelProvider,
    type ChannelProviderListResponse as ChannelProviderListResponse,
  };
}
