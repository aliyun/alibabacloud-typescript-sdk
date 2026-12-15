// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumeDetailSummaryRequestCommonFilters extends $dara.Model {
  /**
   * @remarks
   * The name of the filter field. For example, use ProductCode to filter cloud products and CommodityCode to filter commodities. For available fields and operations, refer to the supplementary description of request parameters.
   * 
   * @example
   * ProductCode
   */
  filterField?: string;
  /**
   * @remarks
   * The matching method. The operator is case-insensitive. IN indicates including any candidate value, which is the default value. NOT indicates excluding candidate values. PREFIX indicates matching a specified prefix. For the operations supported by each field, refer to the supplementary description of request parameters.
   * 
   * @example
   * IN
   */
  operation?: string;
  /**
   * @remarks
   * The candidate values for the field. The elements are strings. For example, pass the product code when filtering by cloud product.
   * 
   * @example
   * ["ecs"]
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      filterField: 'FilterField',
      operation: 'Operation',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filterField: 'string',
      operation: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConsumeDetailSummaryRequestEcIdAccountIds extends $dara.Model {
  /**
   * @remarks
   * The list of account IDs to query under the enterprise. If left empty, all accounts that you have permission to query under the enterprise are selected.
   * 
   * @example
   * [1234567890123456]
   */
  accountIds?: number[];
  /**
   * @remarks
   * The ID of the enterprise entity to query. Use this parameter together with AccountIds in the same item.
   * 
   * @example
   * 100001
   */
  ecId?: string;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      ecId: 'EcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: { 'type': 'array', 'itemType': 'number' },
      ecId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.accountIds)) {
      $dara.Model.validateArray(this.accountIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConsumeDetailSummaryRequestPeriod extends $dara.Model {
  /**
   * @remarks
   * Required for daily aggregation. Specify the end date in YYYY-MM-DD format. The end date can be the same as the start date, must be within the same billing month, and must not be earlier than the start date. Optional for monthly aggregation. If specified, it must be the same as StartTime.
   * 
   * @example
   * 2025-08-06
   */
  endTime?: string;
  /**
   * @remarks
   * Required. DAILY indicates daily aggregation, and MONTHLY indicates monthly aggregation.
   * 
   * @example
   * DAILY
   */
  granularity?: string;
  /**
   * @remarks
   * Required. Specify the start date in YYYY-MM-DD format for daily aggregation, or the billing month in YYYY-MM format for monthly aggregation.
   * 
   * @example
   * 2025-08-06
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      granularity: 'Granularity',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      granularity: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConsumeDetailSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The list of billing filter conditions. Each item specifies a field, a matching method, and candidate values. Multiple fields can be combined for filtering.
   * 
   * @example
   * [{"FilterField":"ProductCode","Operation":"IN","Values":["ecs"]}]
   */
  commonFilters?: ListConsumeDetailSummaryRequestCommonFilters[];
  /**
   * @remarks
   * The aggregation dimension. BILLING_ITEM aggregates by billing item, which is the default value. RESOURCE aggregates by resource. PRODUCT aggregates by product. ACCOUNT aggregates by account.
   * 
   * @example
   * BILLING_ITEM
   */
  dimensionType?: string;
  /**
   * @remarks
   * The enterprises and their accounts to query. If omitted or an empty list is passed, the current account is queried.
   * 
   * @example
   * [{"EcId":"100001","AccountIds":[1234567890123456]}]
   */
  ecIdAccountIds?: ListConsumeDetailSummaryRequestEcIdAccountIds[];
  /**
   * @remarks
   * The maximum number of summary records to return per page. Specify a positive integer.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The ID of the primary sales site. If omitted, the sales site to which the current user belongs is used.
   * 
   * @example
   * 26842
   */
  nbid?: string;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. For subsequent queries, pass the NextToken returned in the previous response.
   * 
   * @example
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The billing period and time granularity for the query. Specify a date range within the same billing month for daily queries, or a single billing month for monthly queries.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Granularity":"DAILY","StartTime":"2025-08-06","EndTime":"2025-08-06"}
   */
  period?: ListConsumeDetailSummaryRequestPeriod;
  static names(): { [key: string]: string } {
    return {
      commonFilters: 'CommonFilters',
      dimensionType: 'DimensionType',
      ecIdAccountIds: 'EcIdAccountIds',
      maxResults: 'MaxResults',
      nbid: 'Nbid',
      nextToken: 'NextToken',
      period: 'Period',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonFilters: { 'type': 'array', 'itemType': ListConsumeDetailSummaryRequestCommonFilters },
      dimensionType: 'string',
      ecIdAccountIds: { 'type': 'array', 'itemType': ListConsumeDetailSummaryRequestEcIdAccountIds },
      maxResults: 'number',
      nbid: 'string',
      nextToken: 'string',
      period: ListConsumeDetailSummaryRequestPeriod,
    };
  }

  validate() {
    if(Array.isArray(this.commonFilters)) {
      $dara.Model.validateArray(this.commonFilters);
    }
    if(Array.isArray(this.ecIdAccountIds)) {
      $dara.Model.validateArray(this.ecIdAccountIds);
    }
    if(this.period && typeof (this.period as any).validate === 'function') {
      (this.period as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

