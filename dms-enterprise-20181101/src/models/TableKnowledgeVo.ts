// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TableKnowledgeVO extends $dara.Model {
  /**
   * @remarks
   * The creation time of the business knowledge. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-10-22 10:00:00
   */
  assetCreatedGmt?: string;
  /**
   * @remarks
   * The business knowledge content of the table.
   * 
   * @example
   * Stores orders and their associated business information
   */
  assetDescription?: string;
  /**
   * @remarks
   * The last modification time of the business knowledge. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-10-22 10:30:00
   */
  assetModifiedGmt?: string;
  /**
   * @remarks
   * The database ID in DMS.
   * 
   * @example
   * 101
   */
  dbId?: number;
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * business_db
   */
  dbName?: string;
  /**
   * @remarks
   * The database type. For example, mysql indicates MySQL.
   * 
   * @example
   * mysql
   */
  dbType?: string;
  /**
   * @remarks
   * The table comment in the CREATE TABLE statement.
   * 
   * @example
   * Order table
   */
  description?: string;
  /**
   * @remarks
   * The environment type of the instance.
   * 
   * @example
   * product
   */
  envType?: string;
  /**
   * @remarks
   * The knowledge popularity level. A value of 0 indicates that no popularity score is available. Values from 1 to 5 indicate popularity levels from low to high.
   * 
   * @example
   * 3
   */
  hotLevel?: number;
  /**
   * @remarks
   * The instance ID in DMS.
   * 
   * @example
   * 10
   */
  instanceId?: number;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * Business database instance
   */
  instanceName?: string;
  /**
   * @remarks
   * The knowledge level. This parameter is used to distinguish the generation, confirmation, and lock statuses of the knowledge. A value greater than 3 indicates the locked status.
   * 
   * @example
   * 5
   */
  level?: number;
  /**
   * @remarks
   * The knowledge status. Valid values:
   * - to_completed: To be supplemented.
   * - to_verify: To be verified.
   * - verified: Verified.
   * - verify_failed: Verification failed.
   * - is_delete: Deleted.
   * - unlocked: Unlocked.
   * - locked: Locked.
   * 
   * @example
   * locked
   */
  levelType?: string;
  /**
   * @remarks
   * Specifies whether the table is a logical table. Valid values:
   * - true: The table is a logical table.
   * - false: The table is a physical table.
   */
  logic?: boolean;
  /**
   * @remarks
   * The number of rows in the table.
   * 
   * @example
   * 10000
   */
  numRows?: number;
  /**
   * @remarks
   * The schema name of the database.
   * 
   * @example
   * business_db
   */
  schemaName?: string;
  /**
   * @remarks
   * The storage capacity of the table. Unit: MB.
   * 
   * @example
   * 128
   */
  size?: number;
  /**
   * @remarks
   * The summary of the business knowledge for the table.
   * 
   * @example
   * Order business data
   */
  summary?: string;
  /**
   * @remarks
   * The table ID in DMS.
   * 
   * @example
   * 1001
   */
  tableId?: number;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * orders
   */
  tableName?: string;
  /**
   * @remarks
   * The business title of the table.
   * 
   * @example
   * Order information
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      assetCreatedGmt: 'AssetCreatedGmt',
      assetDescription: 'AssetDescription',
      assetModifiedGmt: 'AssetModifiedGmt',
      dbId: 'DbId',
      dbName: 'DbName',
      dbType: 'DbType',
      description: 'Description',
      envType: 'EnvType',
      hotLevel: 'HotLevel',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      level: 'Level',
      levelType: 'LevelType',
      logic: 'Logic',
      numRows: 'NumRows',
      schemaName: 'SchemaName',
      size: 'Size',
      summary: 'Summary',
      tableId: 'TableId',
      tableName: 'TableName',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCreatedGmt: 'string',
      assetDescription: 'string',
      assetModifiedGmt: 'string',
      dbId: 'number',
      dbName: 'string',
      dbType: 'string',
      description: 'string',
      envType: 'string',
      hotLevel: 'number',
      instanceId: 'number',
      instanceName: 'string',
      level: 'number',
      levelType: 'string',
      logic: 'boolean',
      numRows: 'number',
      schemaName: 'string',
      size: 'number',
      summary: 'string',
      tableId: 'number',
      tableName: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

