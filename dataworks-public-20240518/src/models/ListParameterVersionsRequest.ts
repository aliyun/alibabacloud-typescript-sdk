// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListParameterVersionsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the parameter whose version records you want to query. You can obtain the ID from the `PagingInfo.Parameters[].Id` field in the response of the [ListParameters](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameters) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The sort order by version number. Valid values:
   * - `Version Desc`: descending order.
   * - `Version Asc`: ascending order.
   * If you omit this parameter or specify only `Version`, the versions are sorted in descending order.
   * 
   * @example
   * Version Desc
   */
  sortBy?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      sortBy: 'SortBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      sortBy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

