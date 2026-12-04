// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBInstanceConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can use the client to generate the token. The token must be unique across different requests and can be up to 64 ASCII characters in length. The token cannot contain non-ASCII characters.
   * 
   * @example
   * 6000170000591aed949d0f****
   */
  clientToken?: string;
  /**
   * @remarks
   * The name of the configuration item to be modified. This parameter must be used together with the ConfigValue parameter.
   * <details>
   * <summary>Configuration items for ApsaraDB RDS for PostgreSQL</summary>
   * 
   * - **pgbouncer**: modifies the PgBouncer feature.
   * - **encryptionKey**: modifies the cloud disk encryption feature.
   * - **duckdb_create_databases**: configures databases on the primary instance as DuckDB column store databases in batches.
   * - **duckdb_prepare_dependency**: configures the primary instance with one click so that its parameters and minor engine version meet the [prerequisites](https://help.aliyun.com/document_detail/2977241.html) for creating a DuckDB-based analytical instance. If read-only instances have been created for the primary instance, the read-only instances are also modified in synchronization.
   * - **enable_db_visible_by_connect_rls**: enables CONNECT RLS to control database visibility for the instance.
   * - **set_db_visible_by_connect_rls**: enables CONNECT RLS to control database visibility for a database. This parameter can be invoked only after CONNECT RLS is enabled for the instance.
   * 
   * </details>
   * 
   * <details>
   * <summary>Configuration items for ApsaraDB RDS for SQL Server</summary>
   * 
   * <props="intl">
   * 
   * - **clear_errorlog**: clears error logs.
   * - **encryptionKey**: modifies the cloud disk encryption feature. This feature is not supported for serverless instances and the shared instance type.
   * 
   * 
   * 
   * <props="china">
   * 
   * 
   * - **backup_recovery_model**: enables the simple recovery model. Only Basic Edition instances support this feature. **This feature does not support shutdown after it is enabled**.
   * - **clear_errorlog**: clears error logs.
   * - **encryptionKey**: modifies the cloud disk encryption feature. This feature is not supported for serverless instances and the shared instance type.
   * 
   * 
   * </details>
   * 
   * This parameter is required.
   * 
   * @example
   * pgbouncer
   */
  configName?: string;
  /**
   * @remarks
   * The value of the configuration item to be modified. This parameter must be used together with the ConfigName parameter.
   * 
   * <details>
   * <summary>Values of configuration items for ApsaraDB RDS for PostgreSQL</summary>
   * 
   * - PgBouncer feature: **true** (enable) and **false** (disable).
   * - Cloud disk encryption feature:
   *   - **ServiceKey**: uses an automatically service key, which is the default service customer master key (CMK) managed by ApsaraDB RDS, to enable cloud disk encryption.
   *   - **<Key>**: uses a custom key to enable cloud disk encryption or replace the current key. Example: `494c98ce-f2b5-48ab-96ab-36c986b6****`.
   *   - **disabled**: disables cloud disk encryption.
   * - One-click repair of prerequisites for creating a DuckDB-based analytical instance: **duckdb_prepare_dependency**.
   * - Batch configuration of databases on the primary instance as DuckDB column store databases. The value is a JSON string. Example: `{"dbNames": "db1,db2,db3", "accountName": "yourSuperAccountName"}`. Parameters:
   *   - **dbNames**: the names of the databases to be converted to DuckDB column store databases. Separate multiple database names with commas (,).
   *   - **accountName**: the privileged account. You need to configure only one privileged account.
   * - Enable CONNECT RLS to control database visibility for the instance: **true** (enable).
   * - Enable CONNECT RLS to control database visibility for a database: the **names of the databases** controlled by CONNECT RLS. Separate multiple database names with commas (,). Example: **testdb1,testdb2**. When a client connects to a database for which CONNECT RLS is enabled, the database list is correctly displayed based on whether the client has the CONNECT permission on other databases.
   * </details>
   * <details>
   * <summary>Values of configuration items for ApsaraDB RDS for SQL Server</summary>
   * 
   * <props="intl">
   * 
   * - Error log cleanup feature: **1** (confirm cleanup).
   * - Cloud disk encryption feature (**this feature cannot be disabled after it is enabled**):
   *   - **serviceKey**: uses an automatically service key, which is the default service CMK managed by ApsaraDB RDS, to enable cloud disk encryption.
   *   - **<Key>**: uses a custom key to enable cloud disk encryption or replace the current key. Example: `494c98ce-f2b5-48ab-96ab-36c986b6****`.
   * 
   * 
   * 
   * 
   * <props="china">
   * 
   * - Simple recovery model feature: **simple** (enable simple recovery).
   * - Error log cleanup feature: **1** (confirm cleanup).
   * - Cloud disk encryption feature (**this feature cannot be disabled after it is enabled**):
   *   - **serviceKey**: uses an automatically service key, which is the default service CMK managed by ApsaraDB RDS, to enable cloud disk encryption.
   *   - **<Key>**: uses a custom key to enable cloud disk encryption or replace the current key. Example: `494c98ce-f2b5-48ab-96ab-36c986b6****`.
   * 
   * 
   * 
   * </details>
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  configValue?: string;
  /**
   * @remarks
   * The instance ID. You can call the DescribeDBInstances operation to query the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pgm-2ze****
   */
  DBInstanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The resource group ID. You can call the DescribeDBInstanceAttribute operation to query the ID.
   * 
   * @example
   * rg-bp67acfmxazb4p****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The time when the modification is executed. Perform the specification change during off-peak hours. Specify the time in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss</i>Z format. The time must be in UTC.
   * 
   * @example
   * 2025-05-06T09:24:00Z
   */
  switchTime?: string;
  /**
   * @remarks
   * The switching time. Valid values:
   * - **Immediate**: takes effect immediately.
   * - **MaintainTime**: takes effect within the maintenance window. You can call the ModifyDBInstanceMaintainTime operation to modify the maintenance window.
   * 
   * @example
   * Immediate
   */
  switchTimeMode?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      configName: 'ConfigName',
      configValue: 'ConfigValue',
      DBInstanceId: 'DBInstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      switchTime: 'SwitchTime',
      switchTimeMode: 'SwitchTimeMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      configName: 'string',
      configValue: 'string',
      DBInstanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      switchTime: 'string',
      switchTimeMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

