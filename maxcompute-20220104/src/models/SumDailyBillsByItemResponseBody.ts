// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SumDailyBillsByItemResponseBodyDataItemSummaryBillsDailySumBillsItemBills extends $dara.Model {
  /**
   * @remarks
   * The cost.
   * 
   * @example
   * 433
   */
  cost?: string;
  /**
   * @remarks
   * The currency.
   * 
   * @example
   * RMB
   */
  currency?: string;
  /**
   * @remarks
   * The value is empty.
   * 
   * @example
   * empty
   */
  itemName?: string;
  /**
   * @remarks
   * The percentage of the cost in the current total cost. The value does not include the percent sign.
   * 
   * @example
   * 60
   */
  percentage?: number;
  static names(): { [key: string]: string } {
    return {
      cost: 'cost',
      currency: 'currency',
      itemName: 'itemName',
      percentage: 'percentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cost: 'string',
      currency: 'string',
      itemName: 'string',
      percentage: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SumDailyBillsByItemResponseBodyDataItemSummaryBillsDailySumBills extends $dara.Model {
  /**
   * @remarks
   * The cost information.
   * 
   * @example
   * 31
   */
  cost?: string;
  /**
   * @remarks
   * The currency.
   * 
   * @example
   * RMB
   */
  currency?: string;
  /**
   * @remarks
   * The statistics date. The format is yyyyMMdd.
   * 
   * @example
   * 20260409
   */
  dateTime?: string;
  /**
   * @remarks
   * The list of billable items.
   */
  itemBills?: SumDailyBillsByItemResponseBodyDataItemSummaryBillsDailySumBillsItemBills[];
  static names(): { [key: string]: string } {
    return {
      cost: 'cost',
      currency: 'currency',
      dateTime: 'dateTime',
      itemBills: 'itemBills',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cost: 'string',
      currency: 'string',
      dateTime: 'string',
      itemBills: { 'type': 'array', 'itemType': SumDailyBillsByItemResponseBodyDataItemSummaryBillsDailySumBillsItemBills },
    };
  }

  validate() {
    if(Array.isArray(this.itemBills)) {
      $dara.Model.validateArray(this.itemBills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SumDailyBillsByItemResponseBodyDataItemSummaryBills extends $dara.Model {
  /**
   * @remarks
   * The currency.
   * 
   * @example
   * RMB
   */
  currency?: string;
  /**
   * @remarks
   * The summary information of daily bills.
   */
  dailySumBills?: SumDailyBillsByItemResponseBodyDataItemSummaryBillsDailySumBills[];
  /**
   * @remarks
   * The item name. If the billable item type is PROJECT, this parameter indicates the instance name. If the billable item type is FEE_ITEM, the value may be DRStorage, ComputationSql, Storage, or others. If the value represents the total sum, the default value $sum is used.
   * 
   * @example
   * DRStorage
   */
  itemName?: string;
  /**
   * @remarks
   * The percentage of the cost in the current total cost. The value does not include the percent sign.
   * 
   * @example
   * 50
   */
  percentage?: number;
  /**
   * @remarks
   * The specification type. Valid values:
   * - OdpsStandard: pay-as-you-go Standard Edition
   * - OdpsPlusStandard: subscription
   * 
   * @example
   * OdpsStandard
   */
  specCode?: string;
  /**
   * @remarks
   * The total cost of the following billable items.
   * 
   * @example
   * 10000
   */
  totalCost?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'currency',
      dailySumBills: 'dailySumBills',
      itemName: 'itemName',
      percentage: 'percentage',
      specCode: 'specCode',
      totalCost: 'totalCost',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      dailySumBills: { 'type': 'array', 'itemType': SumDailyBillsByItemResponseBodyDataItemSummaryBillsDailySumBills },
      itemName: 'string',
      percentage: 'number',
      specCode: 'string',
      totalCost: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dailySumBills)) {
      $dara.Model.validateArray(this.dailySumBills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SumDailyBillsByItemResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The summary information of billable items.
   */
  itemSummaryBills?: SumDailyBillsByItemResponseBodyDataItemSummaryBills[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 60
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      itemSummaryBills: 'itemSummaryBills',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      itemSummaryBills: { 'type': 'array', 'itemType': SumDailyBillsByItemResponseBodyDataItemSummaryBills },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.itemSummaryBills)) {
      $dara.Model.validateArray(this.itemSummaryBills);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SumDailyBillsByItemResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: SumDailyBillsByItemResponseBodyData;
  /**
   * @remarks
   * The HTTP status code. Valid values:
   * - 1xx: informational response. The request was received and is being processed.
   * - 2xx: success. The request was successfully received, understood, and accepted by the server.
   * - 3xx: redirection. The request was redirected and further action is required to complete it.
   * - 4xx: client error. The request contains bad syntax, invalid parameters, or cannot be fulfilled.
   * - 5xx: server error. The server failed to fulfill the request due to other reasons.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc3b4ab17217876841756121e1349
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: SumDailyBillsByItemResponseBodyData,
      httpCode: 'number',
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

