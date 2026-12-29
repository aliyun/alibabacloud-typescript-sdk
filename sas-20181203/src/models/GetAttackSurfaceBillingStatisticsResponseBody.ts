// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackSurfaceBillingStatisticsResponseBodyStatisticsAssetTotal extends $dara.Model {
  /**
   * @remarks
   * The total number of billable assets on the current day.
   * 
   * @example
   * 20
   */
  billableAssetCount?: number;
  /**
   * @remarks
   * The billing date, which is the current day. The format is yyyy-MM-dd.
   * 
   * @example
   * 2026-12-29
   */
  billingDate?: string;
  /**
   * @remarks
   * The asset quota included in the purchased plan.
   * 
   * @example
   * 100
   */
  purchasedAssetCount?: number;
  static names(): { [key: string]: string } {
    return {
      billableAssetCount: 'BillableAssetCount',
      billingDate: 'BillingDate',
      purchasedAssetCount: 'PurchasedAssetCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billableAssetCount: 'number',
      billingDate: 'string',
      purchasedAssetCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceBillingStatisticsResponseBodyStatisticsPostPaidTrendPoints extends $dara.Model {
  /**
   * @remarks
   * The usage count on the current day. If the scenario is PostPaidTrendLicense, the value is the number of assets that exceed the purchased quota on the current day (for member accounts in a resource directory, the value is the number of valid billable transactions on the current day). If the scenario is PostPaidTrendCredits, the value is the billed credits on the current day.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The millisecond timestamp that corresponds to 00:00:00 on the date of the trend point.
   * 
   * @example
   * 1798473600000
   */
  timestamp?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      timestamp: 'Timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      timestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceBillingStatisticsResponseBodyStatisticsPostPaidTrend extends $dara.Model {
  /**
   * @remarks
   * The actual end date when the trend takes effect. The value is a millisecond timestamp that corresponds to 00:00:00 on the specified day.
   * 
   * @example
   * 1798473600000
   */
  endDate?: number;
  /**
   * @remarks
   * The list of daily usage trend points. One point is generated for each day within the start and end dates, sorted in ascending order by date.
   */
  points?: GetAttackSurfaceBillingStatisticsResponseBodyStatisticsPostPaidTrendPoints[];
  /**
   * @remarks
   * The actual start date when the trend takes effect. The value is a millisecond timestamp that corresponds to 00:00:00 on the specified day. If the start date is not specified or the time span exceeds the limit, the actual truncated start date is returned.
   * 
   * @example
   * 1796054400000
   */
  startDate?: number;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      points: 'Points',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      points: { 'type': 'array', 'itemType': GetAttackSurfaceBillingStatisticsResponseBodyStatisticsPostPaidTrendPoints },
      startDate: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.points)) {
      $dara.Model.validateArray(this.points);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceBillingStatisticsResponseBodyStatistics extends $dara.Model {
  /**
   * @remarks
   * The statistics information on the total number of assets. This parameter is returned only when the scenario is AssetTotal.
   */
  assetTotal?: GetAttackSurfaceBillingStatisticsResponseBodyStatisticsAssetTotal;
  /**
   * @remarks
   * The daily trend of excess usage. This parameter is returned only when the scenario is PostPaidTrendLicense or PostPaidTrendCredits.
   */
  postPaidTrend?: GetAttackSurfaceBillingStatisticsResponseBodyStatisticsPostPaidTrend;
  /**
   * @remarks
   * The query scenario corresponding to the statistics result. Valid values:
   * - **AssetTotal**: The total number of assets and billable assets.
   * - **PostPaidTrendLicense**: The daily trend of excess usage calculated by asset count.
   * - **PostPaidTrendCredits**: The daily trend of excess usage calculated by credit quota.
   * 
   * @example
   * AssetTotal
   */
  scene?: string;
  static names(): { [key: string]: string } {
    return {
      assetTotal: 'AssetTotal',
      postPaidTrend: 'PostPaidTrend',
      scene: 'Scene',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetTotal: GetAttackSurfaceBillingStatisticsResponseBodyStatisticsAssetTotal,
      postPaidTrend: GetAttackSurfaceBillingStatisticsResponseBodyStatisticsPostPaidTrend,
      scene: 'string',
    };
  }

  validate() {
    if(this.assetTotal && typeof (this.assetTotal as any).validate === 'function') {
      (this.assetTotal as any).validate();
    }
    if(this.postPaidTrend && typeof (this.postPaidTrend as any).validate === 'function') {
      (this.postPaidTrend as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceBillingStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  /**
   * @remarks
   * The list of billing statistics results. Each element corresponds to a query scenario in the request.
   */
  statistics?: GetAttackSurfaceBillingStatisticsResponseBodyStatistics[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      statistics: 'Statistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      statistics: { 'type': 'array', 'itemType': GetAttackSurfaceBillingStatisticsResponseBodyStatistics },
    };
  }

  validate() {
    if(Array.isArray(this.statistics)) {
      $dara.Model.validateArray(this.statistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

