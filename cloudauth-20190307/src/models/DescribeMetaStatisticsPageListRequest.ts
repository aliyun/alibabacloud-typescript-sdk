// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMetaStatisticsPageListRequest extends $dara.Model {
  /**
   * @remarks
   * The product API. Valid values:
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
   * This parameter is required.
   * 
   * @example
   * ID_PERIOD
   */
  api?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  currentPage?: number;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp.
   * 
   * This parameter is required.
   * 
   * @example
   * 1737561599999
   */
  endDate?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time of the query. The timestamp is in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1760112000000
   */
  startDate?: number;
  static names(): { [key: string]: string } {
    return {
      api: 'Api',
      currentPage: 'CurrentPage',
      endDate: 'EndDate',
      pageSize: 'PageSize',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      api: 'string',
      currentPage: 'number',
      endDate: 'number',
      pageSize: 'number',
      startDate: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

