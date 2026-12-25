// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCategoryMountedTablesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The depth of the current mount directory.
   * 
   * @example
   * 1
   */
  categoryDepth?: number;
  /**
   * @remarks
   * The ID of the current mount directory.
   * 
   * @example
   * FC-0F46B2A2E4FA22AF
   */
  categoryId?: number;
  /**
   * @remarks
   * The name of the current mount directory.
   * 
   * @example
   * Sample category
   */
  categoryName?: string;
  /**
   * @remarks
   * The full path from the root of the directory tree to the current mount directory, such as CTO Line/Supply Chain/Inventory Management.
   * 
   * @example
   * CTO/Data
   */
  categoryPath?: string;
  /**
   * @remarks
   * The database ID.
   * 
   * @example
   * 29697XXX
   */
  dbId?: number;
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * fruit_shop
   */
  dbName?: string;
  /**
   * @remarks
   * The table description.
   * 
   * @example
   * Test
   */
  description?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * 291XXX
   */
  instanceId?: number;
  /**
   * @remarks
   * The instance alias.
   * 
   * @example
   * ros-fvt-pre-821ce
   */
  instanceName?: string;
  /**
   * @remarks
   * The schema name.
   * 
   * @example
   * as_task_engine
   */
  schemaName?: string;
  /**
   * @remarks
   * The table ID.
   * 
   * @example
   * 1760934XXX
   */
  tableId?: number;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * tab_add_teacher_record
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      categoryDepth: 'CategoryDepth',
      categoryId: 'CategoryId',
      categoryName: 'CategoryName',
      categoryPath: 'CategoryPath',
      dbId: 'DbId',
      dbName: 'DbName',
      description: 'Description',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      schemaName: 'SchemaName',
      tableId: 'TableId',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryDepth: 'number',
      categoryId: 'number',
      categoryName: 'string',
      categoryPath: 'string',
      dbId: 'number',
      dbName: 'string',
      description: 'string',
      instanceId: 'number',
      instanceName: 'string',
      schemaName: 'string',
      tableId: 'number',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCategoryMountedTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of mounted tables under the directory, including the current mount path.
   */
  data?: ListCategoryMountedTablesResponseBodyData[];
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of tables that meet the query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListCategoryMountedTablesResponseBodyData },
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

