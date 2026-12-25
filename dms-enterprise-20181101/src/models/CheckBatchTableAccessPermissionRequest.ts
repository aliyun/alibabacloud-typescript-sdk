// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckBatchTableAccessPermissionRequest extends $dara.Model {
  /**
   * @remarks
   * The database ID. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the physical database ID, or call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the logical database ID. > The value of DatabaseId is the same as the value of DbId.
   * 
   * This parameter is required.
   * 
   * @example
   * 43XXX
   */
  dbId?: number;
  /**
   * @remarks
   * Specifies whether the database is a logical database. Valid values:
   * - true: Logical database.
   * - false: Physical database.
   * 
   * @example
   * false
   */
  logic?: boolean;
  /**
   * @remarks
   * The type of permission to be checked.
   * 
   * This parameter is required.
   * 
   * @example
   * QUERY
   */
  permissionType?: string;
  /**
   * @remarks
   * The table names.
   * 
   * This parameter is required.
   */
  tableNameList?: string[];
  /**
   * @remarks
   * The tenant ID. > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      logic: 'Logic',
      permissionType: 'PermissionType',
      tableNameList: 'TableNameList',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'number',
      logic: 'boolean',
      permissionType: 'string',
      tableNameList: { 'type': 'array', 'itemType': 'string' },
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tableNameList)) {
      $dara.Model.validateArray(this.tableNameList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

