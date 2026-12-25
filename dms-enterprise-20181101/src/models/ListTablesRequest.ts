// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTablesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the physical database. You can obtain this ID by calling [ListDatabases](https://help.aliyun.com/document_detail/141873.html) or [SearchDatabase](https://help.aliyun.com/document_detail/141876.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 1860****
   */
  databaseId?: string;
  /**
   * @remarks
   * The number of the page to return.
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
   * The ID of the user that calls the API.
   * 
   * @example
   * 1234
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * Specifies whether to return the globally unique identifier (GUID) of the table. Valid values:
   * 
   * - **true**: Returns the GUID of the table.
   * 
   * - **false**: Does not return the GUID of the table.
   * 
   * @example
   * true
   */
  returnGuid?: boolean;
  /**
   * @remarks
   * The keyword for a fuzzy search on table names.
   * 
   * @example
   * test
   */
  searchName?: string;
  /**
   * @remarks
   * The tenant ID. You can obtain this ID by calling [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      databaseId: 'DatabaseId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      realLoginUserUid: 'RealLoginUserUid',
      returnGuid: 'ReturnGuid',
      searchName: 'SearchName',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      databaseId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      realLoginUserUid: 'string',
      returnGuid: 'boolean',
      searchName: 'string',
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

