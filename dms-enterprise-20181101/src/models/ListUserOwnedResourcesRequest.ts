// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserOwnedResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * db_name
   */
  databaseName?: string;
  /**
   * @remarks
   * The database type. For valid values, see [DbType parameter description](https://help.aliyun.com/document_detail/198106.html).
   * 
   * @example
   * MySQL
   */
  dbType?: string;
  /**
   * @remarks
   * The environment type. Valid values:
   * - **product**: production environment
   * - **dev**: development environment
   * - **pre**: staging environment
   * - **test**: test environment
   * - **sit**: SIT environment
   * - **uat**: UAT environment
   * - **pet**: stress testing environment
   * - **stag**: STAG environment
   * 
   * @example
   * product
   */
  envType?: string;
  /**
   * @remarks
   * Specifies whether the database is a logical database. Valid values:
   * - **true**: logical database
   * - **false**: physical database
   * 
   * @example
   * false
   */
  logic?: boolean;
  /**
   * @remarks
   * The owner type. Valid values:
   * - INSTANCE: instance owner
   * - DATABASE: physical database owner
   * - TABLE: physical table owner
   * 
   * This parameter is required.
   * 
   * @example
   * INSTANCE
   */
  ownerType?: string;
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
   * The tenant ID.
   * > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The user ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      databaseName: 'DatabaseName',
      dbType: 'DbType',
      envType: 'EnvType',
      logic: 'Logic',
      ownerType: 'OwnerType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      tid: 'Tid',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseName: 'string',
      dbType: 'string',
      envType: 'string',
      logic: 'boolean',
      ownerType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      tid: 'number',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

