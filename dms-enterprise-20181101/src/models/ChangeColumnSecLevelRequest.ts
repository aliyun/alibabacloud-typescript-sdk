// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeColumnSecLevelRequest extends $dara.Model {
  /**
   * @remarks
   * The column name. You can call the [ListSensitiveColumns](https://help.aliyun.com/document_detail/188103.html) operation to obtain the value of this parameter.
   * > You can also call the [ListColumns](https://help.aliyun.com/document_detail/141870.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * test_column
   */
  columnName?: string;
  /**
   * @remarks
   * The database ID. You can call the [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * > You can also call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the DatabaseId value of a physical database, or call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the DatabaseId value of a logical database.
   * 
   * This parameter is required.
   * 
   * @example
   * 325
   */
  dbId?: number;
  /**
   * @remarks
   * Specifies whether the database is a logical database. Valid values:
   * - true: physical database
   * - false: logical database
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  isLogic?: boolean;
  /**
   * @remarks
   * The new sensitivity level of the column. Valid values:
   * 
   * - INNER: low sensitivity
   * - SENSITIVE: medium sensitivity
   * - CONFIDENTIAL: high sensitivity
   * 
   * This parameter is required.
   * 
   * @example
   * SENSITIVE
   */
  newLevel?: string;
  /**
   * @remarks
   * The database name. You can call the [ListSensitiveColumns](https://help.aliyun.com/document_detail/188103.html) operation to obtain the value of this parameter.
   * 
   * - You can also call the [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * - You can also call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the SchemaName value of a physical database, or call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the SchemaName value of a logical database.
   * 
   * This parameter is required.
   * 
   * @example
   * test_schema
   */
  schemaName?: string;
  /**
   * @remarks
   * The table name. You can call the [ListSensitiveColumns](https://help.aliyun.com/document_detail/188103.html) operation to obtain the value of this parameter.
   * > You can also call the [ListTables](https://help.aliyun.com/document_detail/141878.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * test_table
   */
  tableName?: string;
  /**
   * @remarks
   * The tenant ID.
   * > Move the pointer over the profile picture in the upper-right corner of the console to view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 43253
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      columnName: 'ColumnName',
      dbId: 'DbId',
      isLogic: 'IsLogic',
      newLevel: 'NewLevel',
      schemaName: 'SchemaName',
      tableName: 'TableName',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnName: 'string',
      dbId: 'number',
      isLogic: 'boolean',
      newLevel: 'string',
      schemaName: 'string',
      tableName: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

