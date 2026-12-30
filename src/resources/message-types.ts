// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * A message type allows you to specify an in-app schema that defines the fields available for your in-app notifications.
 */
export class MessageTypes extends APIResource {
  /**
   * Retrieve a message type by its key. When the environment is omitted, the account
   * default is used. Root environments share the Development catalog.
   *
   * @example
   * ```ts
   * const messageType = await client.messageTypes.retrieve(
   *   'email',
   * );
   * ```
   */
  retrieve(
    messageTypeKey: string,
    query: MessageTypeRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageType> {
    return this._client.get(path`/v1/message_types/${messageTypeKey}`, { query, ...options });
  }

  /**
   * Returns a paginated list of message types. When the environment is omitted, the
   * account default is used. Root environments share the Development catalog.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const messageType of client.messageTypes.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: MessageTypeListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<MessageTypesEntriesCursor, MessageType> {
    return this._client.getAPIList('/v1/message_types', EntriesCursor<MessageType>, { query, ...options });
  }

  /**
   * Archives a message type by key across all environments and branches, not only
   * the one in the request. The token needs the `message_types:manage` permission in
   * every environment that holds a copy of the message type.
   *
   * When the environment is omitted, the account default is used. Message types are
   * an account-shared catalog stored in Development, so archiving from any root
   * environment archives that same message type. Archiving renames the message
   * type's key, so a new message type can use the key.
   *
   * Returns a 422 with the code `message_type_in_use` while a guide in any
   * environment uses the message type, in its current or committed version. Remove
   * it from those guides first. Returns a 404 when no live message type has the key,
   * including when it's already archived.
   *
   * @example
   * ```ts
   * const messageType = await client.messageTypes.delete(
   *   'email',
   * );
   * ```
   */
  delete(
    messageTypeKey: string,
    params: MessageTypeDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageTypeDeleteResponse> {
    const { environment } = params ?? {};
    return this._client.delete(path`/v1/message_types/${messageTypeKey}`, {
      query: { environment },
      ...options,
    });
  }

  /**
   * Discards the uncommitted changes to a message type, returning it to its last
   * committed version. Only the copy the request reads is changed: the branch's copy
   * when a branch is given, otherwise the shared Development catalog.
   *
   * When the environment is omitted, the account default is used. Returns the
   * message type unchanged when it has no uncommitted changes. Returns a 422 when
   * the message type has never been committed, or can't be changed in the
   * environment.
   *
   * @example
   * ```ts
   * const response = await client.messageTypes.discard('email');
   * ```
   */
  discard(
    messageTypeKey: string,
    params: MessageTypeDiscardParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageTypeDiscardResponse> {
    const { branch, environment } = params ?? {};
    return this._client.put(path`/v1/message_types/${messageTypeKey}/discard`, {
      query: { branch, environment },
      ...options,
    });
  }

  /**
   * Restores an archived message type by its original key, with every copy archived
   * alongside it in other environments and branches. The token needs the
   * `message_types:manage` permission in every environment that holds a copy of the
   * archived message type.
   *
   * When the environment is omitted, the account default is used. Message types are
   * an account-shared catalog stored in Development, so unarchiving from any root
   * environment restores that same message type. When the key was archived more than
   * once, the most recent archive is restored.
   *
   * Returns a 404 when the key isn't archived, including when an earlier or
   * concurrent request already restored it. Returns a 422 with the code `key_in_use`
   * when a live message type uses the key.
   *
   * @example
   * ```ts
   * const response = await client.messageTypes.unarchive(
   *   'email',
   * );
   * ```
   */
  unarchive(
    messageTypeKey: string,
    params: MessageTypeUnarchiveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageTypeUnarchiveResponse> {
    const { environment } = params ?? {};
    return this._client.put(path`/v1/message_types/${messageTypeKey}/unarchive`, {
      query: { environment },
      ...options,
    });
  }

  /**
   * Updates a message type, or creates a new one if it does not yet exist.
   *
   * When the environment is omitted, the account default is used. Message types are
   * an account-shared catalog stored in Development. Requests against other root
   * environments read and write that same catalog.
   *
   * @example
   * ```ts
   * const response = await client.messageTypes.upsert('email', {
   *   message_type: {
   *     description: 'This is a message type',
   *     name: 'My Message Type',
   *     preview: '<div>Hello, world!</div>',
   *   },
   * });
   * ```
   */
  upsert(
    messageTypeKey: string,
    params: MessageTypeUpsertParams,
    options?: RequestOptions,
  ): APIPromise<MessageTypeUpsertResponse> {
    const {
      allow_empty,
      annotate,
      branch,
      commit,
      commit_message,
      environment,
      force,
      preserve_semver,
      ...body
    } = params;
    return this._client.put(path`/v1/message_types/${messageTypeKey}`, {
      query: { allow_empty, annotate, branch, commit, commit_message, environment, force, preserve_semver },
      body,
      ...options,
    });
  }

  /**
   * Validates a message type payload without persisting it.
   *
   * When the environment is omitted, the account default is used. Message types are
   * an account-shared catalog stored in Development.
   *
   * @example
   * ```ts
   * const response = await client.messageTypes.validate(
   *   'email',
   *   {
   *     message_type: {
   *       description: 'This is a message type',
   *       name: 'My Message Type',
   *       preview: '<div>Hello, world!</div>',
   *     },
   *   },
   * );
   * ```
   */
  validate(
    messageTypeKey: string,
    params: MessageTypeValidateParams,
    options?: RequestOptions,
  ): APIPromise<MessageTypeValidateResponse> {
    const { branch, environment, ...body } = params;
    return this._client.put(path`/v1/message_types/${messageTypeKey}/validate`, {
      query: { branch, environment },
      body,
      ...options,
    });
  }
}

export type MessageTypesEntriesCursor = EntriesCursor<MessageType>;

/**
 * A message type is a schema for a message that maps to a UI component or element
 * within your application.
 */
export interface MessageType {
  /**
   * The timestamp of when the message type was created.
   */
  created_at: string;

  /**
   * The environment of the message type.
   */
  environment: string;

  /**
   * The unique key string for the message type object. Must be at minimum 3
   * characters and at maximum 255 characters in length. Must be in the format of
   * ^[a-z0-9_-]+$.
   */
  key: string;

  /**
   * A name for the message type. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * The owner of the message type.
   */
  owner: 'system' | 'user';

  /**
   * The semantic version of the message type.
   */
  semver: string;

  /**
   * The SHA hash of the message type.
   */
  sha: string;

  /**
   * The timestamp of when the message type was last updated.
   */
  updated_at: string;

  /**
   * Whether the message type is valid.
   */
  valid: boolean;

  /**
   * The variants of the message type.
   */
  variants: Array<MessageTypeVariant>;

  /**
   * An arbitrary string attached to a message type object. Useful for adding notes
   * about the message type for internal purposes. Maximum of 280 characters allowed.
   */
  description?: string | null;

  /**
   * The icon name of the message type.
   */
  icon_name?: string;

  /**
   * An HTML/liquid template for the message type preview.
   */
  preview?: string;
}

/**
 * A request to create a message type.
 */
export interface MessageTypeRequest {
  /**
   * An arbitrary string attached to a message type object. Useful for adding notes
   * about the message type for internal purposes. Maximum of 280 characters allowed.
   */
  description: string | null;

  /**
   * A name for the message type. Must be at maximum 255 characters in length.
   */
  name: string;

  /**
   * An HTML/liquid template for the message type preview.
   */
  preview: string;

  /**
   * The icon name of the message type.
   */
  icon_name?: string;

  /**
   * The semantic version of the message type.
   */
  semver?: string;

  /**
   * The variants of the message type.
   */
  variants?: Array<MessageTypeVariant>;
}

/**
 * A variant of a message type.
 */
export interface MessageTypeVariant {
  /**
   * The field types available for the variant.
   */
  fields: Array<
    | Shared.MessageTypeBooleanField
    | Shared.MessageTypeButtonField
    | Shared.MessageTypeColorField
    | Shared.MessageTypeImageField
    | Shared.MessageTypeJsonField
    | Shared.MessageTypeListField
    | Shared.MessageTypeMarkdownField
    | Shared.MessageTypeMultiSelectField
    | Shared.MessageTypeNumberField
    | Shared.MessageTypeSelectField
    | Shared.MessageTypeTextField
    | Shared.MessageTypeTextareaField
    | Shared.MessageTypeURLField
  >;

  /**
   * The unique key string for the variant. Must be at minimum 3 characters and at
   * maximum 255 characters in length. Must be in the format of ^[a-z0-9_-]+$.
   */
  key: string;

  /**
   * A name for the variant. Must be at maximum 255 characters in length.
   */
  name: string;
}

/**
 * The response from archiving a message type.
 */
export interface MessageTypeDeleteResponse {
  /**
   * The result of the archive operation.
   */
  result: string;
}

/**
 * Wraps the MessageType response under the `message_type` key.
 */
export interface MessageTypeDiscardResponse {
  /**
   * A message type is a schema for a message that maps to a UI component or element
   * within your application.
   */
  message_type: MessageType;
}

/**
 * Wraps the MessageType response under the `message_type` key.
 */
export interface MessageTypeUnarchiveResponse {
  /**
   * A message type is a schema for a message that maps to a UI component or element
   * within your application.
   */
  message_type: MessageType;
}

/**
 * Wraps the MessageType response under the `message_type` key.
 */
export interface MessageTypeUpsertResponse {
  /**
   * A message type is a schema for a message that maps to a UI component or element
   * within your application.
   */
  message_type: MessageType;
}

/**
 * Wraps the MessageType response under the `message_type` key.
 */
export interface MessageTypeValidateResponse {
  /**
   * A message type is a schema for a message that maps to a UI component or element
   * within your application.
   */
  message_type: MessageType;
}

export interface MessageTypeRetrieveParams {
  /**
   * Whether to annotate the resource. Only used in the Knock CLI.
   */
  annotate?: boolean;

  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from the account's default environment.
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

export interface MessageTypeListParams extends EntriesCursorParams {
  /**
   * Whether to annotate the resource. Only used in the Knock CLI.
   */
  annotate?: boolean;

  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from the account's default environment.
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

export interface MessageTypeDeleteParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface MessageTypeDiscardParams {
  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from the account's default environment.
   */
  branch?: string;

  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface MessageTypeUnarchiveParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface MessageTypeUpsertParams {
  /**
   * Body param: A request to create a message type.
   */
  message_type: MessageTypeRequest;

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
   * branch is resolved from the account's default environment.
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

  /**
   * Query param: When set to true with `commit`, publishes the message type at the
   * `semver` given in the request body instead of the next computed semver. The
   * semver must not be lower than the last published one, and can only equal it when
   * the variants are unchanged. Useful for keeping message types in step across
   * accounts. Not supported on branches.
   */
  preserve_semver?: boolean;
}

export interface MessageTypeValidateParams {
  /**
   * Body param: A request to create a message type.
   */
  message_type: MessageTypeRequest;

  /**
   * Query param: The slug of a branch to use. When `environment` is omitted, the
   * branch is resolved from the account's default environment.
   */
  branch?: string;

  /**
   * Query param: The environment slug. When omitted, the account's default
   * environment is used.
   */
  environment?: string;
}

export declare namespace MessageTypes {
  export {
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
}
