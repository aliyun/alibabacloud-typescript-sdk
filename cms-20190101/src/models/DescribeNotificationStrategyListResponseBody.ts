// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NotificationStrategy } from "./NotificationStrategy";


export class DescribeNotificationStrategyListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of notification policies returned for the current query.
   */
  dataList?: NotificationStrategy[];
  /**
   * @remarks
   * The page number of the returned results.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The maximum number of records returned for the current request.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12B3CD4E-5F67-4AB8-B9C0-1D2EF3456789
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the query conditions. This parameter is optional and is not returned by default.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      dataList: 'DataList',
      page: 'Page',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataList: { 'type': 'array', 'itemType': NotificationStrategy },
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataList)) {
      $dara.Model.validateArray(this.dataList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

