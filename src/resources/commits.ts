// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Commits are versioned changes to resources.
 */
export class Commits extends APIResource {
  /**
   * Retrieve a single commit by its ID.
   *
   * @example
   * ```ts
   * const commit = await client.commits.retrieve(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<Commit> {
    return this._client.get(path`/v1/commits/${id}`, options);
  }

  /**
   * Returns a paginated list of commits in a given environment. The commits are
   * ordered from most recent first.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const commit of client.commits.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: CommitListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<CommitsEntriesCursor, Commit> {
    return this._client.getAPIList('/v1/commits', EntriesCursor<Commit>, { query, ...options });
  }

  /**
   * Commit all changes across all resources in the given environment. When writes
   * are limited to development, this endpoint accepts the development environment.
   *
   * @example
   * ```ts
   * const response = await client.commits.commitAll();
   * ```
   */
  commitAll(
    params: CommitCommitAllParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CommitCommitAllResponse> {
    const { allow_empty, branch, commit_message, environment, resource_id, resource_type } = params ?? {};
    return this._client.put('/v1/commits', {
      query: { allow_empty, branch, commit_message, environment, resource_id, resource_type },
      ...options,
    });
  }

  /**
   * Promote all changes across all resources to the target environment from its
   * preceding environment.
   *
   * @example
   * ```ts
   * const response = await client.commits.promoteAll({
   *   to_environment: 'to_environment',
   * });
   * ```
   */
  promoteAll(params: CommitPromoteAllParams, options?: RequestOptions): APIPromise<CommitPromoteAllResponse> {
    const { to_environment, branch, resource_id, resource_type } = params;
    return this._client.put('/v1/commits/promote', {
      query: { to_environment, branch, resource_id, resource_type },
      ...options,
    });
  }

  /**
   * Promotes one change to the subsequent environment.
   *
   * @example
   * ```ts
   * const response = await client.commits.promoteOne('id');
   * ```
   */
  promoteOne(id: string, options?: RequestOptions): APIPromise<CommitPromoteOneResponse> {
    return this._client.put(path`/v1/commits/${id}/promote`, options);
  }

  /**
   * Reverts a commit in the given environment. Creates and commits a new version of
   * the resource that matches its version before the commit, and returns that new
   * commit. Uncommitted changes to the resource are discarded.
   *
   * When all environments are writeable, resources can only be reverted in their
   * origin environment or a branch of it.
   *
   * Otherwise, resources can only be reverted in development or branches.
   *
   * @example
   * ```ts
   * const response = await client.commits.revert(
   *   '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   * );
   * ```
   */
  revert(
    id: string,
    params: CommitRevertParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CommitRevertResponse> {
    const { branch, environment } = params ?? {};
    return this._client.put(path`/v1/commits/${id}/revert`, { query: { branch, environment }, ...options });
  }
}

export type CommitsEntriesCursor = EntriesCursor<Commit>;

/**
 * A commit is a change to a resource within an environment, made by an author.
 */
export interface Commit {
  /**
   * The unique identifier for the commit.
   */
  id: string;

  /**
   * The author of the commit.
   */
  author: Commit.Author;

  /**
   * The timestamp of when the commit was created.
   */
  created_at: string;

  /**
   * The environment of the commit.
   */
  environment: string;

  /**
   * The identifier of the promote that created this commit, shared by every commit
   * copied into the environment by the same promote. Null if the commit was not
   * created by a promote.
   */
  promote_group_id: string | null;

  /**
   * The timestamp of when a promote copied this commit into the environment.
   * `created_at` keeps the time the original commit was made. Null if the commit was
   * not created by a promote.
   */
  promoted_at: string | null;

  /**
   * The ID of the commit this commit was promoted from. Null if the commit was not
   * created by a promote.
   */
  promoted_from_commit_id: string | null;

  /**
   * The resource object associated with the commit.
   */
  resource: Commit.Resource;

  /**
   * The optional message about the commit.
   */
  commit_message?: string;
}

export namespace Commit {
  /**
   * The author of the commit.
   */
  export interface Author {
    /**
     * The email address of the commit author.
     */
    email: string;

    /**
     * The name of the commit author.
     */
    name?: string | null;
  }

  /**
   * The resource object associated with the commit.
   */
  export interface Resource {
    /**
     * The unique identifier for the resource.
     */
    identifier: string;

    /**
     * The type of the resource object.
     */
    type:
      | 'audience'
      | 'email_layout'
      | 'guide'
      | 'message_type'
      | 'partial'
      | 'reusable_request'
      | 'translation'
      | 'workflow';

    /**
     * Details about the translation a commit changed.
     */
    metadata?: Resource.Metadata | null;
  }

  export namespace Resource {
    /**
     * Details about the translation a commit changed.
     */
    export interface Metadata {
      /**
       * The locale code of the translation.
       */
      locale_code: string;

      /**
       * The namespace of the translation, or null if it has none.
       */
      namespace: string | null;

      /**
       * The tenant the translation is scoped to, or null if it isn't tenant-scoped.
       */
      tenant: string | null;
    }
  }
}

/**
 * A summary of a promote. Every commit copied into the destination environment by
 * the same promote shares the group's ID, which you can use to list them with the
 * `promote_group_id` filter on the list commits endpoint.
 */
export interface PromoteGroup {
  /**
   * The unique identifier for the promote group.
   */
  id: string;

  /**
   * The number of commits copied into the destination environment. Matches the
   * number of commits the list commits endpoint returns for this promote group.
   */
  commit_count: number;

  /**
   * The timestamp of when the promote happened.
   */
  created_at: string;

  /**
   * The slug of the environment or branch the commits were promoted from.
   */
  source: string;

  /**
   * Whether the source is an environment or a branch.
   */
  source_type: 'environment' | 'branch';

  /**
   * The slug of the environment the commits were promoted to.
   */
  to_environment: string;

  /**
   * The user who performed the promote.
   */
  actor?: PromoteGroup.Actor | null;
}

export namespace PromoteGroup {
  /**
   * The user who performed the promote.
   */
  export interface Actor {
    email?: string;

    name?: string | null;
  }
}

/**
 * The response from committing all changes.
 */
export interface CommitCommitAllResponse {
  /**
   * The result of the commit operation.
   */
  result: string;
}

/**
 * The response from promoting all changes.
 */
export interface CommitPromoteAllResponse {
  /**
   * A summary of a promote. Every commit copied into the destination environment by
   * the same promote shares the group's ID, which you can use to list them with the
   * `promote_group_id` filter on the list commits endpoint.
   */
  promote_group: PromoteGroup | null;

  /**
   * The result of the promote operation.
   */
  result: string;
}

/**
 * Wraps the Commit response under the `commit` key.
 */
export interface CommitPromoteOneResponse {
  /**
   * A commit is a change to a resource within an environment, made by an author.
   */
  commit: Commit;

  /**
   * A summary of a promote. Every commit copied into the destination environment by
   * the same promote shares the group's ID, which you can use to list them with the
   * `promote_group_id` filter on the list commits endpoint.
   */
  promote_group: PromoteGroup;
}

/**
 * The response from reverting a commit, with the new commit under `commit`.
 */
export interface CommitRevertResponse {
  /**
   * A commit is a change to a resource within an environment, made by an author.
   */
  commit: Commit;
}

export interface CommitListParams extends EntriesCursorParams {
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
   * Filter commits to those created by a single promote. Every commit copied into an
   * environment by the same promote shares one `promote_group_id`.
   */
  promote_group_id?: string;

  /**
   * Whether to show commits in the given environment that have not been promoted to
   * the subsequent environment (false) or commits which have been promoted (true).
   */
  promoted?: boolean;

  /**
   * Filter promoted commits by the slug of the environment or branch they were
   * promoted from.
   */
  promoted_from_environment?: string;

  /**
   * Filter commits by resource identifier. Must be used together with resource_type.
   * For most resources, this will be the resource key. In the case of translations,
   * this will be the locale code and namespace, separated by a `/`. For example,
   * `en/courses` or `en`.
   */
  resource_id?: string;

  /**
   * Filter commits by resource type(s). Accepts a single type or array of types. Can
   * be combined with resource_id to filter for specific resources.
   */
  resource_type?:
    | 'audience'
    | 'email_layout'
    | 'guide'
    | 'message_type'
    | 'partial'
    | 'reusable_request'
    | 'translation'
    | 'workflow'
    | Array<
        | 'audience'
        | 'email_layout'
        | 'guide'
        | 'message_type'
        | 'partial'
        | 'reusable_request'
        | 'translation'
        | 'workflow'
      >;

  /**
   * Only return commits that landed in the environment at or after this RFC 3339
   * timestamp. A promoted commit lands at its `promoted_at`, even though its
   * `created_at` is when it was first made. Useful for catching up after missed
   * webhooks.
   */
  since?: string;

  /**
   * Only return commits that landed in the environment at or before this RFC 3339
   * timestamp. A promoted commit lands at its `promoted_at`.
   */
  until?: string;
}

export interface CommitCommitAllParams {
  /**
   * When used with a single resource_type and resource_id, creates a new version
   * with identical content and commits it if there are no unpublished changes.
   */
  allow_empty?: boolean;

  /**
   * The slug of a branch to use. When `environment` is omitted, the branch is
   * resolved from Development after the account default is injected. When
   * `environment` is supplied, it must be `"development"`.
   */
  branch?: string;

  /**
   * An optional message to include in a commit.
   */
  commit_message?: string;

  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;

  /**
   * Filter changes to commit by resource identifier. Must be used together with
   * resource_type.
   */
  resource_id?: string;

  /**
   * Filter changes to commit by resource type(s). Accepts a single type or array of
   * types. Can be combined with resource_id to filter for specific resources.
   */
  resource_type?:
    | 'audience'
    | 'email_layout'
    | 'guide'
    | 'message_type'
    | 'partial'
    | 'reusable_request'
    | 'translation'
    | 'workflow'
    | Array<
        | 'audience'
        | 'email_layout'
        | 'guide'
        | 'message_type'
        | 'partial'
        | 'reusable_request'
        | 'translation'
        | 'workflow'
      >;
}

export interface CommitPromoteAllParams {
  /**
   * A slug of the target environment to which you want to promote all changes from
   * its directly preceding environment.
   *
   * For example, if you have three environments “development”, “staging”, and
   * “production” (in that order), setting this param to “production” will promote
   * all commits not currently in production from staging.
   *
   * When this param is set to `"development"`, the `"branch"` param must be
   * provided.
   */
  to_environment: string;

  /**
   * The slug of the branch to promote all changes from.
   */
  branch?: string;

  /**
   * Filter commits to promote by resource identifier. Must be used together with
   * resource_type.
   */
  resource_id?: string;

  /**
   * Filter commits to promote by resource type(s). Accepts a single type or array of
   * types. Can be combined with resource_id to filter for specific resources.
   */
  resource_type?:
    | 'audience'
    | 'email_layout'
    | 'guide'
    | 'message_type'
    | 'partial'
    | 'reusable_request'
    | 'translation'
    | 'workflow'
    | Array<
        | 'audience'
        | 'email_layout'
        | 'guide'
        | 'message_type'
        | 'partial'
        | 'reusable_request'
        | 'translation'
        | 'workflow'
      >;
}

export interface CommitRevertParams {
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

export declare namespace Commits {
  export {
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
}
