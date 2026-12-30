# Shared

Types:

- <code><a href="./src/resources/shared.ts">MessageTypeBooleanField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeButtonField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeColorField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeImageField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeJsonField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeListField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeMarkdownField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeMultiSelectField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeNumberField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeSelectField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeTextField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeTextareaField</a></code>
- <code><a href="./src/resources/shared.ts">MessageTypeURLField</a></code>
- <code><a href="./src/resources/shared.ts">PageInfo</a></code>
- <code><a href="./src/resources/shared.ts">RecipientReference</a></code>

# Templates

Types:

- <code><a href="./src/resources/templates.ts">ChatTemplate</a></code>
- <code><a href="./src/resources/templates.ts">EmailTemplate</a></code>
- <code><a href="./src/resources/templates.ts">InAppFeedTemplate</a></code>
- <code><a href="./src/resources/templates.ts">PushTemplate</a></code>
- <code><a href="./src/resources/templates.ts">RequestTemplate</a></code>
- <code><a href="./src/resources/templates.ts">SMSTemplate</a></code>
- <code><a href="./src/resources/templates.ts">WebhookTemplate</a></code>
- <code><a href="./src/resources/templates.ts">TemplatePreviewResponse</a></code>

Methods:

- <code title="post /v1/templates/preview">client.templates.<a href="./src/resources/templates.ts">preview</a>({ ...params }) -> TemplatePreviewResponse</code>

# EmailLayouts

Types:

- <code><a href="./src/resources/email-layouts.ts">BrandingOverrides</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayout</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutRequest</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutDeleteResponse</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutDefaultResponse</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutDiscardResponse</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutPreviewResponse</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutUnarchiveResponse</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutUpsertResponse</a></code>
- <code><a href="./src/resources/email-layouts.ts">EmailLayoutValidateResponse</a></code>

Methods:

- <code title="get /v1/email_layouts/{email_layout_key}">client.emailLayouts.<a href="./src/resources/email-layouts.ts">retrieve</a>(emailLayoutKey, { ...params }) -> EmailLayout</code>
- <code title="get /v1/email_layouts">client.emailLayouts.<a href="./src/resources/email-layouts.ts">list</a>({ ...params }) -> EmailLayoutsEntriesCursor</code>
- <code title="delete /v1/email_layouts/{email_layout_key}">client.emailLayouts.<a href="./src/resources/email-layouts.ts">delete</a>(emailLayoutKey, { ...params }) -> EmailLayoutDeleteResponse</code>
- <code title="put /v1/email_layouts/{email_layout_key}/default">client.emailLayouts.<a href="./src/resources/email-layouts.ts">default</a>(emailLayoutKey, { ...params }) -> EmailLayoutDefaultResponse</code>
- <code title="put /v1/email_layouts/{email_layout_key}/discard">client.emailLayouts.<a href="./src/resources/email-layouts.ts">discard</a>(emailLayoutKey, { ...params }) -> EmailLayoutDiscardResponse</code>
- <code title="post /v1/email_layouts/preview">client.emailLayouts.<a href="./src/resources/email-layouts.ts">preview</a>({ ...params }) -> EmailLayoutPreviewResponse</code>
- <code title="put /v1/email_layouts/{email_layout_key}/unarchive">client.emailLayouts.<a href="./src/resources/email-layouts.ts">unarchive</a>(emailLayoutKey, { ...params }) -> EmailLayoutUnarchiveResponse</code>
- <code title="put /v1/email_layouts/{email_layout_key}">client.emailLayouts.<a href="./src/resources/email-layouts.ts">upsert</a>(emailLayoutKey, { ...params }) -> EmailLayoutUpsertResponse</code>
- <code title="put /v1/email_layouts/{email_layout_key}/validate">client.emailLayouts.<a href="./src/resources/email-layouts.ts">validate</a>(emailLayoutKey, { ...params }) -> EmailLayoutValidateResponse</code>

# Commits

Types:

- <code><a href="./src/resources/commits.ts">Commit</a></code>
- <code><a href="./src/resources/commits.ts">PromoteGroup</a></code>
- <code><a href="./src/resources/commits.ts">CommitCommitAllResponse</a></code>
- <code><a href="./src/resources/commits.ts">CommitPromoteAllResponse</a></code>
- <code><a href="./src/resources/commits.ts">CommitPromoteOneResponse</a></code>
- <code><a href="./src/resources/commits.ts">CommitRevertResponse</a></code>

Methods:

- <code title="get /v1/commits/{id}">client.commits.<a href="./src/resources/commits.ts">retrieve</a>(id) -> Commit</code>
- <code title="get /v1/commits">client.commits.<a href="./src/resources/commits.ts">list</a>({ ...params }) -> CommitsEntriesCursor</code>
- <code title="put /v1/commits">client.commits.<a href="./src/resources/commits.ts">commitAll</a>({ ...params }) -> CommitCommitAllResponse</code>
- <code title="put /v1/commits/promote">client.commits.<a href="./src/resources/commits.ts">promoteAll</a>({ ...params }) -> CommitPromoteAllResponse</code>
- <code title="put /v1/commits/{id}/promote">client.commits.<a href="./src/resources/commits.ts">promoteOne</a>(id) -> CommitPromoteOneResponse</code>
- <code title="put /v1/commits/{id}/revert">client.commits.<a href="./src/resources/commits.ts">revert</a>(id, { ...params }) -> CommitRevertResponse</code>

# Partials

Types:

- <code><a href="./src/resources/partials.ts">PartialRequest</a></code>
- <code><a href="./src/resources/partials.ts">PartialResource</a></code>
- <code><a href="./src/resources/partials.ts">PartialDeleteResponse</a></code>
- <code><a href="./src/resources/partials.ts">PartialDiscardResponse</a></code>
- <code><a href="./src/resources/partials.ts">PartialPreviewResponse</a></code>
- <code><a href="./src/resources/partials.ts">PartialUnarchiveResponse</a></code>
- <code><a href="./src/resources/partials.ts">PartialUpsertResponse</a></code>
- <code><a href="./src/resources/partials.ts">PartialValidateResponse</a></code>

Methods:

- <code title="get /v1/partials/{partial_key}">client.partials.<a href="./src/resources/partials.ts">retrieve</a>(partialKey, { ...params }) -> PartialResource</code>
- <code title="get /v1/partials">client.partials.<a href="./src/resources/partials.ts">list</a>({ ...params }) -> PartialResourcesEntriesCursor</code>
- <code title="delete /v1/partials/{partial_key}">client.partials.<a href="./src/resources/partials.ts">delete</a>(partialKey, { ...params }) -> PartialDeleteResponse</code>
- <code title="put /v1/partials/{partial_key}/discard">client.partials.<a href="./src/resources/partials.ts">discard</a>(partialKey, { ...params }) -> PartialDiscardResponse</code>
- <code title="post /v1/partials/preview">client.partials.<a href="./src/resources/partials.ts">preview</a>({ ...params }) -> PartialPreviewResponse</code>
- <code title="put /v1/partials/{partial_key}/unarchive">client.partials.<a href="./src/resources/partials.ts">unarchive</a>(partialKey, { ...params }) -> PartialUnarchiveResponse</code>
- <code title="put /v1/partials/{partial_key}">client.partials.<a href="./src/resources/partials.ts">upsert</a>(partialKey, { ...params }) -> PartialUpsertResponse</code>
- <code title="put /v1/partials/{partial_key}/validate">client.partials.<a href="./src/resources/partials.ts">validate</a>(partialKey, { ...params }) -> PartialValidateResponse</code>

# Translations

Types:

- <code><a href="./src/resources/translations.ts">Translation</a></code>
- <code><a href="./src/resources/translations.ts">TranslationRequest</a></code>
- <code><a href="./src/resources/translations.ts">TranslationRetrieveResponse</a></code>
- <code><a href="./src/resources/translations.ts">TranslationDeleteResponse</a></code>
- <code><a href="./src/resources/translations.ts">TranslationDiscardResponse</a></code>
- <code><a href="./src/resources/translations.ts">TranslationUnarchiveResponse</a></code>
- <code><a href="./src/resources/translations.ts">TranslationUpsertResponse</a></code>
- <code><a href="./src/resources/translations.ts">TranslationValidateResponse</a></code>

Methods:

- <code title="get /v1/translations/{locale_code}">client.translations.<a href="./src/resources/translations.ts">retrieve</a>(localeCode, { ...params }) -> TranslationRetrieveResponse</code>
- <code title="get /v1/translations">client.translations.<a href="./src/resources/translations.ts">list</a>({ ...params }) -> TranslationsEntriesCursor</code>
- <code title="delete /v1/translations/{locale_code}">client.translations.<a href="./src/resources/translations.ts">delete</a>(localeCode, { ...params }) -> TranslationDeleteResponse</code>
- <code title="put /v1/translations/{locale_code}/discard">client.translations.<a href="./src/resources/translations.ts">discard</a>(localeCode, { ...params }) -> TranslationDiscardResponse</code>
- <code title="put /v1/translations/{locale_code}/unarchive">client.translations.<a href="./src/resources/translations.ts">unarchive</a>(localeCode, { ...params }) -> TranslationUnarchiveResponse</code>
- <code title="put /v1/translations/{locale_code}">client.translations.<a href="./src/resources/translations.ts">upsert</a>(localeCode, { ...params }) -> TranslationUpsertResponse</code>
- <code title="put /v1/translations/{locale_code}/validate">client.translations.<a href="./src/resources/translations.ts">validate</a>(localeCode, { ...params }) -> TranslationValidateResponse</code>

# Workflows

Types:

- <code><a href="./src/resources/workflows/workflows.ts">AnalyticsEngagement</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">Condition</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">ConditionGroup</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">ConditionGroupAllMatch</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">Duration</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">ExitCriteriaItems</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">InlineIdentifyUserRequest</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">SendWindow</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">Workflow</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowAIAgentStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowBatchStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowBranchStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowChatStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowDelayStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowEmailStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowFetchStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowInAppFeedStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowInAppGuideStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowPushStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowRandomCohortStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowRandomCohortStepBranch</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowRequest</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowRunCounts</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowSMSStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowThrottleStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowTriggerEvents</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowTriggerWorkflowStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowUpdateDataStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowUpdateObjectStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowUpdateTenantStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowUpdateUserStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowWebhookStep</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowRetrieveResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowDeleteResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowActivateResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowAnalyticsResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowDiscardResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowRunResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowUnarchiveResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowUpsertResponse</a></code>
- <code><a href="./src/resources/workflows/workflows.ts">WorkflowValidateResponse</a></code>

Methods:

- <code title="get /v1/workflows/{workflow_key}">client.workflows.<a href="./src/resources/workflows/workflows.ts">retrieve</a>(workflowKey, { ...params }) -> WorkflowRetrieveResponse</code>
- <code title="get /v1/workflows">client.workflows.<a href="./src/resources/workflows/workflows.ts">list</a>({ ...params }) -> WorkflowsEntriesCursor</code>
- <code title="delete /v1/workflows/{workflow_key}">client.workflows.<a href="./src/resources/workflows/workflows.ts">delete</a>(workflowKey, { ...params }) -> WorkflowDeleteResponse</code>
- <code title="put /v1/workflows/{workflow_key}/activate">client.workflows.<a href="./src/resources/workflows/workflows.ts">activate</a>(workflowKey, { ...params }) -> WorkflowActivateResponse</code>
- <code title="get /v1/workflows/{workflow_key}/analytics">client.workflows.<a href="./src/resources/workflows/workflows.ts">analytics</a>(workflowKey, { ...params }) -> WorkflowAnalyticsResponse</code>
- <code title="put /v1/workflows/{workflow_key}/discard">client.workflows.<a href="./src/resources/workflows/workflows.ts">discard</a>(workflowKey, { ...params }) -> WorkflowDiscardResponse</code>
- <code title="put /v1/workflows/{workflow_key}/run">client.workflows.<a href="./src/resources/workflows/workflows.ts">run</a>(workflowKey, { ...params }) -> WorkflowRunResponse</code>
- <code title="put /v1/workflows/{workflow_key}/unarchive">client.workflows.<a href="./src/resources/workflows/workflows.ts">unarchive</a>(workflowKey, { ...params }) -> WorkflowUnarchiveResponse</code>
- <code title="put /v1/workflows/{workflow_key}">client.workflows.<a href="./src/resources/workflows/workflows.ts">upsert</a>(workflowKey, { ...params }) -> WorkflowUpsertResponse</code>
- <code title="put /v1/workflows/{workflow_key}/validate">client.workflows.<a href="./src/resources/workflows/workflows.ts">validate</a>(workflowKey, { ...params }) -> WorkflowValidateResponse</code>

## Steps

Types:

- <code><a href="./src/resources/workflows/steps.ts">StepPreviewTemplateResponse</a></code>

Methods:

- <code title="post /v1/workflows/{workflow_key}/steps/{step_ref}/preview_template">client.workflows.steps.<a href="./src/resources/workflows/steps.ts">previewTemplate</a>(stepRef, { ...params }) -> StepPreviewTemplateResponse</code>

# MessageTypes

Types:

- <code><a href="./src/resources/message-types.ts">MessageType</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeRequest</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeVariant</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeDeleteResponse</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeDiscardResponse</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeUnarchiveResponse</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeUpsertResponse</a></code>
- <code><a href="./src/resources/message-types.ts">MessageTypeValidateResponse</a></code>

Methods:

- <code title="get /v1/message_types/{message_type_key}">client.messageTypes.<a href="./src/resources/message-types.ts">retrieve</a>(messageTypeKey, { ...params }) -> MessageType</code>
- <code title="get /v1/message_types">client.messageTypes.<a href="./src/resources/message-types.ts">list</a>({ ...params }) -> MessageTypesEntriesCursor</code>
- <code title="delete /v1/message_types/{message_type_key}">client.messageTypes.<a href="./src/resources/message-types.ts">delete</a>(messageTypeKey, { ...params }) -> MessageTypeDeleteResponse</code>
- <code title="put /v1/message_types/{message_type_key}/discard">client.messageTypes.<a href="./src/resources/message-types.ts">discard</a>(messageTypeKey, { ...params }) -> MessageTypeDiscardResponse</code>
- <code title="put /v1/message_types/{message_type_key}/unarchive">client.messageTypes.<a href="./src/resources/message-types.ts">unarchive</a>(messageTypeKey, { ...params }) -> MessageTypeUnarchiveResponse</code>
- <code title="put /v1/message_types/{message_type_key}">client.messageTypes.<a href="./src/resources/message-types.ts">upsert</a>(messageTypeKey, { ...params }) -> MessageTypeUpsertResponse</code>
- <code title="put /v1/message_types/{message_type_key}/validate">client.messageTypes.<a href="./src/resources/message-types.ts">validate</a>(messageTypeKey, { ...params }) -> MessageTypeValidateResponse</code>

# Auth

Types:

- <code><a href="./src/resources/auth.ts">AuthVerifyResponse</a></code>

Methods:

- <code title="get /v1/whoami">client.auth.<a href="./src/resources/auth.ts">verify</a>() -> AuthVerifyResponse</code>

# APIKeys

Types:

- <code><a href="./src/resources/api-keys.ts">APIKey</a></code>
- <code><a href="./src/resources/api-keys.ts">APIKeyExchangeResponse</a></code>

Methods:

- <code title="post /v1/api_keys">client.apiKeys.<a href="./src/resources/api-keys.ts">create</a>({ ...params }) -> APIKey</code>
- <code title="get /v1/api_keys">client.apiKeys.<a href="./src/resources/api-keys.ts">list</a>({ ...params }) -> APIKeysEntriesCursor</code>
- <code title="delete /v1/api_keys/{id}">client.apiKeys.<a href="./src/resources/api-keys.ts">delete</a>(id, { ...params }) -> void</code>
- <code title="post /v1/api_keys/exchange">client.apiKeys.<a href="./src/resources/api-keys.ts">exchange</a>({ ...params }) -> APIKeyExchangeResponse</code>

# ChannelGroups

Types:

- <code><a href="./src/resources/channel-groups.ts">ChannelGroup</a></code>
- <code><a href="./src/resources/channel-groups.ts">ChannelGroupRule</a></code>
- <code><a href="./src/resources/channel-groups.ts">ChannelGroupUpsertResponse</a></code>

Methods:

- <code title="get /v1/channel_groups/{channel_group_key}">client.channelGroups.<a href="./src/resources/channel-groups.ts">retrieve</a>(channelGroupKey) -> ChannelGroup</code>
- <code title="get /v1/channel_groups">client.channelGroups.<a href="./src/resources/channel-groups.ts">list</a>({ ...params }) -> ChannelGroupsEntriesCursor</code>
- <code title="delete /v1/channel_groups/{channel_group_key}">client.channelGroups.<a href="./src/resources/channel-groups.ts">delete</a>(channelGroupKey) -> void</code>
- <code title="put /v1/channel_groups/{channel_group_key}">client.channelGroups.<a href="./src/resources/channel-groups.ts">upsert</a>(channelGroupKey, { ...params }) -> ChannelGroupUpsertResponse</code>

# Channels

Types:

- <code><a href="./src/resources/channels.ts">Channel</a></code>
- <code><a href="./src/resources/channels.ts">ChannelEnvironmentSettings</a></code>
- <code><a href="./src/resources/channels.ts">ChannelRequest</a></code>
- <code><a href="./src/resources/channels.ts">ChatChannelSettings</a></code>
- <code><a href="./src/resources/channels.ts">EmailChannelSettings</a></code>
- <code><a href="./src/resources/channels.ts">InAppFeedChannelSettings</a></code>
- <code><a href="./src/resources/channels.ts">PushChannelSettings</a></code>
- <code><a href="./src/resources/channels.ts">SMSChannelSettings</a></code>
- <code><a href="./src/resources/channels.ts">ChannelUpdateResponse</a></code>
- <code><a href="./src/resources/channels.ts">ChannelAnalyticsResponse</a></code>
- <code><a href="./src/resources/channels.ts">ChannelValidateResponse</a></code>

Methods:

- <code title="get /v1/channels/{channel_key}">client.channels.<a href="./src/resources/channels.ts">retrieve</a>(channelKey) -> Channel</code>
- <code title="put /v1/channels/{channel_key}">client.channels.<a href="./src/resources/channels.ts">update</a>(channelKey, { ...params }) -> ChannelUpdateResponse</code>
- <code title="get /v1/channels">client.channels.<a href="./src/resources/channels.ts">list</a>({ ...params }) -> ChannelsEntriesCursor</code>
- <code title="delete /v1/channels/{channel_key}">client.channels.<a href="./src/resources/channels.ts">delete</a>(channelKey) -> void</code>
- <code title="get /v1/channels/{channel_key}/analytics">client.channels.<a href="./src/resources/channels.ts">analytics</a>(channelKey, { ...params }) -> ChannelAnalyticsResponse</code>
- <code title="put /v1/channels/{channel_key}/validate">client.channels.<a href="./src/resources/channels.ts">validate</a>(channelKey, { ...params }) -> ChannelValidateResponse</code>

# Members

Types:

- <code><a href="./src/resources/members.ts">Member</a></code>
- <code><a href="./src/resources/members.ts">MemberUser</a></code>

Methods:

- <code title="get /v1/members/{id}">client.members.<a href="./src/resources/members.ts">retrieve</a>(id) -> Member</code>
- <code title="get /v1/members">client.members.<a href="./src/resources/members.ts">list</a>({ ...params }) -> MembersEntriesCursor</code>
- <code title="delete /v1/members/{id}">client.members.<a href="./src/resources/members.ts">delete</a>(id) -> void</code>

# DataSources

Types:

- <code><a href="./src/resources/data-sources.ts">Source</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceEnvironmentSettings</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceEvent</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceEventActionMapping</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceEventsResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceLog</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceLogAction</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceLogsResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">SourcePreprocessScript</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceProviderResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceProvidersResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceRehearseRequest</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceRehearseResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceRequest</a></code>
- <code><a href="./src/resources/data-sources.ts">SourceStatusResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">SourcesResponse</a></code>
- <code><a href="./src/resources/data-sources.ts">DataSourceUpsertResponse</a></code>

Methods:

- <code title="get /v1/sources/{key}">client.dataSources.<a href="./src/resources/data-sources.ts">retrieve</a>(key, { ...params }) -> Source</code>
- <code title="delete /v1/sources/{key}">client.dataSources.<a href="./src/resources/data-sources.ts">delete</a>(key, { ...params }) -> void</code>
- <code title="get /v1/sources/{key}/events">client.dataSources.<a href="./src/resources/data-sources.ts">listEvents</a>(key, { ...params }) -> SourceEventsResponse</code>
- <code title="get /v1/sources/{key}/logs">client.dataSources.<a href="./src/resources/data-sources.ts">listLogs</a>(key, { ...params }) -> SourceLogsEntriesCursor</code>
- <code title="get /v1/source_providers">client.dataSources.<a href="./src/resources/data-sources.ts">listProviders</a>() -> SourceProvidersResponse</code>
- <code title="get /v1/sources">client.dataSources.<a href="./src/resources/data-sources.ts">listSources</a>({ ...params }) -> SourcesResponse</code>
- <code title="post /v1/sources/{key}/rehearse">client.dataSources.<a href="./src/resources/data-sources.ts">rehearse</a>(key, { ...params }) -> SourceRehearseResponse</code>
- <code title="get /v1/source_providers/{key}">client.dataSources.<a href="./src/resources/data-sources.ts">retrieveProvider</a>(key, { ...params }) -> SourceProviderResponse</code>
- <code title="get /v1/sources/{key}/status">client.dataSources.<a href="./src/resources/data-sources.ts">retrieveStatus</a>(key, { ...params }) -> SourceStatusResponse</code>
- <code title="put /v1/sources/{key}">client.dataSources.<a href="./src/resources/data-sources.ts">upsert</a>(key, { ...params }) -> DataSourceUpsertResponse</code>

# Environments

Types:

- <code><a href="./src/resources/environments/environments.ts">Environment</a></code>

Methods:

- <code title="post /v1/environments">client.environments.<a href="./src/resources/environments/environments.ts">create</a>({ ...params }) -> Environment</code>
- <code title="get /v1/environments/{environment_slug}">client.environments.<a href="./src/resources/environments/environments.ts">retrieve</a>(environmentSlug) -> Environment</code>
- <code title="put /v1/environments/{environment_slug}">client.environments.<a href="./src/resources/environments/environments.ts">update</a>(environmentSlug, { ...params }) -> Environment</code>
- <code title="get /v1/environments">client.environments.<a href="./src/resources/environments/environments.ts">list</a>({ ...params }) -> EnvironmentsEntriesCursor</code>
- <code title="delete /v1/environments/{environment_slug}">client.environments.<a href="./src/resources/environments/environments.ts">delete</a>(environmentSlug) -> void</code>

## Defaults

Types:

- <code><a href="./src/resources/environments/defaults.ts">EnvironmentDefaults</a></code>
- <code><a href="./src/resources/environments/defaults.ts">EnvironmentDefaultsPreferenceSet</a></code>

Methods:

- <code title="put /v1/environments/{environment_slug}/defaults">client.environments.defaults.<a href="./src/resources/environments/defaults.ts">update</a>(environmentSlug, { ...params }) -> EnvironmentDefaults</code>
- <code title="get /v1/environments/{environment_slug}/defaults">client.environments.defaults.<a href="./src/resources/environments/defaults.ts">list</a>(environmentSlug) -> EnvironmentDefaults</code>

# Variables

Types:

- <code><a href="./src/resources/variables.ts">Variable</a></code>

Methods:

- <code title="get /v1/variables/{key}">client.variables.<a href="./src/resources/variables.ts">retrieve</a>(key) -> Variable</code>
- <code title="get /v1/variables">client.variables.<a href="./src/resources/variables.ts">list</a>({ ...params }) -> VariablesEntriesCursor</code>
- <code title="delete /v1/variables/{key}">client.variables.<a href="./src/resources/variables.ts">delete</a>(key, { ...params }) -> void</code>
- <code title="put /v1/variables/{key}">client.variables.<a href="./src/resources/variables.ts">upsert</a>(key, { ...params }) -> Variable</code>

# Guides

Types:

- <code><a href="./src/resources/guides.ts">Guide</a></code>
- <code><a href="./src/resources/guides.ts">GuideActivationURLPattern</a></code>
- <code><a href="./src/resources/guides.ts">GuideActivationURLRule</a></code>
- <code><a href="./src/resources/guides.ts">GuideRequest</a></code>
- <code><a href="./src/resources/guides.ts">GuideStep</a></code>
- <code><a href="./src/resources/guides.ts">GuideActivateResponse</a></code>
- <code><a href="./src/resources/guides.ts">GuideAnalyticsResponse</a></code>
- <code><a href="./src/resources/guides.ts">GuideArchiveResponse</a></code>
- <code><a href="./src/resources/guides.ts">GuideDiscardResponse</a></code>
- <code><a href="./src/resources/guides.ts">GuideUnarchiveResponse</a></code>
- <code><a href="./src/resources/guides.ts">GuideUpsertResponse</a></code>
- <code><a href="./src/resources/guides.ts">GuideValidateResponse</a></code>

Methods:

- <code title="get /v1/guides/{guide_key}">client.guides.<a href="./src/resources/guides.ts">retrieve</a>(guideKey, { ...params }) -> Guide</code>
- <code title="get /v1/guides">client.guides.<a href="./src/resources/guides.ts">list</a>({ ...params }) -> GuidesEntriesCursor</code>
- <code title="put /v1/guides/{guide_key}/activate">client.guides.<a href="./src/resources/guides.ts">activate</a>(guideKey, { ...params }) -> GuideActivateResponse</code>
- <code title="get /v1/guides/{guide_key}/analytics">client.guides.<a href="./src/resources/guides.ts">analytics</a>(guideKey, { ...params }) -> GuideAnalyticsResponse</code>
- <code title="delete /v1/guides/{guide_key}">client.guides.<a href="./src/resources/guides.ts">archive</a>(guideKey, { ...params }) -> GuideArchiveResponse</code>
- <code title="put /v1/guides/{guide_key}/discard">client.guides.<a href="./src/resources/guides.ts">discard</a>(guideKey, { ...params }) -> GuideDiscardResponse</code>
- <code title="put /v1/guides/{guide_key}/unarchive">client.guides.<a href="./src/resources/guides.ts">unarchive</a>(guideKey, { ...params }) -> GuideUnarchiveResponse</code>
- <code title="put /v1/guides/{guide_key}">client.guides.<a href="./src/resources/guides.ts">upsert</a>(guideKey, { ...params }) -> GuideUpsertResponse</code>
- <code title="put /v1/guides/{guide_key}/validate">client.guides.<a href="./src/resources/guides.ts">validate</a>(guideKey, { ...params }) -> GuideValidateResponse</code>

# Branches

Types:

- <code><a href="./src/resources/branches.ts">Branch</a></code>

Methods:

- <code title="post /v1/branches/{branch_slug}">client.branches.<a href="./src/resources/branches.ts">create</a>(branchSlug, { ...params }) -> Branch</code>
- <code title="get /v1/branches/{branch_slug}">client.branches.<a href="./src/resources/branches.ts">retrieve</a>(branchSlug, { ...params }) -> Branch</code>
- <code title="get /v1/branches">client.branches.<a href="./src/resources/branches.ts">list</a>({ ...params }) -> BranchesEntriesCursor</code>
- <code title="delete /v1/branches/{branch_slug}">client.branches.<a href="./src/resources/branches.ts">delete</a>(branchSlug, { ...params }) -> void</code>
- <code title="put /v1/branches/{branch_slug}/rebase">client.branches.<a href="./src/resources/branches.ts">rebase</a>(branchSlug, { ...params }) -> Branch</code>

# Broadcasts

Types:

- <code><a href="./src/resources/broadcasts.ts">AnalyticsMessageCounts</a></code>
- <code><a href="./src/resources/broadcasts.ts">AnalyticsMessageEngagement</a></code>
- <code><a href="./src/resources/broadcasts.ts">Broadcast</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastRequest</a></code>
- <code><a href="./src/resources/broadcasts.ts">WorkflowWaitForEventStep</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastDeleteResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastAnalyticsResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastCancelResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastRunResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastSendResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastUnarchiveResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastUpsertResponse</a></code>
- <code><a href="./src/resources/broadcasts.ts">BroadcastValidateResponse</a></code>

Methods:

- <code title="get /v1/broadcasts/{broadcast_key}">client.broadcasts.<a href="./src/resources/broadcasts.ts">retrieve</a>(broadcastKey, { ...params }) -> Broadcast</code>
- <code title="get /v1/broadcasts">client.broadcasts.<a href="./src/resources/broadcasts.ts">list</a>({ ...params }) -> BroadcastsEntriesCursor</code>
- <code title="delete /v1/broadcasts/{broadcast_key}">client.broadcasts.<a href="./src/resources/broadcasts.ts">delete</a>(broadcastKey, { ...params }) -> BroadcastDeleteResponse</code>
- <code title="get /v1/broadcasts/{broadcast_key}/analytics">client.broadcasts.<a href="./src/resources/broadcasts.ts">analytics</a>(broadcastKey, { ...params }) -> BroadcastAnalyticsResponse</code>
- <code title="put /v1/broadcasts/{broadcast_key}/cancel">client.broadcasts.<a href="./src/resources/broadcasts.ts">cancel</a>(broadcastKey, { ...params }) -> BroadcastCancelResponse</code>
- <code title="put /v1/broadcasts/{broadcast_key}/run">client.broadcasts.<a href="./src/resources/broadcasts.ts">run</a>(broadcastKey, { ...params }) -> BroadcastRunResponse</code>
- <code title="put /v1/broadcasts/{broadcast_key}/send">client.broadcasts.<a href="./src/resources/broadcasts.ts">send</a>(broadcastKey, { ...params }) -> BroadcastSendResponse</code>
- <code title="put /v1/broadcasts/{broadcast_key}/unarchive">client.broadcasts.<a href="./src/resources/broadcasts.ts">unarchive</a>(broadcastKey, { ...params }) -> BroadcastUnarchiveResponse</code>
- <code title="put /v1/broadcasts/{broadcast_key}">client.broadcasts.<a href="./src/resources/broadcasts.ts">upsert</a>(broadcastKey, { ...params }) -> BroadcastUpsertResponse</code>
- <code title="put /v1/broadcasts/{broadcast_key}/validate">client.broadcasts.<a href="./src/resources/broadcasts.ts">validate</a>(broadcastKey, { ...params }) -> BroadcastValidateResponse</code>

# Audiences

Types:

- <code><a href="./src/resources/audiences.ts">Audience</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceCondition</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceRequest</a></code>
- <code><a href="./src/resources/audiences.ts">DynamicAudience</a></code>
- <code><a href="./src/resources/audiences.ts">StaticAudience</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceArchiveResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceDiscardResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceUnarchiveResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceUpsertResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceValidateResponse</a></code>

Methods:

- <code title="get /v1/audiences/{audience_key}">client.audiences.<a href="./src/resources/audiences.ts">retrieve</a>(audienceKey, { ...params }) -> Audience</code>
- <code title="get /v1/audiences">client.audiences.<a href="./src/resources/audiences.ts">list</a>({ ...params }) -> AudiencesEntriesCursor</code>
- <code title="delete /v1/audiences/{audience_key}">client.audiences.<a href="./src/resources/audiences.ts">archive</a>(audienceKey, { ...params }) -> AudienceArchiveResponse</code>
- <code title="put /v1/audiences/{audience_key}/discard">client.audiences.<a href="./src/resources/audiences.ts">discard</a>(audienceKey, { ...params }) -> AudienceDiscardResponse</code>
- <code title="put /v1/audiences/{audience_key}/unarchive">client.audiences.<a href="./src/resources/audiences.ts">unarchive</a>(audienceKey, { ...params }) -> AudienceUnarchiveResponse</code>
- <code title="put /v1/audiences/{audience_key}">client.audiences.<a href="./src/resources/audiences.ts">upsert</a>(audienceKey, { ...params }) -> AudienceUpsertResponse</code>
- <code title="put /v1/audiences/{audience_key}/validate">client.audiences.<a href="./src/resources/audiences.ts">validate</a>(audienceKey, { ...params }) -> AudienceValidateResponse</code>

# Goals

Types:

- <code><a href="./src/resources/goals/goals.ts">Goal</a></code>
- <code><a href="./src/resources/goals/goals.ts">GoalCondition</a></code>
- <code><a href="./src/resources/goals/goals.ts">GoalRequest</a></code>
- <code><a href="./src/resources/goals/goals.ts">WorkflowWaitForEventAudienceEvent</a></code>
- <code><a href="./src/resources/goals/goals.ts">WorkflowWaitForEventIntegrationSourceEvent</a></code>
- <code><a href="./src/resources/goals/goals.ts">GoalArchiveResponse</a></code>
- <code><a href="./src/resources/goals/goals.ts">GoalCloneResponse</a></code>
- <code><a href="./src/resources/goals/goals.ts">GoalUpsertResponse</a></code>
- <code><a href="./src/resources/goals/goals.ts">GoalValidateResponse</a></code>

Methods:

- <code title="get /v1/goals/{goal_key}">client.goals.<a href="./src/resources/goals/goals.ts">retrieve</a>(goalKey, { ...params }) -> Goal</code>
- <code title="get /v1/goals">client.goals.<a href="./src/resources/goals/goals.ts">list</a>({ ...params }) -> GoalsEntriesCursor</code>
- <code title="delete /v1/goals/{goal_key}">client.goals.<a href="./src/resources/goals/goals.ts">archive</a>(goalKey, { ...params }) -> GoalArchiveResponse</code>
- <code title="post /v1/goals/{goal_key}/clone">client.goals.<a href="./src/resources/goals/goals.ts">clone</a>(goalKey, { ...params }) -> GoalCloneResponse</code>
- <code title="put /v1/goals/{goal_key}">client.goals.<a href="./src/resources/goals/goals.ts">upsert</a>(goalKey, { ...params }) -> GoalUpsertResponse</code>
- <code title="put /v1/goals/{goal_key}/validate">client.goals.<a href="./src/resources/goals/goals.ts">validate</a>(goalKey, { ...params }) -> GoalValidateResponse</code>

## Attachments

Types:

- <code><a href="./src/resources/goals/attachments.ts">GoalResourceAttachment</a></code>
- <code><a href="./src/resources/goals/attachments.ts">AttachmentUpdateResponse</a></code>
- <code><a href="./src/resources/goals/attachments.ts">AttachmentListResponse</a></code>
- <code><a href="./src/resources/goals/attachments.ts">AttachmentDeleteResponse</a></code>

Methods:

- <code title="put /v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}">client.goals.attachments.<a href="./src/resources/goals/attachments.ts">update</a>(resourceKey, { ...params }) -> AttachmentUpdateResponse</code>
- <code title="get /v1/goals/{goal_key}/attachments">client.goals.attachments.<a href="./src/resources/goals/attachments.ts">list</a>(goalKey, { ...params }) -> AttachmentListResponse</code>
- <code title="delete /v1/goals/{goal_key}/attachments/{resource_type}/{resource_key}">client.goals.attachments.<a href="./src/resources/goals/attachments.ts">delete</a>(resourceKey, { ...params }) -> AttachmentDeleteResponse</code>

# Assets

Types:

- <code><a href="./src/resources/assets.ts">Asset</a></code>
- <code><a href="./src/resources/assets.ts">AssetDeleteResponse</a></code>
- <code><a href="./src/resources/assets.ts">AssetUploadsResponse</a></code>

Methods:

- <code title="post /v1/assets">client.assets.<a href="./src/resources/assets.ts">create</a>({ ...params }) -> Asset</code>
- <code title="get /v1/assets">client.assets.<a href="./src/resources/assets.ts">list</a>({ ...params }) -> AssetsEntriesCursor</code>
- <code title="delete /v1/assets/{asset_id}">client.assets.<a href="./src/resources/assets.ts">delete</a>(assetID) -> AssetDeleteResponse</code>
- <code title="post /v1/assets/uploads">client.assets.<a href="./src/resources/assets.ts">uploads</a>({ ...params }) -> AssetUploadsResponse</code>

# Tags

Types:

- <code><a href="./src/resources/tags.ts">Tag</a></code>
- <code><a href="./src/resources/tags.ts">TagListResponse</a></code>
- <code><a href="./src/resources/tags.ts">TagUpsertResponse</a></code>

Methods:

- <code title="get /v1/tags">client.tags.<a href="./src/resources/tags.ts">list</a>() -> TagListResponse</code>
- <code title="delete /v1/tags/{name}">client.tags.<a href="./src/resources/tags.ts">delete</a>(name) -> void</code>
- <code title="put /v1/tags/{name}">client.tags.<a href="./src/resources/tags.ts">upsert</a>(name, { ...params }) -> TagUpsertResponse</code>

# Schemas

Types:

- <code><a href="./src/resources/schemas.ts">ItemSchema</a></code>
- <code><a href="./src/resources/schemas.ts">ItemSchemaProperty</a></code>
- <code><a href="./src/resources/schemas.ts">ItemSchemaRequest</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaRetrieveResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaListResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaUpsertResponse</a></code>
- <code><a href="./src/resources/schemas.ts">SchemaValidateResponse</a></code>

Methods:

- <code title="get /v1/schemas/{item_type}">client.schemas.<a href="./src/resources/schemas.ts">retrieve</a>(itemType, { ...params }) -> SchemaRetrieveResponse</code>
- <code title="get /v1/schemas">client.schemas.<a href="./src/resources/schemas.ts">list</a>({ ...params }) -> SchemaListResponse</code>
- <code title="put /v1/schemas/{item_type}">client.schemas.<a href="./src/resources/schemas.ts">upsert</a>(itemType, { ...params }) -> SchemaUpsertResponse</code>
- <code title="put /v1/schemas/{item_type}/validate">client.schemas.<a href="./src/resources/schemas.ts">validate</a>(itemType, { ...params }) -> SchemaValidateResponse</code>

# PreferenceCenter

Types:

- <code><a href="./src/resources/preference-center.ts">PreferenceCenterRetrieveResponse</a></code>
- <code><a href="./src/resources/preference-center.ts">PreferenceCenterResetResponse</a></code>
- <code><a href="./src/resources/preference-center.ts">PreferenceCenterUpsertResponse</a></code>

Methods:

- <code title="get /v1/preference_center">client.preferenceCenter.<a href="./src/resources/preference-center.ts">retrieve</a>({ ...params }) -> PreferenceCenterRetrieveResponse</code>
- <code title="put /v1/preference_center/reset">client.preferenceCenter.<a href="./src/resources/preference-center.ts">reset</a>({ ...params }) -> PreferenceCenterResetResponse</code>
- <code title="put /v1/preference_center">client.preferenceCenter.<a href="./src/resources/preference-center.ts">upsert</a>({ ...params }) -> PreferenceCenterUpsertResponse</code>

# Billing

Types:

- <code><a href="./src/resources/billing.ts">BillingSummary</a></code>

Methods:

- <code title="get /v1/billing/summary">client.billing.<a href="./src/resources/billing.ts">retrieveSummary</a>() -> BillingSummary</code>

# PreferenceCategories

Types:

- <code><a href="./src/resources/preference-categories.ts">PreferenceCategory</a></code>
- <code><a href="./src/resources/preference-categories.ts">PreferenceCategoryListResponse</a></code>
- <code><a href="./src/resources/preference-categories.ts">PreferenceCategoryUpsertResponse</a></code>

Methods:

- <code title="get /v1/preference_categories">client.preferenceCategories.<a href="./src/resources/preference-categories.ts">list</a>() -> PreferenceCategoryListResponse</code>
- <code title="delete /v1/preference_categories/{name}">client.preferenceCategories.<a href="./src/resources/preference-categories.ts">delete</a>(name) -> void</code>
- <code title="put /v1/preference_categories/{name}">client.preferenceCategories.<a href="./src/resources/preference-categories.ts">upsert</a>(name) -> PreferenceCategoryUpsertResponse</code>

# ReusableRequests

Types:

- <code><a href="./src/resources/reusable-requests.ts">ReusableRequest</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestRequest</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestSettings</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestArchiveResponse</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestDiscardResponse</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestUnarchiveResponse</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestUpsertResponse</a></code>
- <code><a href="./src/resources/reusable-requests.ts">ReusableRequestValidateResponse</a></code>

Methods:

- <code title="get /v1/reusable_requests/{reusable_request_key}">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">retrieve</a>(reusableRequestKey, { ...params }) -> ReusableRequest</code>
- <code title="get /v1/reusable_requests">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">list</a>({ ...params }) -> ReusableRequestsEntriesCursor</code>
- <code title="delete /v1/reusable_requests/{reusable_request_key}">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">archive</a>(reusableRequestKey, { ...params }) -> ReusableRequestArchiveResponse</code>
- <code title="put /v1/reusable_requests/{reusable_request_key}/discard">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">discard</a>(reusableRequestKey, { ...params }) -> ReusableRequestDiscardResponse</code>
- <code title="put /v1/reusable_requests/{reusable_request_key}/unarchive">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">unarchive</a>(reusableRequestKey, { ...params }) -> ReusableRequestUnarchiveResponse</code>
- <code title="put /v1/reusable_requests/{reusable_request_key}">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">upsert</a>(reusableRequestKey, { ...params }) -> ReusableRequestUpsertResponse</code>
- <code title="put /v1/reusable_requests/{reusable_request_key}/validate">client.reusableRequests.<a href="./src/resources/reusable-requests.ts">validate</a>(reusableRequestKey, { ...params }) -> ReusableRequestValidateResponse</code>

# AuditLogs

Types:

- <code><a href="./src/resources/audit-logs.ts">AuditLogListResponse</a></code>

Methods:

- <code title="get /v1/audit_logs">client.auditLogs.<a href="./src/resources/audit-logs.ts">list</a>({ ...params }) -> AuditLogListResponsesEntriesCursor</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">Webhook</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookRequest</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookCreateResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookUpdateResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookDeleteResponse</a></code>

Methods:

- <code title="post /v1/webhooks">client.webhooks.<a href="./src/resources/webhooks.ts">create</a>({ ...params }) -> WebhookCreateResponse</code>
- <code title="get /v1/webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks.ts">retrieve</a>(id, { ...params }) -> Webhook</code>
- <code title="put /v1/webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks.ts">update</a>(id, { ...params }) -> WebhookUpdateResponse</code>
- <code title="get /v1/webhooks">client.webhooks.<a href="./src/resources/webhooks.ts">list</a>({ ...params }) -> WebhooksEntriesCursor</code>
- <code title="delete /v1/webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks.ts">delete</a>(id, { ...params }) -> WebhookDeleteResponse</code>

# WarehouseSyncs

Types:

- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSync</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncChangeTracking</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncMapping</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncRequest</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncSource</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncTarget</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncDeleteResponse</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncListRunsResponse</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncRetryDeliveryResponse</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncRunResponse</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncUpdateSettingsResponse</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncUpsertResponse</a></code>
- <code><a href="./src/resources/warehouse-syncs.ts">WarehouseSyncValidateResponse</a></code>

Methods:

- <code title="get /v1/warehouse_syncs/{warehouse_sync_key}">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">retrieve</a>(warehouseSyncKey, { ...params }) -> WarehouseSync</code>
- <code title="get /v1/warehouse_syncs">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">list</a>({ ...params }) -> WarehouseSyncsEntriesCursor</code>
- <code title="delete /v1/warehouse_syncs/{warehouse_sync_key}">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">delete</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncDeleteResponse</code>
- <code title="get /v1/warehouse_syncs/{warehouse_sync_key}/runs">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">listRuns</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncListRunsResponse</code>
- <code title="put /v1/warehouse_syncs/{warehouse_sync_key}/retry_delivery">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">retryDelivery</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncRetryDeliveryResponse</code>
- <code title="put /v1/warehouse_syncs/{warehouse_sync_key}/run">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">run</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncRunResponse</code>
- <code title="put /v1/warehouse_syncs/{warehouse_sync_key}/settings">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">updateSettings</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncUpdateSettingsResponse</code>
- <code title="put /v1/warehouse_syncs/{warehouse_sync_key}">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">upsert</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncUpsertResponse</code>
- <code title="put /v1/warehouse_syncs/{warehouse_sync_key}/validate">client.warehouseSyncs.<a href="./src/resources/warehouse-syncs.ts">validate</a>(warehouseSyncKey, { ...params }) -> WarehouseSyncValidateResponse</code>

# HeadlessAccounts

Types:

- <code><a href="./src/resources/headless-accounts.ts">HeadlessAccountCreateResponse</a></code>
- <code><a href="./src/resources/headless-accounts.ts">HeadlessAccountChallengeResponse</a></code>
- <code><a href="./src/resources/headless-accounts.ts">HeadlessAccountClaimResponse</a></code>
- <code><a href="./src/resources/headless-accounts.ts">HeadlessAccountRetrieveStatusResponse</a></code>

Methods:

- <code title="post /v1/headless_accounts">client.headlessAccounts.<a href="./src/resources/headless-accounts.ts">create</a>({ ...params }) -> HeadlessAccountCreateResponse</code>
- <code title="post /v1/headless_accounts/challenge">client.headlessAccounts.<a href="./src/resources/headless-accounts.ts">challenge</a>() -> HeadlessAccountChallengeResponse</code>
- <code title="post /v1/headless_accounts/claim">client.headlessAccounts.<a href="./src/resources/headless-accounts.ts">claim</a>({ ...params }) -> HeadlessAccountClaimResponse</code>
- <code title="get /v1/headless_accounts/status">client.headlessAccounts.<a href="./src/resources/headless-accounts.ts">retrieveStatus</a>() -> HeadlessAccountRetrieveStatusResponse</code>

# Warehouses

Types:

- <code><a href="./src/resources/warehouses.ts">Warehouse</a></code>
- <code><a href="./src/resources/warehouses.ts">WarehouseUpdateResponse</a></code>
- <code><a href="./src/resources/warehouses.ts">WarehouseDeleteResponse</a></code>
- <code><a href="./src/resources/warehouses.ts">WarehouseTestResponse</a></code>

Methods:

- <code title="get /v1/warehouses/{warehouse_key}">client.warehouses.<a href="./src/resources/warehouses.ts">retrieve</a>(warehouseKey, { ...params }) -> Warehouse</code>
- <code title="put /v1/warehouses/{warehouse_key}">client.warehouses.<a href="./src/resources/warehouses.ts">update</a>(warehouseKey, { ...params }) -> WarehouseUpdateResponse</code>
- <code title="get /v1/warehouses">client.warehouses.<a href="./src/resources/warehouses.ts">list</a>({ ...params }) -> WarehousesEntriesCursor</code>
- <code title="delete /v1/warehouses/{warehouse_key}">client.warehouses.<a href="./src/resources/warehouses.ts">delete</a>(warehouseKey, { ...params }) -> WarehouseDeleteResponse</code>
- <code title="put /v1/warehouses/{warehouse_key}/test">client.warehouses.<a href="./src/resources/warehouses.ts">test</a>(warehouseKey, { ...params }) -> WarehouseTestResponse</code>

# Feedback

Types:

- <code><a href="./src/resources/feedback.ts">FeedbackCreateResponse</a></code>

Methods:

- <code title="post /v1/feedback">client.feedback.<a href="./src/resources/feedback.ts">create</a>({ ...params }) -> FeedbackCreateResponse</code>

# ChannelProviders

Types:

- <code><a href="./src/resources/channel-providers.ts">ChannelProvider</a></code>
- <code><a href="./src/resources/channel-providers.ts">ChannelProviderListResponse</a></code>

Methods:

- <code title="get /v1/channel_providers/{provider_id}">client.channelProviders.<a href="./src/resources/channel-providers.ts">retrieve</a>(providerID) -> ChannelProvider</code>
- <code title="get /v1/channel_providers">client.channelProviders.<a href="./src/resources/channel-providers.ts">list</a>() -> ChannelProviderListResponse</code>

# GuideGroups

Types:

- <code><a href="./src/resources/guide-groups.ts">GuideGroup</a></code>
- <code><a href="./src/resources/guide-groups.ts">GuideGroupDisplayInterval</a></code>
- <code><a href="./src/resources/guide-groups.ts">GuideGroupDisplaySequence</a></code>
- <code><a href="./src/resources/guide-groups.ts">GuideGroupUpdateResponse</a></code>
- <code><a href="./src/resources/guide-groups.ts">GuideGroupListResponse</a></code>

Methods:

- <code title="get /v1/guide_groups/{guide_group_key}">client.guideGroups.<a href="./src/resources/guide-groups.ts">retrieve</a>(guideGroupKey, { ...params }) -> GuideGroup</code>
- <code title="put /v1/guide_groups/{guide_group_key}">client.guideGroups.<a href="./src/resources/guide-groups.ts">update</a>(guideGroupKey, { ...params }) -> GuideGroupUpdateResponse</code>
- <code title="get /v1/guide_groups">client.guideGroups.<a href="./src/resources/guide-groups.ts">list</a>({ ...params }) -> GuideGroupListResponse</code>

# Domains

Types:

- <code><a href="./src/resources/domains.ts">Domain</a></code>
- <code><a href="./src/resources/domains.ts">DomainUpdateResponse</a></code>
- <code><a href="./src/resources/domains.ts">DomainVerifyResponse</a></code>

Methods:

- <code title="get /v1/domains/{hostname}">client.domains.<a href="./src/resources/domains.ts">retrieve</a>(hostname) -> Domain</code>
- <code title="put /v1/domains/{hostname}">client.domains.<a href="./src/resources/domains.ts">update</a>(hostname, { ...params }) -> DomainUpdateResponse</code>
- <code title="get /v1/domains">client.domains.<a href="./src/resources/domains.ts">list</a>({ ...params }) -> DomainsEntriesCursor</code>
- <code title="delete /v1/domains/{hostname}">client.domains.<a href="./src/resources/domains.ts">delete</a>(hostname) -> void</code>
- <code title="put /v1/domains/{hostname}/verify">client.domains.<a href="./src/resources/domains.ts">verify</a>(hostname) -> DomainVerifyResponse</code>

# SigningKeys

Types:

- <code><a href="./src/resources/signing-keys.ts">SigningKey</a></code>

Methods:

- <code title="post /v1/signing_keys">client.signingKeys.<a href="./src/resources/signing-keys.ts">create</a>({ ...params }) -> SigningKey</code>
- <code title="get /v1/signing_keys">client.signingKeys.<a href="./src/resources/signing-keys.ts">list</a>({ ...params }) -> SigningKeysEntriesCursor</code>

# Analytics

Types:

- <code><a href="./src/resources/analytics.ts">MessageAnalyticsBreakdown</a></code>
- <code><a href="./src/resources/analytics.ts">AnalyticsMessagesResponse</a></code>

Methods:

- <code title="get /v1/analytics/messages">client.analytics.<a href="./src/resources/analytics.ts">messages</a>({ ...params }) -> AnalyticsMessagesResponse</code>

# APILogs

Types:

- <code><a href="./src/resources/api-logs.ts">APILog</a></code>

Methods:

- <code title="get /v1/api_logs/{request_id}">client.apiLogs.<a href="./src/resources/api-logs.ts">retrieve</a>(requestID, { ...params }) -> APILog</code>
- <code title="get /v1/api_logs">client.apiLogs.<a href="./src/resources/api-logs.ts">list</a>({ ...params }) -> APILogsEntriesCursor</code>
