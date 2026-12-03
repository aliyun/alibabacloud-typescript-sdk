// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentUsageOverviewResponseBodyDataSeries extends $dara.Model {
  /**
   * @remarks
   * The settled usage for the grouping item on the specified day, measured in Credits.
   * 
   * @example
   * 48.5
   */
  credits?: string;
  /**
   * @remarks
   * The date to which the usage belongs in YYYY-MM-DD format.
   * 
   * @example
   * 2026-12-02
   */
  day?: string;
  /**
   * @remarks
   * The grouping item. The value is determined by GroupBy. For example, when grouped by source, chat indicates a regular conversation.
   * 
   * @example
   * chat
   */
  key?: string;
  static names(): { [key: string]: string } {
    return {
      credits: 'Credits',
      day: 'Day',
      key: 'Key',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credits: 'string',
      day: 'string',
      key: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentUsageOverviewResponseBodyDataTotals extends $dara.Model {
  /**
   * @remarks
   * The free quota deducted for the specified month, measured in Credits.
   * 
   * @example
   * 162.4
   */
  free?: string;
  /**
   * @remarks
   * The settled plan-included usage for the specified month, measured in Credits.
   * 
   * @example
   * 0.0
   */
  included?: string;
  /**
   * @remarks
   * The settled pay-as-you-go usage for the specified month, measured in Credits.
   * 
   * @example
   * 86.4
   */
  postpay?: string;
  static names(): { [key: string]: string } {
    return {
      free: 'Free',
      included: 'Included',
      postpay: 'Postpay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      free: 'string',
      included: 'string',
      postpay: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentUsageOverviewResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The grouping dimension for usage trends. Valid values: source (source), model (model), or usage_type (usage type).
   * 
   * @example
   * source
   */
  groupBy?: string;
  /**
   * @remarks
   * The month to which the usage belongs in YYYY-MM format.
   * 
   * @example
   * 2026-12
   */
  month?: string;
  /**
   * @remarks
   * The usage records grouped by day and the specified dimension.
   */
  series?: GetAgentUsageOverviewResponseBodyDataSeries[];
  /**
   * @remarks
   * The sum of free, pay-as-you-go, and plan-included usage for the specified month, measured in Credits.
   * 
   * @example
   * 248.8
   */
  totalCredits?: string;
  /**
   * @remarks
   * The Credits aggregated by usage type for the specified month.
   */
  totals?: GetAgentUsageOverviewResponseBodyDataTotals;
  static names(): { [key: string]: string } {
    return {
      groupBy: 'GroupBy',
      month: 'Month',
      series: 'Series',
      totalCredits: 'TotalCredits',
      totals: 'Totals',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupBy: 'string',
      month: 'string',
      series: { 'type': 'array', 'itemType': GetAgentUsageOverviewResponseBodyDataSeries },
      totalCredits: 'string',
      totals: GetAgentUsageOverviewResponseBodyDataTotals,
    };
  }

  validate() {
    if(Array.isArray(this.series)) {
      $dara.Model.validateArray(this.series);
    }
    if(this.totals && typeof (this.totals as any).validate === 'function') {
      (this.totals as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentUsageOverviewResponseBody extends $dara.Model {
  /**
   * @remarks
   * The total settled Credit usage and daily trends for the specified month. Credit values are returned as strings with one decimal place.
   */
  data?: GetAgentUsageOverviewResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 20B57C06-AB61-4A87-9F43-D3AD4399319F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetAgentUsageOverviewResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

