// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackSurfaceBillingStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * The end date for the trend query. The value is a millisecond timestamp that corresponds to 00:00:00 on the specified day. The interval is closed. The default value varies by scenario: yesterday for PostPaidTrendLicense, and today for PostPaidTrendCredits.
   * 
   * @example
   * 1798473600000
   */
  endDate?: number;
  /**
   * @remarks
   * The list of query scenarios. You can specify multiple scenarios at a time. Valid values:
   * - **AssetTotal**: The total number of assets and billable assets.
   * - **PostPaidTrendLicense**: The daily trend of excess usage calculated by asset count.
   * - **PostPaidTrendCredits**: The daily trend of excess usage calculated by credit quota.
   * 
   * This parameter is required.
   */
  scene?: string[];
  /**
   * @remarks
   * The start date for the trend query. The value is a millisecond timestamp that corresponds to 00:00:00 on the specified day. The interval is closed. Default value: 30 days before today. The maximum time span between StartDate and EndDate is 30 days. If the time span exceeds 30 days, the start date is automatically truncated to 30 days before the end date.
   * 
   * @example
   * 1796054400000
   */
  startDate?: number;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      scene: 'Scene',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      scene: { 'type': 'array', 'itemType': 'string' },
      startDate: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.scene)) {
      $dara.Model.validateArray(this.scene);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

