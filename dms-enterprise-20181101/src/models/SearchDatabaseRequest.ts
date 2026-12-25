// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the database. For valid values, see [DbType parameter description](https://help.aliyun.com/document_detail/198106.html).
   * 
   * @example
   * MYSQL
   */
  dbType?: string;
  /**
   * @remarks
   * The environment type of the database. For more information, see [Instance environments](https://help.aliyun.com/document_detail/163309.html).
   * 
   * @example
   * test
   */
  envType?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The Alibaba Cloud account UID of the user who actually calls the API operation.
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The keyword used to search for database names.
   * 
   * @example
   * testdb
   */
  searchKey?: string;
  /**
   * @remarks
   * The permission scope. Valid values:
   * - **HAS_PERMSSION**: Databases on which you have permissions.
   * - **OWNER**: Databases that you own.
   * - **MY_FOCUS**: Databases that you follow.
   * - **UNKNOWN**: No limit.
   * 
   * @example
   * HAS_PERMSSION
   */
  searchRange?: string;
  /**
   * @remarks
   * The search target. Valid values:
   * - **DB**: No limit. Physical and logical databases are not distinguished.
   * - **SINGLE_DB**: Physical databases.
   * - **LOGIC_DB**: Logical databases.
   * 
   * @example
   * SINGLE_DB
   */
  searchTarget?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      dbType: 'DbType',
      envType: 'EnvType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      realLoginUserUid: 'RealLoginUserUid',
      searchKey: 'SearchKey',
      searchRange: 'SearchRange',
      searchTarget: 'SearchTarget',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbType: 'string',
      envType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      realLoginUserUid: 'string',
      searchKey: 'string',
      searchRange: 'string',
      searchTarget: 'string',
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

