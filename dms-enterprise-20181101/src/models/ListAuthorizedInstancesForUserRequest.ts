// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuthorizedInstancesForUserRequest extends $dara.Model {
  /**
   * @remarks
   * The database type. Valid values:
   * - **MySQL**
   * - **SQLServer**
   * - **PostgreSQL**
   * - **Oracle**
   * - **DRDS**
   * - **OceanBase**
   * - **Mongo**
   * - **Redis**
   * 
   * @example
   * MySQL
   */
  dbType?: string;
  /**
   * @remarks
   * The environment type. Valid values:
   * - **product**: Production environment.
   * - **dev**: Development environment.
   * - **pre**: Staging environment.
   * - **test**: Test environment.
   * - **sit**: SIT environment.
   * - **uat**: UAT environment.
   * - **pet**: Stress testing environment.
   * - **stag**: STAG environment.
   * 
   * @example
   * product
   */
  envType?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The search keyword.
   * 
   * @example
   * policy_test
   */
  searchKey?: string;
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
   * The user ID. You can call the [GetUser](https://help.aliyun.com/document_detail/465816.html) operation to obtain the value of this parameter.
   * > Required when the IdentityType parameter is set to USER.
   * 
   * This parameter is required.
   * 
   * @example
   * 51****
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      dbType: 'DbType',
      envType: 'EnvType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      searchKey: 'SearchKey',
      tid: 'Tid',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbType: 'string',
      envType: 'string',
      pageNumber: 'string',
      pageSize: 'string',
      searchKey: 'string',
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

