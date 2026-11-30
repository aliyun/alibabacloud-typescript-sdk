// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetaStatisticsPageListResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The API.
   * 
   * @example
   * ID_PERIOD
   */
  api?: string;
  /**
   * @remarks
   * The name of the API. Valid values:
   * - **ID_CARD_2_META**: Two-element verification for ID cards.
   * - **ID_PERIOD**: Validity period verification for ID cards.
   * - **MOBILE_ONLINE_LENGTH**: Mobile number in-network duration.
   * - **MOBILE_ONLINE_STATUS**: Mobile number in-network status.
   * - **MOBILE_3_META_SIMPLE**: Simplified three-element verification for mobile numbers.
   * - **MOBILE_3_META**: Detailed three-element verification for mobile numbers.
   * - **MOBILE_2_META**: Two-element verification for mobile numbers.
   * - **BANK_CARD_N_META**: Detailed verification for bank cards.
   * - **MOBILE_DETECT**: Mobile number detection.
   * - **VEHICLE_N_META**: Enhanced element verification for vehicles.
   * - **VEHICLE_PENTA_INFO**: Five-element information recognition for vehicles.
   * - **VEHICLE_LICENSE_INFO**: Vehicle information recognition.
   * - **VEHICLE_INSURE_DATE**: Vehicle insurance date query.
   * - **VEHICLE_CHECK**: Element verification for vehicles.
   * 
   * @example
   * Enhanced element verification for vehicles
   */
  apiName?: string;
  /**
   * @remarks
   * The number of hits (billable).
   * 
   * @example
   * 10
   */
  billCount?: number;
  /**
   * @remarks
   * The hit rate (%).
   * 
   * @example
   * 80
   */
  billRate?: string;
  /**
   * @remarks
   * The number of successful mobile number queries (specific to mobile number detection).
   * 
   * @example
   * 1
   */
  chargeCount?: number;
  /**
   * @remarks
   * The date. Format: M/d (month/day). For example, 11/8 indicates November 8.
   * 
   * @example
   * 11/8
   */
  date?: string;
  /**
   * @remarks
   * The name of the Internet service provider (ISP). Valid values:
   * - **CMCC**: China Mobile.
   * - **CUCC**: China Unicom.
   * - **CTCC**: China Telecom.
   * 
   * @example
   * CMCC
   */
  ispName?: string;
  /**
   * @remarks
   * The number of calls that return no educational background information.
   * 
   * @example
   * 12
   */
  noRecordCount?: number;
  /**
   * @remarks
   * The number of successful authentications.
   * 
   * @example
   * 21
   */
  passedCount?: number;
  /**
   * @remarks
   * The authentication pass rate (%).
   * 
   * @example
   * 80
   */
  passedRate?: string;
  /**
   * @remarks
   * The number of successful requests.
   * 
   * @example
   * 1
   */
  successCount?: number;
  /**
   * @remarks
   * The call success rate (%).
   * 
   * @example
   * 100
   */
  successRate?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 4
   */
  totalCount?: number;
  /**
   * @remarks
   * The number of failed calls.
   * 
   * @example
   * 2
   */
  unpassedCount?: number;
  static names(): { [key: string]: string } {
    return {
      api: 'Api',
      apiName: 'ApiName',
      billCount: 'BillCount',
      billRate: 'BillRate',
      chargeCount: 'ChargeCount',
      date: 'Date',
      ispName: 'IspName',
      noRecordCount: 'NoRecordCount',
      passedCount: 'PassedCount',
      passedRate: 'PassedRate',
      successCount: 'SuccessCount',
      successRate: 'SuccessRate',
      totalCount: 'TotalCount',
      unpassedCount: 'UnpassedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      api: 'string',
      apiName: 'string',
      billCount: 'number',
      billRate: 'string',
      chargeCount: 'number',
      date: 'string',
      ispName: 'string',
      noRecordCount: 'number',
      passedCount: 'number',
      passedRate: 'string',
      successCount: 'number',
      successRate: 'string',
      totalCount: 'number',
      unpassedCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMetaStatisticsPageListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 3
   */
  currentPage?: number;
  /**
   * @remarks
   * The paginated list data.
   */
  items?: DescribeMetaStatisticsPageListResponseBodyItems[];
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
   * The ID of the request.
   * 
   * @example
   * C379C9E4-4DA0-5D0B-821B-25E2B8693D48
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 7
   */
  totalCount?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPage?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      totalPage: 'TotalPage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': DescribeMetaStatisticsPageListResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
      totalPage: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

