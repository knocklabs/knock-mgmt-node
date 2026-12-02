// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { EntriesCursor, type EntriesCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Warehouses are the databases in your data warehouse that Knock reads from.
 */
export class Warehouses extends APIResource {
  /**
   * Retrieve a warehouse by its key.
   *
   * @example
   * ```ts
   * const warehouse = await client.warehouses.retrieve(
   *   'warehouse_key',
   * );
   * ```
   */
  retrieve(
    warehouseKey: string,
    query: WarehouseRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Warehouse> {
    return this._client.get(path`/v1/warehouses/${warehouseKey}`, { query, ...options });
  }

  /**
   * Creates a warehouse, or updates its name or connection if it exists. A warehouse
   * belongs to the project and is shared by every environment. Its `type` can't
   * change after it's created. Connection fields left out keep their current values.
   *
   * A Postgres `password` or a Databricks `client_secret` is write-only: Knock
   * passes it to the warehouse service and never stores or returns it. Send it again
   * with any change to the connection. A save with a secret tests the connection
   * before returning. Otherwise, the connection is tested in the background. Either
   * way, check `connection_status` for the result, since a failed connection still
   * saves.
   *
   * Requires permission to manage extensions. On an account that restricts
   * production changes, a warehouse a production sync reads from can't be changed
   * through the API.
   *
   * @example
   * ```ts
   * const warehouse = await client.warehouses.update(
   *   'warehouse_key',
   *   { warehouse: {} },
   * );
   * ```
   */
  update(
    warehouseKey: string,
    params: WarehouseUpdateParams,
    options?: RequestOptions,
  ): APIPromise<WarehouseUpdateResponse> {
    const { environment, ...body } = params;
    return this._client.put(path`/v1/warehouses/${warehouseKey}`, {
      query: { environment },
      body,
      ...options,
    });
  }

  /**
   * Returns a paginated list of the project's warehouses. Warehouses are shared by
   * every environment.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const warehouse of client.warehouses.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: WarehouseListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<WarehousesEntriesCursor, Warehouse> {
    return this._client.getAPIList('/v1/warehouses', EntriesCursor<Warehouse>, { query, ...options });
  }

  /**
   * Archives a warehouse and removes its connection, so its key can be used again.
   * Refused while a sync in any environment uses the warehouse, so archive those
   * syncs first. Archiving can't be undone.
   *
   * Requires permission to manage extensions.
   *
   * @example
   * ```ts
   * const warehouse = await client.warehouses.delete(
   *   'warehouse_key',
   * );
   * ```
   */
  delete(
    warehouseKey: string,
    params: WarehouseDeleteParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WarehouseDeleteResponse> {
    const { environment } = params ?? {};
    return this._client.delete(path`/v1/warehouses/${warehouseKey}`, { query: { environment }, ...options });
  }

  /**
   * Tests the warehouse's connection now, such as after installing its public key in
   * the warehouse. Returns the warehouse with the result in `connection_status`,
   * `connection_error`, and `last_tested_at`. A Postgres or Databricks connection
   * whose last save failed needs its secret again, so upsert it instead.
   *
   * @example
   * ```ts
   * const response = await client.warehouses.test(
   *   'warehouse_key',
   * );
   * ```
   */
  test(
    warehouseKey: string,
    params: WarehouseTestParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WarehouseTestResponse> {
    const { environment } = params ?? {};
    return this._client.put(path`/v1/warehouses/${warehouseKey}/test`, {
      query: { environment },
      ...options,
    });
  }
}

export type WarehousesEntriesCursor = EntriesCursor<Warehouse>;

/**
 * A warehouse is one database in your data warehouse that Knock reads from.
 * Warehouses belong to the project and are shared by every environment.
 */
export interface Warehouse {
  /**
   * The status of the warehouse's connection.
   */
  connection_status:
    | 'not_configured'
    | 'key_not_installed'
    | 'failed'
    | 'connecting'
    | 'untested'
    | 'connected';

  /**
   * When the warehouse was created.
   */
  created_at: string;

  /**
   * The unique key of the warehouse.
   */
  key: string;

  /**
   * The name of the warehouse.
   */
  name: string;

  /**
   * The type of data warehouse.
   */
  type: 'redshift' | 'snowflake' | 'postgres' | 'bigquery' | 'databricks';

  /**
   * When the warehouse was last updated.
   */
  updated_at: string;

  /**
   * The error from the last connection test, with a `code` and a `message`. Null
   * when the last test passed.
   */
  connection_error?: { [key: string]: unknown } | null;

  /**
   * How Knock connects to the warehouse. The fields depend on the warehouse type,
   * such as `host`, `port`, `database`, and `username`, or `project_id`, `region`,
   * and `service_account_email` for BigQuery. Secrets are never returned: a Postgres
   * warehouse has `password_set` and a Databricks warehouse has `client_secret_set`
   * instead, true once Knock has the secret for the saved connection.
   */
  connection_settings?: { [key: string]: unknown } | null;

  /**
   * When the connection was last tested.
   */
  last_tested_at?: string | null;
}

/**
 * Wraps the Warehouse response under the `warehouse` key.
 */
export interface WarehouseUpdateResponse {
  /**
   * A warehouse is one database in your data warehouse that Knock reads from.
   * Warehouses belong to the project and are shared by every environment.
   */
  warehouse: Warehouse;
}

/**
 * The response from archiving a warehouse.
 */
export interface WarehouseDeleteResponse {
  /**
   * The result of the archive operation.
   */
  result: string;
}

/**
 * Wraps the Warehouse response under the `warehouse` key.
 */
export interface WarehouseTestResponse {
  /**
   * A warehouse is one database in your data warehouse that Knock reads from.
   * Warehouses belong to the project and are shared by every environment.
   */
  warehouse: Warehouse;
}

export interface WarehouseRetrieveParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface WarehouseUpdateParams {
  /**
   * Body param: A warehouse payload for upsert. Fields left out keep their current
   * values. `name` and `type` are required to create a warehouse, and `type` can't
   * change after. A warehouse can be created without `connection_settings` and
   * connected later.
   */
  warehouse: WarehouseUpdateParams.Warehouse;

  /**
   * Query param: The environment slug. When omitted, the account's default
   * environment is used.
   */
  environment?: string;
}

export namespace WarehouseUpdateParams {
  /**
   * A warehouse payload for upsert. Fields left out keep their current values.
   * `name` and `type` are required to create a warehouse, and `type` can't change
   * after. A warehouse can be created without `connection_settings` and connected
   * later.
   */
  export interface Warehouse {
    /**
     * How Knock connects to the warehouse. The fields depend on the type. Redshift:
     * `host`, `port`, `database`, `username`, `cluster_identifier`, `region`, and
     * `iam_role_arn`, with optional `ssh_tunnel_host`, `ssh_tunnel_port`,
     * `ssh_tunnel_username`, and `ssh_public_key`. Snowflake: `host`, `port`,
     * `database`, `username`, and an optional `public_key`. Postgres: `host`, `port`,
     * `database`, `username`, and `password`, with the same optional SSH tunnel fields
     * as Redshift. BigQuery: `project_id`, `region`, and `service_account_email`.
     * Databricks: `host`, `port`, `http_path`, `catalog`, `client_id`, and
     * `client_secret`. Left out, Knock generates the Snowflake `public_key`, or the
     * `ssh_public_key` for an SSH tunnel, and returns it for you to install. The
     * `password` and `client_secret` are write-only, and needed again with any change
     * to the connection. Fields left out keep their current values.
     */
    connection_settings?: { [key: string]: unknown };

    /**
     * The name of the warehouse.
     */
    name?: string;

    /**
     * The type of data warehouse.
     */
    type?: 'redshift' | 'snowflake' | 'postgres' | 'bigquery' | 'databricks';
  }
}

export interface WarehouseListParams extends EntriesCursorParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface WarehouseDeleteParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export interface WarehouseTestParams {
  /**
   * The environment slug. When omitted, the account's default environment is used.
   */
  environment?: string;
}

export declare namespace Warehouses {
  export {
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
}
