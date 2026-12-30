// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Pagination from './core/pagination';
import { AbstractPage, type EntriesCursorParams, EntriesCursorResponse } from './core/pagination';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import {
  Analytics,
  AnalyticsMessagesParams,
  AnalyticsMessagesResponse,
  MessageAnalyticsBreakdown,
} from './resources/analytics';
import {
  APIKey,
  APIKeyCreateParams,
  APIKeyDeleteParams,
  APIKeyExchangeParams,
  APIKeyExchangeResponse,
  APIKeyListParams,
  APIKeys,
  APIKeysEntriesCursor,
} from './resources/api-keys';
import {
  APILog,
  APILogListParams,
  APILogRetrieveParams,
  APILogs,
  APILogsEntriesCursor,
} from './resources/api-logs';
import {
  Asset,
  AssetCreateParams,
  AssetDeleteResponse,
  AssetListParams,
  AssetUploadsParams,
  AssetUploadsResponse,
  Assets,
  AssetsEntriesCursor,
} from './resources/assets';
import {
  Audience,
  AudienceArchiveParams,
  AudienceArchiveResponse,
  AudienceCondition,
  AudienceDiscardParams,
  AudienceDiscardResponse,
  AudienceListParams,
  AudienceRequest,
  AudienceRetrieveParams,
  AudienceUnarchiveParams,
  AudienceUnarchiveResponse,
  AudienceUpsertParams,
  AudienceUpsertResponse,
  AudienceValidateParams,
  AudienceValidateResponse,
  Audiences,
  AudiencesEntriesCursor,
  DynamicAudience,
  StaticAudience,
} from './resources/audiences';
import {
  AuditLogListParams,
  AuditLogListResponse,
  AuditLogListResponsesEntriesCursor,
  AuditLogs,
} from './resources/audit-logs';
import { Auth, AuthVerifyResponse } from './resources/auth';
import { Billing, BillingSummary } from './resources/billing';
import {
  Branch,
  BranchCreateParams,
  BranchDeleteParams,
  BranchListParams,
  BranchRebaseParams,
  BranchRetrieveParams,
  Branches,
  BranchesEntriesCursor,
} from './resources/branches';
import {
  AnalyticsMessageCounts,
  AnalyticsMessageEngagement,
  Broadcast,
  BroadcastAnalyticsParams,
  BroadcastAnalyticsResponse,
  BroadcastCancelParams,
  BroadcastCancelResponse,
  BroadcastDeleteParams,
  BroadcastDeleteResponse,
  BroadcastListParams,
  BroadcastRequest,
  BroadcastRetrieveParams,
  BroadcastRunParams,
  BroadcastRunResponse,
  BroadcastSendParams,
  BroadcastSendResponse,
  BroadcastUnarchiveParams,
  BroadcastUnarchiveResponse,
  BroadcastUpsertParams,
  BroadcastUpsertResponse,
  BroadcastValidateParams,
  BroadcastValidateResponse,
  Broadcasts,
  BroadcastsEntriesCursor,
  WorkflowWaitForEventStep,
} from './resources/broadcasts';
import {
  ChannelGroup,
  ChannelGroupListParams,
  ChannelGroupRule,
  ChannelGroupUpsertParams,
  ChannelGroupUpsertResponse,
  ChannelGroups,
  ChannelGroupsEntriesCursor,
} from './resources/channel-groups';
import {
  ChannelProvider,
  ChannelProviderListResponse,
  ChannelProviders,
} from './resources/channel-providers';
import {
  Channel,
  ChannelAnalyticsParams,
  ChannelAnalyticsResponse,
  ChannelEnvironmentSettings,
  ChannelListParams,
  ChannelRequest,
  ChannelUpdateParams,
  ChannelUpdateResponse,
  ChannelValidateParams,
  ChannelValidateResponse,
  Channels,
  ChannelsEntriesCursor,
  ChatChannelSettings,
  EmailChannelSettings,
  InAppFeedChannelSettings,
  PushChannelSettings,
  SMSChannelSettings,
} from './resources/channels';
import {
  Commit,
  CommitCommitAllParams,
  CommitCommitAllResponse,
  CommitListParams,
  CommitPromoteAllParams,
  CommitPromoteAllResponse,
  CommitPromoteOneResponse,
  CommitRevertParams,
  CommitRevertResponse,
  Commits,
  CommitsEntriesCursor,
  PromoteGroup,
} from './resources/commits';
import {
  DataSourceDeleteParams,
  DataSourceListEventsParams,
  DataSourceListLogsParams,
  DataSourceListSourcesParams,
  DataSourceRehearseParams,
  DataSourceRetrieveParams,
  DataSourceRetrieveProviderParams,
  DataSourceRetrieveStatusParams,
  DataSourceUpsertParams,
  DataSourceUpsertResponse,
  DataSources,
  Source,
  SourceEnvironmentSettings,
  SourceEvent,
  SourceEventActionMapping,
  SourceEventsResponse,
  SourceLog,
  SourceLogAction,
  SourceLogsEntriesCursor,
  SourceLogsResponse,
  SourcePreprocessScript,
  SourceProviderResponse,
  SourceProvidersResponse,
  SourceRehearseRequest,
  SourceRehearseResponse,
  SourceRequest,
  SourceStatusResponse,
  SourcesResponse,
} from './resources/data-sources';
import {
  Domain,
  DomainListParams,
  DomainUpdateParams,
  DomainUpdateResponse,
  DomainVerifyResponse,
  Domains,
  DomainsEntriesCursor,
} from './resources/domains';
import {
  BrandingOverrides,
  EmailLayout,
  EmailLayoutDefaultParams,
  EmailLayoutDefaultResponse,
  EmailLayoutDeleteParams,
  EmailLayoutDeleteResponse,
  EmailLayoutDiscardParams,
  EmailLayoutDiscardResponse,
  EmailLayoutListParams,
  EmailLayoutPreviewParams,
  EmailLayoutPreviewResponse,
  EmailLayoutRequest,
  EmailLayoutRetrieveParams,
  EmailLayoutUnarchiveParams,
  EmailLayoutUnarchiveResponse,
  EmailLayoutUpsertParams,
  EmailLayoutUpsertResponse,
  EmailLayoutValidateParams,
  EmailLayoutValidateResponse,
  EmailLayouts,
  EmailLayoutsEntriesCursor,
} from './resources/email-layouts';
import { Feedback, FeedbackCreateParams, FeedbackCreateResponse } from './resources/feedback';
import {
  GuideGroup,
  GuideGroupDisplayInterval,
  GuideGroupDisplaySequence,
  GuideGroupListParams,
  GuideGroupListResponse,
  GuideGroupRetrieveParams,
  GuideGroupUpdateParams,
  GuideGroupUpdateResponse,
  GuideGroups,
} from './resources/guide-groups';
import {
  Guide,
  GuideActivateParams,
  GuideActivateResponse,
  GuideActivationURLPattern,
  GuideActivationURLRule,
  GuideAnalyticsParams,
  GuideAnalyticsResponse,
  GuideArchiveParams,
  GuideArchiveResponse,
  GuideDiscardParams,
  GuideDiscardResponse,
  GuideListParams,
  GuideRequest,
  GuideRetrieveParams,
  GuideStep,
  GuideUnarchiveParams,
  GuideUnarchiveResponse,
  GuideUpsertParams,
  GuideUpsertResponse,
  GuideValidateParams,
  GuideValidateResponse,
  Guides,
  GuidesEntriesCursor,
} from './resources/guides';
import {
  HeadlessAccountChallengeResponse,
  HeadlessAccountClaimParams,
  HeadlessAccountClaimResponse,
  HeadlessAccountCreateParams,
  HeadlessAccountCreateResponse,
  HeadlessAccountRetrieveStatusResponse,
  HeadlessAccounts,
} from './resources/headless-accounts';
import { Member, MemberListParams, MemberUser, Members, MembersEntriesCursor } from './resources/members';
import {
  MessageType,
  MessageTypeDeleteParams,
  MessageTypeDeleteResponse,
  MessageTypeDiscardParams,
  MessageTypeDiscardResponse,
  MessageTypeListParams,
  MessageTypeRequest,
  MessageTypeRetrieveParams,
  MessageTypeUnarchiveParams,
  MessageTypeUnarchiveResponse,
  MessageTypeUpsertParams,
  MessageTypeUpsertResponse,
  MessageTypeValidateParams,
  MessageTypeValidateResponse,
  MessageTypeVariant,
  MessageTypes,
  MessageTypesEntriesCursor,
} from './resources/message-types';
import {
  PartialDeleteParams,
  PartialDeleteResponse,
  PartialDiscardParams,
  PartialDiscardResponse,
  PartialListParams,
  PartialPreviewParams,
  PartialPreviewResponse,
  PartialRequest,
  PartialResource,
  PartialResourcesEntriesCursor,
  PartialRetrieveParams,
  PartialUnarchiveParams,
  PartialUnarchiveResponse,
  PartialUpsertParams,
  PartialUpsertResponse,
  PartialValidateParams,
  PartialValidateResponse,
  Partials,
} from './resources/partials';
import {
  PreferenceCategories,
  PreferenceCategory,
  PreferenceCategoryListResponse,
  PreferenceCategoryUpsertResponse,
} from './resources/preference-categories';
import {
  PreferenceCenter,
  PreferenceCenterResetParams,
  PreferenceCenterResetResponse,
  PreferenceCenterRetrieveParams,
  PreferenceCenterRetrieveResponse,
  PreferenceCenterUpsertParams,
  PreferenceCenterUpsertResponse,
} from './resources/preference-center';
import {
  ReusableRequest,
  ReusableRequestArchiveParams,
  ReusableRequestArchiveResponse,
  ReusableRequestDiscardParams,
  ReusableRequestDiscardResponse,
  ReusableRequestListParams,
  ReusableRequestRequest,
  ReusableRequestRetrieveParams,
  ReusableRequestSettings,
  ReusableRequestUnarchiveParams,
  ReusableRequestUnarchiveResponse,
  ReusableRequestUpsertParams,
  ReusableRequestUpsertResponse,
  ReusableRequestValidateParams,
  ReusableRequestValidateResponse,
  ReusableRequests,
  ReusableRequestsEntriesCursor,
} from './resources/reusable-requests';
import {
  ItemSchema,
  ItemSchemaProperty,
  ItemSchemaRequest,
  SchemaListParams,
  SchemaListResponse,
  SchemaRetrieveParams,
  SchemaRetrieveResponse,
  SchemaUpsertParams,
  SchemaUpsertResponse,
  SchemaValidateParams,
  SchemaValidateResponse,
  Schemas,
} from './resources/schemas';
import {
  SigningKey,
  SigningKeyCreateParams,
  SigningKeyListParams,
  SigningKeys,
  SigningKeysEntriesCursor,
} from './resources/signing-keys';
import { Tag, TagListResponse, TagUpsertParams, TagUpsertResponse, Tags } from './resources/tags';
import {
  ChatTemplate,
  EmailTemplate,
  InAppFeedTemplate,
  PushTemplate,
  RequestTemplate,
  SMSTemplate,
  TemplatePreviewParams,
  TemplatePreviewResponse,
  Templates,
  WebhookTemplate,
} from './resources/templates';
import {
  Translation,
  TranslationDeleteParams,
  TranslationDeleteResponse,
  TranslationDiscardParams,
  TranslationDiscardResponse,
  TranslationListParams,
  TranslationRequest,
  TranslationRetrieveParams,
  TranslationRetrieveResponse,
  TranslationUnarchiveParams,
  TranslationUnarchiveResponse,
  TranslationUpsertParams,
  TranslationUpsertResponse,
  TranslationValidateParams,
  TranslationValidateResponse,
  Translations,
  TranslationsEntriesCursor,
} from './resources/translations';
import {
  Variable,
  VariableDeleteParams,
  VariableListParams,
  VariableUpsertParams,
  Variables,
  VariablesEntriesCursor,
} from './resources/variables';
import {
  WarehouseSync,
  WarehouseSyncChangeTracking,
  WarehouseSyncDeleteParams,
  WarehouseSyncDeleteResponse,
  WarehouseSyncListParams,
  WarehouseSyncListRunsParams,
  WarehouseSyncListRunsResponse,
  WarehouseSyncMapping,
  WarehouseSyncRequest,
  WarehouseSyncRetrieveParams,
  WarehouseSyncRetryDeliveryParams,
  WarehouseSyncRetryDeliveryResponse,
  WarehouseSyncRunParams,
  WarehouseSyncRunResponse,
  WarehouseSyncSource,
  WarehouseSyncTarget,
  WarehouseSyncUpdateSettingsParams,
  WarehouseSyncUpdateSettingsResponse,
  WarehouseSyncUpsertParams,
  WarehouseSyncUpsertResponse,
  WarehouseSyncValidateParams,
  WarehouseSyncValidateResponse,
  WarehouseSyncs,
  WarehouseSyncsEntriesCursor,
} from './resources/warehouse-syncs';
import {
  Warehouse,
  WarehouseDeleteParams,
  WarehouseDeleteResponse,
  WarehouseListParams,
  WarehouseRetrieveParams,
  WarehouseTestParams,
  WarehouseTestResponse,
  WarehouseUpdateParams,
  WarehouseUpdateResponse,
  Warehouses,
  WarehousesEntriesCursor,
} from './resources/warehouses';
import {
  Webhook,
  WebhookCreateParams,
  WebhookCreateResponse,
  WebhookDeleteParams,
  WebhookDeleteResponse,
  WebhookListParams,
  WebhookRequest,
  WebhookRetrieveParams,
  WebhookUpdateParams,
  WebhookUpdateResponse,
  Webhooks,
  WebhooksEntriesCursor,
} from './resources/webhooks';
import {
  Environment,
  EnvironmentCreateParams,
  EnvironmentListParams,
  EnvironmentUpdateParams,
  Environments,
  EnvironmentsEntriesCursor,
} from './resources/environments/environments';
import {
  Goal,
  GoalArchiveParams,
  GoalArchiveResponse,
  GoalCloneParams,
  GoalCloneResponse,
  GoalCondition,
  GoalListParams,
  GoalRequest,
  GoalRetrieveParams,
  GoalUpsertParams,
  GoalUpsertResponse,
  GoalValidateParams,
  GoalValidateResponse,
  Goals,
  GoalsEntriesCursor,
  WorkflowWaitForEventAudienceEvent,
  WorkflowWaitForEventIntegrationSourceEvent,
} from './resources/goals/goals';
import {
  AnalyticsEngagement,
  Condition,
  ConditionGroup,
  ConditionGroupAllMatch,
  Duration,
  ExitCriteriaItems,
  InlineIdentifyUserRequest,
  SendWindow,
  Workflow,
  WorkflowAIAgentStep,
  WorkflowActivateParams,
  WorkflowActivateResponse,
  WorkflowAnalyticsParams,
  WorkflowAnalyticsResponse,
  WorkflowBatchStep,
  WorkflowBranchStep,
  WorkflowChatStep,
  WorkflowDelayStep,
  WorkflowDeleteParams,
  WorkflowDeleteResponse,
  WorkflowDiscardParams,
  WorkflowDiscardResponse,
  WorkflowEmailStep,
  WorkflowFetchStep,
  WorkflowInAppFeedStep,
  WorkflowInAppGuideStep,
  WorkflowListParams,
  WorkflowPushStep,
  WorkflowRandomCohortStep,
  WorkflowRandomCohortStepBranch,
  WorkflowRequest,
  WorkflowRetrieveParams,
  WorkflowRetrieveResponse,
  WorkflowRunCounts,
  WorkflowRunParams,
  WorkflowRunResponse,
  WorkflowSMSStep,
  WorkflowStep,
  WorkflowThrottleStep,
  WorkflowTriggerEvents,
  WorkflowTriggerWorkflowStep,
  WorkflowUnarchiveParams,
  WorkflowUnarchiveResponse,
  WorkflowUpdateDataStep,
  WorkflowUpdateObjectStep,
  WorkflowUpdateTenantStep,
  WorkflowUpdateUserStep,
  WorkflowUpsertParams,
  WorkflowUpsertResponse,
  WorkflowValidateParams,
  WorkflowValidateResponse,
  WorkflowWebhookStep,
  Workflows,
  WorkflowsEntriesCursor,
} from './resources/workflows/workflows';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

export interface ClientOptions {
  /**
   * Defaults to process.env['KNOCK_SERVICE_TOKEN'].
   */
  serviceToken?: string | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['KNOCK_MGMT_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['KNOCK_MGMT_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Knock Mgmt API.
 */
export class KnockMgmt {
  serviceToken: string;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Knock Mgmt API.
   *
   * @param {string | undefined} [opts.serviceToken=process.env['KNOCK_SERVICE_TOKEN'] ?? undefined]
   * @param {string} [opts.baseURL=process.env['KNOCK_MGMT_BASE_URL'] ?? https://control.knock.app] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('KNOCK_MGMT_BASE_URL'),
    serviceToken = readEnv('KNOCK_SERVICE_TOKEN'),
    ...opts
  }: ClientOptions = {}) {
    if (serviceToken === undefined) {
      throw new Errors.KnockMgmtError(
        "The KNOCK_SERVICE_TOKEN environment variable is missing or empty; either provide it, or instantiate the KnockMgmt client with an serviceToken option, like new KnockMgmt({ serviceToken: 'My Service Token' }).",
      );
    }

    const options: ClientOptions = {
      serviceToken,
      ...opts,
      baseURL: baseURL || `https://control.knock.app`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? KnockMgmt.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('KNOCK_MGMT_LOG'), "process.env['KNOCK_MGMT_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('KNOCK_MGMT_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.serviceToken = serviceToken;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      serviceToken: this.serviceToken,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://control.knock.app';
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    return buildHeaders([{ Authorization: `Bearer ${this.serviceToken}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  getAPIList<Item, PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>>(
    path: string,
    Page: new (...args: any[]) => PageClass,
    opts?: PromiseOrValue<RequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    return this.requestAPIList(
      Page,
      opts && 'then' in opts ?
        opts.then((opts) => ({ method: 'get', path, ...opts }))
      : { method: 'get', path, ...opts },
    );
  }

  requestAPIList<
    Item = unknown,
    PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>,
  >(
    Page: new (...args: ConstructorParameters<typeof Pagination.AbstractPage>) => PageClass,
    options: PromiseOrValue<FinalRequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    const request = this.makeRequest(options, null, undefined);
    return new Pagination.PagePromise<PageClass, Item>(this as any as KnockMgmt, request, Page);
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static KnockMgmt = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static KnockMgmtError = Errors.KnockMgmtError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  templates: API.Templates = new API.Templates(this);
  /**
   * Email layouts wrap your email templates and provide a consistent look and feel.
   */
  emailLayouts: API.EmailLayouts = new API.EmailLayouts(this);
  /**
   * Commits are versioned changes to resources.
   */
  commits: API.Commits = new API.Commits(this);
  /**
   * Partials allow you to reuse content across templates.
   */
  partials: API.Partials = new API.Partials(this);
  /**
   * Translations are per-locale string files that can be used in your templates.
   */
  translations: API.Translations = new API.Translations(this);
  workflows: API.Workflows = new API.Workflows(this);
  /**
   * A message type allows you to specify an in-app schema that defines the fields available for your in-app notifications.
   */
  messageTypes: API.MessageTypes = new API.MessageTypes(this);
  /**
   * Resources for managing your Knock account.
   */
  auth: API.Auth = new API.Auth(this);
  /**
   * API keys authenticate requests to the Knock API in an environment.
   */
  apiKeys: API.APIKeys = new API.APIKeys(this);
  channelGroups: API.ChannelGroups = new API.ChannelGroups(this);
  channels: API.Channels = new API.Channels(this);
  members: API.Members = new API.Members(this);
  /**
   * Sources receive external events that can trigger Knock actions.
   */
  dataSources: API.DataSources = new API.DataSources(this);
  /**
   * Environments are isolated instances of your account that map to your infrastructure.
   */
  environments: API.Environments = new API.Environments(this);
  variables: API.Variables = new API.Variables(this);
  guides: API.Guides = new API.Guides(this);
  /**
   * Branches in Knock are a way to isolate changes to your Knock resources.
   */
  branches: API.Branches = new API.Branches(this);
  broadcasts: API.Broadcasts = new API.Broadcasts(this);
  /**
   * Audiences define sets of users that can be targeted for notifications.
   */
  audiences: API.Audiences = new API.Audiences(this);
  /**
   * Goals define event conditions that are tracked and attributed to messaging resources.
   */
  goals: API.Goals = new API.Goals(this);
  /**
   * Assets are uploaded files available to your Knock account.
   */
  assets: API.Assets = new API.Assets(this);
  /**
   * Tags are a project-level catalog of labels that can be applied to workflows, partials, guides, and broadcasts.
   */
  tags: API.Tags = new API.Tags(this);
  schemas: API.Schemas = new API.Schemas(this);
  preferenceCenter: API.PreferenceCenter = new API.PreferenceCenter(this);
  /**
   * Resources for managing your Knock account.
   */
  billing: API.Billing = new API.Billing(this);
  /**
   * Preference categories are a project-level catalog of categories that can be applied to workflows and broadcasts.
   */
  preferenceCategories: API.PreferenceCategories = new API.PreferenceCategories(this);
  /**
   * Reusable requests are HTTP steps that workflows can link to and share across an account.
   */
  reusableRequests: API.ReusableRequests = new API.ReusableRequests(this);
  auditLogs: API.AuditLogs = new API.AuditLogs(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  /**
   * Warehouse syncs read rows from a warehouse on a schedule and write them to Knock.
   */
  warehouseSyncs: API.WarehouseSyncs = new API.WarehouseSyncs(this);
  /**
   * Headless accounts let an agent create a Knock account on its own and hand it to a person to claim.
   */
  headlessAccounts: API.HeadlessAccounts = new API.HeadlessAccounts(this);
  /**
   * Warehouses are the databases in your data warehouse that Knock reads from.
   */
  warehouses: API.Warehouses = new API.Warehouses(this);
  /**
   * Feedback lets you report bugs, friction, and feature requests to Knock.
   */
  feedback: API.Feedback = new API.Feedback(this);
  channelProviders: API.ChannelProviders = new API.ChannelProviders(this);
  /**
   * Guides let you define in-app guides that can be displayed to users based on priority and other conditions.
   */
  guideGroups: API.GuideGroups = new API.GuideGroups(this);
  /**
   * Domains are custom hostnames an account uses in place of Knock's, such as for the hosted preference center.
   */
  domains: API.Domains = new API.Domains(this);
  /**
   * Signing keys are used to sign user tokens for an environment when enhanced security mode is enabled.
   */
  signingKeys: API.SigningKeys = new API.SigningKeys(this);
  /**
   * Analytics report message counts and engagement for the resources in an environment.
   */
  analytics: API.Analytics = new API.Analytics(this);
  /**
   * API logs record the requests made to the Knock API in an environment and the responses they got.
   */
  apiLogs: API.APILogs = new API.APILogs(this);
}

KnockMgmt.Templates = Templates;
KnockMgmt.EmailLayouts = EmailLayouts;
KnockMgmt.Commits = Commits;
KnockMgmt.Partials = Partials;
KnockMgmt.Translations = Translations;
KnockMgmt.Workflows = Workflows;
KnockMgmt.MessageTypes = MessageTypes;
KnockMgmt.Auth = Auth;
KnockMgmt.APIKeys = APIKeys;
KnockMgmt.ChannelGroups = ChannelGroups;
KnockMgmt.Channels = Channels;
KnockMgmt.Members = Members;
KnockMgmt.DataSources = DataSources;
KnockMgmt.Environments = Environments;
KnockMgmt.Variables = Variables;
KnockMgmt.Guides = Guides;
KnockMgmt.Branches = Branches;
KnockMgmt.Broadcasts = Broadcasts;
KnockMgmt.Audiences = Audiences;
KnockMgmt.Goals = Goals;
KnockMgmt.Assets = Assets;
KnockMgmt.Tags = Tags;
KnockMgmt.Schemas = Schemas;
KnockMgmt.PreferenceCenter = PreferenceCenter;
KnockMgmt.Billing = Billing;
KnockMgmt.PreferenceCategories = PreferenceCategories;
KnockMgmt.ReusableRequests = ReusableRequests;
KnockMgmt.AuditLogs = AuditLogs;
KnockMgmt.Webhooks = Webhooks;
KnockMgmt.WarehouseSyncs = WarehouseSyncs;
KnockMgmt.HeadlessAccounts = HeadlessAccounts;
KnockMgmt.Warehouses = Warehouses;
KnockMgmt.Feedback = Feedback;
KnockMgmt.ChannelProviders = ChannelProviders;
KnockMgmt.GuideGroups = GuideGroups;
KnockMgmt.Domains = Domains;
KnockMgmt.SigningKeys = SigningKeys;
KnockMgmt.Analytics = Analytics;
KnockMgmt.APILogs = APILogs;

export declare namespace KnockMgmt {
  export type RequestOptions = Opts.RequestOptions;

  export import EntriesCursor = Pagination.EntriesCursor;
  export {
    type EntriesCursorParams as EntriesCursorParams,
    type EntriesCursorResponse as EntriesCursorResponse,
  };

  export {
    Templates as Templates,
    type ChatTemplate as ChatTemplate,
    type EmailTemplate as EmailTemplate,
    type InAppFeedTemplate as InAppFeedTemplate,
    type PushTemplate as PushTemplate,
    type RequestTemplate as RequestTemplate,
    type SMSTemplate as SMSTemplate,
    type WebhookTemplate as WebhookTemplate,
    type TemplatePreviewResponse as TemplatePreviewResponse,
    type TemplatePreviewParams as TemplatePreviewParams,
  };

  export {
    EmailLayouts as EmailLayouts,
    type BrandingOverrides as BrandingOverrides,
    type EmailLayout as EmailLayout,
    type EmailLayoutRequest as EmailLayoutRequest,
    type EmailLayoutDeleteResponse as EmailLayoutDeleteResponse,
    type EmailLayoutDefaultResponse as EmailLayoutDefaultResponse,
    type EmailLayoutDiscardResponse as EmailLayoutDiscardResponse,
    type EmailLayoutPreviewResponse as EmailLayoutPreviewResponse,
    type EmailLayoutUnarchiveResponse as EmailLayoutUnarchiveResponse,
    type EmailLayoutUpsertResponse as EmailLayoutUpsertResponse,
    type EmailLayoutValidateResponse as EmailLayoutValidateResponse,
    type EmailLayoutsEntriesCursor as EmailLayoutsEntriesCursor,
    type EmailLayoutRetrieveParams as EmailLayoutRetrieveParams,
    type EmailLayoutListParams as EmailLayoutListParams,
    type EmailLayoutDeleteParams as EmailLayoutDeleteParams,
    type EmailLayoutDefaultParams as EmailLayoutDefaultParams,
    type EmailLayoutDiscardParams as EmailLayoutDiscardParams,
    type EmailLayoutPreviewParams as EmailLayoutPreviewParams,
    type EmailLayoutUnarchiveParams as EmailLayoutUnarchiveParams,
    type EmailLayoutUpsertParams as EmailLayoutUpsertParams,
    type EmailLayoutValidateParams as EmailLayoutValidateParams,
  };

  export {
    Commits as Commits,
    type Commit as Commit,
    type PromoteGroup as PromoteGroup,
    type CommitCommitAllResponse as CommitCommitAllResponse,
    type CommitPromoteAllResponse as CommitPromoteAllResponse,
    type CommitPromoteOneResponse as CommitPromoteOneResponse,
    type CommitRevertResponse as CommitRevertResponse,
    type CommitsEntriesCursor as CommitsEntriesCursor,
    type CommitListParams as CommitListParams,
    type CommitCommitAllParams as CommitCommitAllParams,
    type CommitPromoteAllParams as CommitPromoteAllParams,
    type CommitRevertParams as CommitRevertParams,
  };

  export {
    Partials as Partials,
    type PartialRequest as PartialRequest,
    type PartialResource as PartialResource,
    type PartialDeleteResponse as PartialDeleteResponse,
    type PartialDiscardResponse as PartialDiscardResponse,
    type PartialPreviewResponse as PartialPreviewResponse,
    type PartialUnarchiveResponse as PartialUnarchiveResponse,
    type PartialUpsertResponse as PartialUpsertResponse,
    type PartialValidateResponse as PartialValidateResponse,
    type PartialResourcesEntriesCursor as PartialResourcesEntriesCursor,
    type PartialRetrieveParams as PartialRetrieveParams,
    type PartialListParams as PartialListParams,
    type PartialDeleteParams as PartialDeleteParams,
    type PartialDiscardParams as PartialDiscardParams,
    type PartialPreviewParams as PartialPreviewParams,
    type PartialUnarchiveParams as PartialUnarchiveParams,
    type PartialUpsertParams as PartialUpsertParams,
    type PartialValidateParams as PartialValidateParams,
  };

  export {
    Translations as Translations,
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

  export {
    Workflows as Workflows,
    type AnalyticsEngagement as AnalyticsEngagement,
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
    type WorkflowRunCounts as WorkflowRunCounts,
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
    type WorkflowAnalyticsResponse as WorkflowAnalyticsResponse,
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
    type WorkflowAnalyticsParams as WorkflowAnalyticsParams,
    type WorkflowDiscardParams as WorkflowDiscardParams,
    type WorkflowRunParams as WorkflowRunParams,
    type WorkflowUnarchiveParams as WorkflowUnarchiveParams,
    type WorkflowUpsertParams as WorkflowUpsertParams,
    type WorkflowValidateParams as WorkflowValidateParams,
  };

  export {
    MessageTypes as MessageTypes,
    type MessageType as MessageType,
    type MessageTypeRequest as MessageTypeRequest,
    type MessageTypeVariant as MessageTypeVariant,
    type MessageTypeDeleteResponse as MessageTypeDeleteResponse,
    type MessageTypeDiscardResponse as MessageTypeDiscardResponse,
    type MessageTypeUnarchiveResponse as MessageTypeUnarchiveResponse,
    type MessageTypeUpsertResponse as MessageTypeUpsertResponse,
    type MessageTypeValidateResponse as MessageTypeValidateResponse,
    type MessageTypesEntriesCursor as MessageTypesEntriesCursor,
    type MessageTypeRetrieveParams as MessageTypeRetrieveParams,
    type MessageTypeListParams as MessageTypeListParams,
    type MessageTypeDeleteParams as MessageTypeDeleteParams,
    type MessageTypeDiscardParams as MessageTypeDiscardParams,
    type MessageTypeUnarchiveParams as MessageTypeUnarchiveParams,
    type MessageTypeUpsertParams as MessageTypeUpsertParams,
    type MessageTypeValidateParams as MessageTypeValidateParams,
  };

  export { Auth as Auth, type AuthVerifyResponse as AuthVerifyResponse };

  export {
    APIKeys as APIKeys,
    type APIKey as APIKey,
    type APIKeyExchangeResponse as APIKeyExchangeResponse,
    type APIKeysEntriesCursor as APIKeysEntriesCursor,
    type APIKeyCreateParams as APIKeyCreateParams,
    type APIKeyListParams as APIKeyListParams,
    type APIKeyDeleteParams as APIKeyDeleteParams,
    type APIKeyExchangeParams as APIKeyExchangeParams,
  };

  export {
    ChannelGroups as ChannelGroups,
    type ChannelGroup as ChannelGroup,
    type ChannelGroupRule as ChannelGroupRule,
    type ChannelGroupUpsertResponse as ChannelGroupUpsertResponse,
    type ChannelGroupsEntriesCursor as ChannelGroupsEntriesCursor,
    type ChannelGroupListParams as ChannelGroupListParams,
    type ChannelGroupUpsertParams as ChannelGroupUpsertParams,
  };

  export {
    Channels as Channels,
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

  export {
    Members as Members,
    type Member as Member,
    type MemberUser as MemberUser,
    type MembersEntriesCursor as MembersEntriesCursor,
    type MemberListParams as MemberListParams,
  };

  export {
    DataSources as DataSources,
    type Source as Source,
    type SourceEnvironmentSettings as SourceEnvironmentSettings,
    type SourceEvent as SourceEvent,
    type SourceEventActionMapping as SourceEventActionMapping,
    type SourceEventsResponse as SourceEventsResponse,
    type SourceLog as SourceLog,
    type SourceLogAction as SourceLogAction,
    type SourceLogsResponse as SourceLogsResponse,
    type SourcePreprocessScript as SourcePreprocessScript,
    type SourceProviderResponse as SourceProviderResponse,
    type SourceProvidersResponse as SourceProvidersResponse,
    type SourceRehearseRequest as SourceRehearseRequest,
    type SourceRehearseResponse as SourceRehearseResponse,
    type SourceRequest as SourceRequest,
    type SourceStatusResponse as SourceStatusResponse,
    type SourcesResponse as SourcesResponse,
    type DataSourceUpsertResponse as DataSourceUpsertResponse,
    type SourceLogsEntriesCursor as SourceLogsEntriesCursor,
    type DataSourceRetrieveParams as DataSourceRetrieveParams,
    type DataSourceDeleteParams as DataSourceDeleteParams,
    type DataSourceListEventsParams as DataSourceListEventsParams,
    type DataSourceListLogsParams as DataSourceListLogsParams,
    type DataSourceListSourcesParams as DataSourceListSourcesParams,
    type DataSourceRehearseParams as DataSourceRehearseParams,
    type DataSourceRetrieveProviderParams as DataSourceRetrieveProviderParams,
    type DataSourceRetrieveStatusParams as DataSourceRetrieveStatusParams,
    type DataSourceUpsertParams as DataSourceUpsertParams,
  };

  export {
    Environments as Environments,
    type Environment as Environment,
    type EnvironmentsEntriesCursor as EnvironmentsEntriesCursor,
    type EnvironmentCreateParams as EnvironmentCreateParams,
    type EnvironmentUpdateParams as EnvironmentUpdateParams,
    type EnvironmentListParams as EnvironmentListParams,
  };

  export {
    Variables as Variables,
    type Variable as Variable,
    type VariablesEntriesCursor as VariablesEntriesCursor,
    type VariableListParams as VariableListParams,
    type VariableDeleteParams as VariableDeleteParams,
    type VariableUpsertParams as VariableUpsertParams,
  };

  export {
    Guides as Guides,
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

  export {
    Branches as Branches,
    type Branch as Branch,
    type BranchesEntriesCursor as BranchesEntriesCursor,
    type BranchCreateParams as BranchCreateParams,
    type BranchRetrieveParams as BranchRetrieveParams,
    type BranchListParams as BranchListParams,
    type BranchDeleteParams as BranchDeleteParams,
    type BranchRebaseParams as BranchRebaseParams,
  };

  export {
    Broadcasts as Broadcasts,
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

  export {
    Audiences as Audiences,
    type Audience as Audience,
    type AudienceCondition as AudienceCondition,
    type AudienceRequest as AudienceRequest,
    type DynamicAudience as DynamicAudience,
    type StaticAudience as StaticAudience,
    type AudienceArchiveResponse as AudienceArchiveResponse,
    type AudienceDiscardResponse as AudienceDiscardResponse,
    type AudienceUnarchiveResponse as AudienceUnarchiveResponse,
    type AudienceUpsertResponse as AudienceUpsertResponse,
    type AudienceValidateResponse as AudienceValidateResponse,
    type AudiencesEntriesCursor as AudiencesEntriesCursor,
    type AudienceRetrieveParams as AudienceRetrieveParams,
    type AudienceListParams as AudienceListParams,
    type AudienceArchiveParams as AudienceArchiveParams,
    type AudienceDiscardParams as AudienceDiscardParams,
    type AudienceUnarchiveParams as AudienceUnarchiveParams,
    type AudienceUpsertParams as AudienceUpsertParams,
    type AudienceValidateParams as AudienceValidateParams,
  };

  export {
    Goals as Goals,
    type Goal as Goal,
    type GoalCondition as GoalCondition,
    type GoalRequest as GoalRequest,
    type WorkflowWaitForEventAudienceEvent as WorkflowWaitForEventAudienceEvent,
    type WorkflowWaitForEventIntegrationSourceEvent as WorkflowWaitForEventIntegrationSourceEvent,
    type GoalArchiveResponse as GoalArchiveResponse,
    type GoalCloneResponse as GoalCloneResponse,
    type GoalUpsertResponse as GoalUpsertResponse,
    type GoalValidateResponse as GoalValidateResponse,
    type GoalsEntriesCursor as GoalsEntriesCursor,
    type GoalRetrieveParams as GoalRetrieveParams,
    type GoalListParams as GoalListParams,
    type GoalArchiveParams as GoalArchiveParams,
    type GoalCloneParams as GoalCloneParams,
    type GoalUpsertParams as GoalUpsertParams,
    type GoalValidateParams as GoalValidateParams,
  };

  export {
    Assets as Assets,
    type Asset as Asset,
    type AssetDeleteResponse as AssetDeleteResponse,
    type AssetUploadsResponse as AssetUploadsResponse,
    type AssetsEntriesCursor as AssetsEntriesCursor,
    type AssetCreateParams as AssetCreateParams,
    type AssetListParams as AssetListParams,
    type AssetUploadsParams as AssetUploadsParams,
  };

  export {
    Tags as Tags,
    type Tag as Tag,
    type TagListResponse as TagListResponse,
    type TagUpsertResponse as TagUpsertResponse,
    type TagUpsertParams as TagUpsertParams,
  };

  export {
    Schemas as Schemas,
    type ItemSchema as ItemSchema,
    type ItemSchemaProperty as ItemSchemaProperty,
    type ItemSchemaRequest as ItemSchemaRequest,
    type SchemaRetrieveResponse as SchemaRetrieveResponse,
    type SchemaListResponse as SchemaListResponse,
    type SchemaUpsertResponse as SchemaUpsertResponse,
    type SchemaValidateResponse as SchemaValidateResponse,
    type SchemaRetrieveParams as SchemaRetrieveParams,
    type SchemaListParams as SchemaListParams,
    type SchemaUpsertParams as SchemaUpsertParams,
    type SchemaValidateParams as SchemaValidateParams,
  };

  export {
    PreferenceCenter as PreferenceCenter,
    type PreferenceCenterRetrieveResponse as PreferenceCenterRetrieveResponse,
    type PreferenceCenterResetResponse as PreferenceCenterResetResponse,
    type PreferenceCenterUpsertResponse as PreferenceCenterUpsertResponse,
    type PreferenceCenterRetrieveParams as PreferenceCenterRetrieveParams,
    type PreferenceCenterResetParams as PreferenceCenterResetParams,
    type PreferenceCenterUpsertParams as PreferenceCenterUpsertParams,
  };

  export { Billing as Billing, type BillingSummary as BillingSummary };

  export {
    PreferenceCategories as PreferenceCategories,
    type PreferenceCategory as PreferenceCategory,
    type PreferenceCategoryListResponse as PreferenceCategoryListResponse,
    type PreferenceCategoryUpsertResponse as PreferenceCategoryUpsertResponse,
  };

  export {
    ReusableRequests as ReusableRequests,
    type ReusableRequest as ReusableRequest,
    type ReusableRequestRequest as ReusableRequestRequest,
    type ReusableRequestSettings as ReusableRequestSettings,
    type ReusableRequestArchiveResponse as ReusableRequestArchiveResponse,
    type ReusableRequestDiscardResponse as ReusableRequestDiscardResponse,
    type ReusableRequestUnarchiveResponse as ReusableRequestUnarchiveResponse,
    type ReusableRequestUpsertResponse as ReusableRequestUpsertResponse,
    type ReusableRequestValidateResponse as ReusableRequestValidateResponse,
    type ReusableRequestsEntriesCursor as ReusableRequestsEntriesCursor,
    type ReusableRequestRetrieveParams as ReusableRequestRetrieveParams,
    type ReusableRequestListParams as ReusableRequestListParams,
    type ReusableRequestArchiveParams as ReusableRequestArchiveParams,
    type ReusableRequestDiscardParams as ReusableRequestDiscardParams,
    type ReusableRequestUnarchiveParams as ReusableRequestUnarchiveParams,
    type ReusableRequestUpsertParams as ReusableRequestUpsertParams,
    type ReusableRequestValidateParams as ReusableRequestValidateParams,
  };

  export {
    AuditLogs as AuditLogs,
    type AuditLogListResponse as AuditLogListResponse,
    type AuditLogListResponsesEntriesCursor as AuditLogListResponsesEntriesCursor,
    type AuditLogListParams as AuditLogListParams,
  };

  export {
    Webhooks as Webhooks,
    type Webhook as Webhook,
    type WebhookRequest as WebhookRequest,
    type WebhookCreateResponse as WebhookCreateResponse,
    type WebhookUpdateResponse as WebhookUpdateResponse,
    type WebhookDeleteResponse as WebhookDeleteResponse,
    type WebhooksEntriesCursor as WebhooksEntriesCursor,
    type WebhookCreateParams as WebhookCreateParams,
    type WebhookRetrieveParams as WebhookRetrieveParams,
    type WebhookUpdateParams as WebhookUpdateParams,
    type WebhookListParams as WebhookListParams,
    type WebhookDeleteParams as WebhookDeleteParams,
  };

  export {
    WarehouseSyncs as WarehouseSyncs,
    type WarehouseSync as WarehouseSync,
    type WarehouseSyncChangeTracking as WarehouseSyncChangeTracking,
    type WarehouseSyncMapping as WarehouseSyncMapping,
    type WarehouseSyncRequest as WarehouseSyncRequest,
    type WarehouseSyncSource as WarehouseSyncSource,
    type WarehouseSyncTarget as WarehouseSyncTarget,
    type WarehouseSyncDeleteResponse as WarehouseSyncDeleteResponse,
    type WarehouseSyncListRunsResponse as WarehouseSyncListRunsResponse,
    type WarehouseSyncRetryDeliveryResponse as WarehouseSyncRetryDeliveryResponse,
    type WarehouseSyncRunResponse as WarehouseSyncRunResponse,
    type WarehouseSyncUpdateSettingsResponse as WarehouseSyncUpdateSettingsResponse,
    type WarehouseSyncUpsertResponse as WarehouseSyncUpsertResponse,
    type WarehouseSyncValidateResponse as WarehouseSyncValidateResponse,
    type WarehouseSyncsEntriesCursor as WarehouseSyncsEntriesCursor,
    type WarehouseSyncRetrieveParams as WarehouseSyncRetrieveParams,
    type WarehouseSyncListParams as WarehouseSyncListParams,
    type WarehouseSyncDeleteParams as WarehouseSyncDeleteParams,
    type WarehouseSyncListRunsParams as WarehouseSyncListRunsParams,
    type WarehouseSyncRetryDeliveryParams as WarehouseSyncRetryDeliveryParams,
    type WarehouseSyncRunParams as WarehouseSyncRunParams,
    type WarehouseSyncUpdateSettingsParams as WarehouseSyncUpdateSettingsParams,
    type WarehouseSyncUpsertParams as WarehouseSyncUpsertParams,
    type WarehouseSyncValidateParams as WarehouseSyncValidateParams,
  };

  export {
    HeadlessAccounts as HeadlessAccounts,
    type HeadlessAccountCreateResponse as HeadlessAccountCreateResponse,
    type HeadlessAccountChallengeResponse as HeadlessAccountChallengeResponse,
    type HeadlessAccountClaimResponse as HeadlessAccountClaimResponse,
    type HeadlessAccountRetrieveStatusResponse as HeadlessAccountRetrieveStatusResponse,
    type HeadlessAccountCreateParams as HeadlessAccountCreateParams,
    type HeadlessAccountClaimParams as HeadlessAccountClaimParams,
  };

  export {
    Warehouses as Warehouses,
    type Warehouse as Warehouse,
    type WarehouseUpdateResponse as WarehouseUpdateResponse,
    type WarehouseDeleteResponse as WarehouseDeleteResponse,
    type WarehouseTestResponse as WarehouseTestResponse,
    type WarehousesEntriesCursor as WarehousesEntriesCursor,
    type WarehouseRetrieveParams as WarehouseRetrieveParams,
    type WarehouseUpdateParams as WarehouseUpdateParams,
    type WarehouseListParams as WarehouseListParams,
    type WarehouseDeleteParams as WarehouseDeleteParams,
    type WarehouseTestParams as WarehouseTestParams,
  };

  export {
    Feedback as Feedback,
    type FeedbackCreateResponse as FeedbackCreateResponse,
    type FeedbackCreateParams as FeedbackCreateParams,
  };

  export {
    ChannelProviders as ChannelProviders,
    type ChannelProvider as ChannelProvider,
    type ChannelProviderListResponse as ChannelProviderListResponse,
  };

  export {
    GuideGroups as GuideGroups,
    type GuideGroup as GuideGroup,
    type GuideGroupDisplayInterval as GuideGroupDisplayInterval,
    type GuideGroupDisplaySequence as GuideGroupDisplaySequence,
    type GuideGroupUpdateResponse as GuideGroupUpdateResponse,
    type GuideGroupListResponse as GuideGroupListResponse,
    type GuideGroupRetrieveParams as GuideGroupRetrieveParams,
    type GuideGroupUpdateParams as GuideGroupUpdateParams,
    type GuideGroupListParams as GuideGroupListParams,
  };

  export {
    Domains as Domains,
    type Domain as Domain,
    type DomainUpdateResponse as DomainUpdateResponse,
    type DomainVerifyResponse as DomainVerifyResponse,
    type DomainsEntriesCursor as DomainsEntriesCursor,
    type DomainUpdateParams as DomainUpdateParams,
    type DomainListParams as DomainListParams,
  };

  export {
    SigningKeys as SigningKeys,
    type SigningKey as SigningKey,
    type SigningKeysEntriesCursor as SigningKeysEntriesCursor,
    type SigningKeyCreateParams as SigningKeyCreateParams,
    type SigningKeyListParams as SigningKeyListParams,
  };

  export {
    Analytics as Analytics,
    type MessageAnalyticsBreakdown as MessageAnalyticsBreakdown,
    type AnalyticsMessagesResponse as AnalyticsMessagesResponse,
    type AnalyticsMessagesParams as AnalyticsMessagesParams,
  };

  export {
    APILogs as APILogs,
    type APILog as APILog,
    type APILogsEntriesCursor as APILogsEntriesCursor,
    type APILogRetrieveParams as APILogRetrieveParams,
    type APILogListParams as APILogListParams,
  };

  export type MessageTypeBooleanField = API.MessageTypeBooleanField;
  export type MessageTypeButtonField = API.MessageTypeButtonField;
  export type MessageTypeColorField = API.MessageTypeColorField;
  export type MessageTypeImageField = API.MessageTypeImageField;
  export type MessageTypeJsonField = API.MessageTypeJsonField;
  export type MessageTypeListField = API.MessageTypeListField;
  export type MessageTypeMarkdownField = API.MessageTypeMarkdownField;
  export type MessageTypeMultiSelectField = API.MessageTypeMultiSelectField;
  export type MessageTypeNumberField = API.MessageTypeNumberField;
  export type MessageTypeSelectField = API.MessageTypeSelectField;
  export type MessageTypeTextField = API.MessageTypeTextField;
  export type MessageTypeTextareaField = API.MessageTypeTextareaField;
  export type MessageTypeURLField = API.MessageTypeURLField;
  export type PageInfo = API.PageInfo;
  export type RecipientReference = API.RecipientReference;
}
