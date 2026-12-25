// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ColumnKnowledgeVO extends $dara.Model {
  /**
   * @remarks
   * The business knowledge content of the column.
   * 
   * @example
   * Uniquely identifies an order
   */
  assetDescription?: string;
  /**
   * @remarks
   * The last modification time of the business knowledge, in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2026-10-22 10:30:00
   */
  assetModifiedGmt?: string;
  /**
   * @remarks
   * Specifies whether the column is auto-incremented. Valid values:
   * - true: The column is auto-incremented.
   * - false: The column is not auto-incremented.
   */
  autoIncrement?: boolean;
  /**
   * @remarks
   * The ID of the column in DMS.
   * 
   * @example
   * 10001
   */
  columnId?: number;
  /**
   * @remarks
   * The key type of the column. Valid values:
   * - PRIMARY: Primary key.
   * - UNIQUE: Unique key.
   * - INDEX: Index column.
   * - FOREIGN: Foreign key.
   * If the column has multiple key attributes, the value is returned based on the preceding priority order.
   * 
   * @example
   * PRIMARY
   */
  columnKeyType?: string;
  /**
   * @remarks
   * The name of the column.
   * 
   * @example
   * order_id
   */
  columnName?: string;
  /**
   * @remarks
   * The data type of the column, including the length or precision of the type.
   * 
   * @example
   * bigint
   */
  columnType?: string;
  /**
   * @remarks
   * The column comment in the table creation statement.
   * 
   * @example
   * Order number
   */
  description?: string;
  /**
   * @remarks
   * The knowledge popularity level. A value of 0 indicates no popularity score. Values from 1 to 5 indicate popularity levels from low to high.
   * 
   * @example
   * 3
   */
  hotLevel?: number;
  /**
   * @remarks
   * The knowledge level. This level is used to distinguish the generation, confirmation, and lock statuses of the knowledge. A value greater than 3 indicates the locked status.
   * 
   * @example
   * 5
   */
  level?: number;
  /**
   * @remarks
   * The knowledge status. Valid values:
   * - to_completed: Pending completion.
   * - to_verify: Pending verification.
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
   * Specifies whether the column allows null values. Valid values:
   * - true: Null values are allowed.
   * - false: Null values are not allowed.
   */
  nullable?: boolean;
  /**
   * @remarks
   * Specifies whether the current user has plaintext access permissions for the column. Valid values:
   * - true: Plaintext access is allowed.
   * - false: Plaintext access is not allowed.
   */
  plain?: boolean;
  /**
   * @remarks
   * The ordinal position of the column in the table definition.
   * 
   * @example
   * 1
   */
  position?: number;
  /**
   * @remarks
   * The security level of the column. Valid values:
   * - UNKNOWN: Unknown.
   * - INNER: Internal.
   * - SENSITIVE: Sensitive.
   * - CONFIDENTIAL: Confidential.
   * 
   * @example
   * INNER
   */
  securityLevel?: string;
  /**
   * @remarks
   * The ID of the table in DMS.
   * 
   * @example
   * 1001
   */
  tableId?: number;
  /**
   * @remarks
   * The Chinese business name of the column.
   * 
   * @example
   * Order number
   */
  title?: string;
  /**
   * @remarks
   * The sensitivity level identifier of the column configured by the tenant.
   * 
   * @example
   * S1
   */
  userSensitivityLevel?: string;
  static names(): { [key: string]: string } {
    return {
      assetDescription: 'AssetDescription',
      assetModifiedGmt: 'AssetModifiedGmt',
      autoIncrement: 'AutoIncrement',
      columnId: 'ColumnId',
      columnKeyType: 'ColumnKeyType',
      columnName: 'ColumnName',
      columnType: 'ColumnType',
      description: 'Description',
      hotLevel: 'HotLevel',
      level: 'Level',
      levelType: 'LevelType',
      nullable: 'Nullable',
      plain: 'Plain',
      position: 'Position',
      securityLevel: 'SecurityLevel',
      tableId: 'TableId',
      title: 'Title',
      userSensitivityLevel: 'UserSensitivityLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetDescription: 'string',
      assetModifiedGmt: 'string',
      autoIncrement: 'boolean',
      columnId: 'number',
      columnKeyType: 'string',
      columnName: 'string',
      columnType: 'string',
      description: 'string',
      hotLevel: 'number',
      level: 'number',
      levelType: 'string',
      nullable: 'boolean',
      plain: 'boolean',
      position: 'number',
      securityLevel: 'string',
      tableId: 'number',
      title: 'string',
      userSensitivityLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

