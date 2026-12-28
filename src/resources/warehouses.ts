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
   * A Postgres `password`, Databricks `client_secret`, or BigQuery
   * `service_account_key` is write-only. Knock passes it to the warehouse service.
   * Send it again when changing the connection. A save with a secret tests the
   * connection before returning. Otherwise, the connection is tested in the
   * background. Either way, check `connection_status` for the result, since a failed
   * connection still saves.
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
   * `connection_error`, and `last_tested_at`. A connection whose last credential
   * save failed needs its secret again, so upsert it instead.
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
   * The saved connection settings for the warehouse type. Secrets are never
   * returned.
   */
  connection_settings?:
    | Warehouse.RedshiftConnectionSettings
    | Warehouse.SnowflakeConnectionSettings
    | Warehouse.PostgresConnectionSettings
    | Warehouse.BigQueryConnectionSettings
    | Warehouse.DatabricksConnectionSettings
    | unknown
    | null;

  /**
   * When the connection was last tested.
   */
  last_tested_at?: string | null;
}

export namespace Warehouse {
  /**
   * Saved Redshift connection settings.
   */
  export interface RedshiftConnectionSettings {
    /**
     * The Redshift cluster identifier.
     */
    cluster_identifier: string;

    /**
     * The database to read from.
     */
    database: string;

    /**
     * The warehouse hostname.
     */
    host: string;

    /**
     * The AWS IAM role to assume.
     */
    iam_role_arn: string;

    /**
     * The connection port.
     */
    port: number;

    /**
     * The AWS region of the cluster.
     */
    region: string;

    /**
     * The database user.
     */
    username: string;

    /**
     * The public key to install on the SSH host. Knock generates one if omitted.
     */
    ssh_public_key?: string;

    /**
     * The SSH tunnel hostname.
     */
    ssh_tunnel_host?: string;

    /**
     * The SSH tunnel port.
     */
    ssh_tunnel_port?: number;

    /**
     * The SSH tunnel user.
     */
    ssh_tunnel_username?: string;
  }

  /**
   * Saved Snowflake connection settings.
   */
  export interface SnowflakeConnectionSettings {
    /**
     * The database to read from.
     */
    database: string;

    /**
     * The warehouse hostname.
     */
    host: string;

    /**
     * The connection port.
     */
    port: number;

    /**
     * The database user.
     */
    username: string;

    /**
     * The public key to install in Snowflake. Knock generates one if omitted.
     */
    public_key?: string;
  }

  /**
   * Saved Postgres connection settings.
   */
  export interface PostgresConnectionSettings {
    /**
     * The database to read from.
     */
    database: string;

    /**
     * The warehouse hostname.
     */
    host: string;

    /**
     * Whether the Postgres password is set.
     */
    password_set: boolean;

    /**
     * The connection port.
     */
    port: number;

    /**
     * The database user.
     */
    username: string;

    /**
     * The public key to install on the SSH host. Knock generates one if omitted.
     */
    ssh_public_key?: string;

    /**
     * The SSH tunnel hostname.
     */
    ssh_tunnel_host?: string;

    /**
     * The SSH tunnel port.
     */
    ssh_tunnel_port?: number;

    /**
     * The SSH tunnel user.
     */
    ssh_tunnel_username?: string;
  }

  /**
   * Saved BigQuery connection settings.
   */
  export interface BigQueryConnectionSettings {
    /**
     * The Google Cloud project ID.
     */
    project_id: string;

    /**
     * The BigQuery dataset location.
     */
    region: string;

    /**
     * The Google service account email.
     */
    service_account_email: string;

    /**
     * Whether a service account JSON key has been set.
     */
    service_account_key_set: boolean;
  }

  /**
   * Saved Databricks connection settings.
   */
  export interface DatabricksConnectionSettings {
    /**
     * The catalog to read from.
     */
    catalog: string;

    /**
     * The service principal client ID.
     */
    client_id: string;

    /**
     * Whether the Databricks client secret is set.
     */
    client_secret_set: boolean;

    /**
     * The warehouse hostname.
     */
    host: string;

    /**
     * The SQL warehouse HTTP path.
     */
    http_path: string;

    /**
     * The connection port.
     */
    port: number;
  }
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
     * Connection settings for the warehouse type. Omitted fields keep their current
     * values.
     */
    connection_settings?:
      | Warehouse.RedshiftConnectionSettingsRequest
      | Warehouse.SnowflakeConnectionSettingsRequest
      | Warehouse.PostgresConnectionSettingsRequest
      | Warehouse.BigQueryConnectionSettingsRequest
      | Warehouse.DatabricksConnectionSettingsRequest
      | unknown
      | null;

    /**
     * The name of the warehouse.
     */
    name?: string;

    /**
     * The type of data warehouse.
     */
    type?: 'redshift' | 'snowflake' | 'postgres' | 'bigquery' | 'databricks';
  }

  export namespace Warehouse {
    /**
     * Settings for connecting to Redshift.
     */
    export interface RedshiftConnectionSettingsRequest {
      /**
       * The Redshift cluster identifier.
       */
      cluster_identifier?: string;

      /**
       * The database to read from.
       */
      database?: string;

      /**
       * The warehouse hostname.
       */
      host?: string;

      /**
       * The AWS IAM role to assume.
       */
      iam_role_arn?: string;

      /**
       * The connection port.
       */
      port?: number;

      /**
       * The AWS region of the cluster.
       */
      region?: string;

      /**
       * The public key to install on the SSH host. Knock generates one if omitted.
       */
      ssh_public_key?: string | null;

      /**
       * The SSH tunnel hostname.
       */
      ssh_tunnel_host?: string | null;

      /**
       * The SSH tunnel port.
       */
      ssh_tunnel_port?: number | null;

      /**
       * The SSH tunnel user.
       */
      ssh_tunnel_username?: string | null;

      /**
       * The database user.
       */
      username?: string;
    }

    /**
     * Settings for connecting to Snowflake.
     */
    export interface SnowflakeConnectionSettingsRequest {
      /**
       * The database to read from.
       */
      database?: string;

      /**
       * The warehouse hostname.
       */
      host?: string;

      /**
       * The connection port.
       */
      port?: number;

      /**
       * The public key to install in Snowflake. Knock generates one if omitted.
       */
      public_key?: string | null;

      /**
       * The database user.
       */
      username?: string;
    }

    /**
     * Settings for connecting to Postgres.
     */
    export interface PostgresConnectionSettingsRequest {
      /**
       * The database to read from.
       */
      database?: string;

      /**
       * The warehouse hostname.
       */
      host?: string;

      /**
       * The Postgres password. Send it again to change the connection.
       */
      password?: string;

      /**
       * The connection port.
       */
      port?: number;

      /**
       * The public key to install on the SSH host. Knock generates one if omitted.
       */
      ssh_public_key?: string | null;

      /**
       * The SSH tunnel hostname.
       */
      ssh_tunnel_host?: string | null;

      /**
       * The SSH tunnel port.
       */
      ssh_tunnel_port?: number | null;

      /**
       * The SSH tunnel user.
       */
      ssh_tunnel_username?: string | null;

      /**
       * The database user.
       */
      username?: string;
    }

    /**
     * Settings for connecting to BigQuery.
     */
    export interface BigQueryConnectionSettingsRequest {
      /**
       * The Google Cloud project ID.
       */
      project_id?: string;

      /**
       * The BigQuery dataset location.
       */
      region?: string;

      /**
       * The Google service account email.
       */
      service_account_email?: string;

      /**
       * The entire Google service account JSON file as a string. Required for new
       * connections, changes to key-based connections, and switching service accounts.
       * Omit it to keep an existing role connection.
       */
      service_account_key?: string;
    }

    /**
     * Settings for connecting to Databricks.
     */
    export interface DatabricksConnectionSettingsRequest {
      /**
       * The catalog to read from.
       */
      catalog?: string;

      /**
       * The service principal client ID.
       */
      client_id?: string;

      /**
       * The Databricks client secret. Send it again to change the connection.
       */
      client_secret?: string;

      /**
       * The warehouse hostname.
       */
      host?: string;

      /**
       * The SQL warehouse HTTP path.
       */
      http_path?: string;

      /**
       * The connection port.
       */
      port?: number;
    }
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
