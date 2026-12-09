// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitSummaryRequestCommonFilters extends $dara.Model {
  /**
   * @remarks
   * The name of the filter field. This parameter is required when you set conditions. For supported fields and match rules, see the supplementary description of request parameters.
   * 
   * @example
   * SplitItemId
   */
  filterField?: string;
  /**
   * @remarks
   * The match method. Case-insensitive. If this parameter is not passed or is empty, the default value is IN. IN: includes. NOT: excludes. PREFIX: literal prefix match. For the supported scope of each field, see the supplementary description of request parameters.
   * 
   * @example
   * IN
   */
  operation?: string;
  /**
   * @remarks
   * The filter values. This parameter is always a string array. Use an array even for a single value, a Boolean value, or an account ID.
   * 
   * @example
   * ["example-bucket"]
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

export class ListSplitSummaryRequestCostCategoriesFilters extends $dara.Model {
  /**
   * @remarks
   * The cost category name. It cannot be empty or consist only of whitespace characters.
   * 
   * This parameter is required.
   * 
   * @example
   * business
   */
  costCategoriesKey?: string;
  /**
   * @remarks
   * The list of cost category values. Matches any given value under the specified cost category. If this parameter is not passed or an empty array is passed, only the existence of the cost category is required.
   * 
   * @example
   * ["commerce"]
   */
  costCategoriesValues?: string[];
  static names(): { [key: string]: string } {
    return {
      costCategoriesKey: 'CostCategoriesKey',
      costCategoriesValues: 'CostCategoriesValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      costCategoriesKey: 'string',
      costCategoriesValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.costCategoriesValues)) {
      $dara.Model.validateArray(this.costCategoriesValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSplitSummaryRequestEcIdAccountIds extends $dara.Model {
  /**
   * @remarks
   * The list of account IDs to access. If this parameter is empty, all accounts under the current enterprise entity are selected. The actual scope is limited by permissions.
   * 
   * @example
   * [1234567890123456]
   */
  accountIds?: number[];
  /**
   * @remarks
   * The enterprise entity ID.
   * 
   * @example
   * 123456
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

export class ListSplitSummaryRequestPeriod extends $dara.Model {
  /**
   * @remarks
   * The end time. This parameter is inclusive. Required when Granularity is `DAILY`. The format is `yyyy-MM-dd`. It cannot be earlier than `StartTime` and must be in the same month as `StartTime`. Optional when Granularity is `MONTHLY`. If passed, it must be the same as `StartTime`.
   * 
   * @example
   * 2026-09-07
   */
  endTime?: string;
  /**
   * @remarks
   * The time granularity. This parameter is required. DAILY: aggregates by day. MONTHLY: aggregates by month. Case-insensitive.
   * 
   * @example
   * DAILY
   */
  granularity?: string;
  /**
   * @remarks
   * The start time. This parameter is required and is inclusive. The format is yyyy-MM when Granularity is MONTHLY, and yyyy-MM-dd when Granularity is DAILY.
   * 
   * @example
   * 2026-09-01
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

export class ListSplitSummaryRequestTagFilters extends $dara.Model {
  /**
   * @remarks
   * The tag key. It cannot be empty or consist only of whitespace characters.
   * 
   * This parameter is required.
   * 
   * @example
   * env
   */
  tagKey?: string;
  /**
   * @remarks
   * The list of tag values. Matches any given value under the specified tag key. If this parameter is not passed or an empty array is passed, only the existence of the tag key is required.
   * 
   * @example
   * ["prod"]
   */
  tagValues?: string[];
  static names(): { [key: string]: string } {
    return {
      tagKey: 'TagKey',
      tagValues: 'TagValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tagValues)) {
      $dara.Model.validateArray(this.tagValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSplitSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The common filter conditions. Supports filtering by product, commodity, region, billing item, fee type, resource, account, business unit, resource group, and split item. Different fields are combined by using the AND operator. Pass only one object for the same field. For more information, see the supplementary description of request parameters.
   * 
   * @example
   * [{"FilterField":"SplitItemId","Operation":"IN","Values":["example-bucket"]}]
   */
  commonFilters?: ListSplitSummaryRequestCommonFilters[];
  /**
   * @remarks
   * The cost category filter conditions. Different objects in the list and multiple values of the same cost category are matched by using the OR operator. The cost category filters are combined with the tag filters and CommonFilters by using the AND operator.
   * 
   * @example
   * [{"CostCategoriesKey":"business","CostCategoriesValues":["commerce"]}]
   */
  costCategoriesFilters?: ListSplitSummaryRequestCostCategoriesFilters[];
  /**
   * @remarks
   * The query scope for enterprises and accounts. If this parameter is not passed, the bill scope of the current account is queried. Specify only one enterprise object per request. The actual accessible scope is limited by permissions.
   * 
   * @example
   * [{"EcId":"123456","AccountIds":[1234567890123456]}]
   */
  ecIdAccountIds?: ListSplitSummaryRequestEcIdAccountIds[];
  /**
   * @remarks
   * The maximum number of records expected to return per page. Used in combination with `NextToken`. Pass a positive integer. We recommend that you explicitly set this parameter. Keep it unchanged during pagination. The actual number of returned records may be less than this value.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for querying the next page. Do not pass this parameter for the first query. For subsequent queries, pass the `NextToken` value returned in the previous response as is. The query ends when the token is empty or no longer returned. Do not construct or parse the token yourself. Keep `Period`, account scope, all filter conditions, and `MaxResults` consistent during pagination.
   * 
   * @example
   * opaque-token-example
   */
  nextToken?: string;
  /**
   * @remarks
   * The query time range. This parameter is required and includes Granularity, StartTime, and EndTime. You can query only one billing month per request. If this parameter is passed, it overrides the legacy flat time parameters.
   * 
   * @example
   * {"Granularity":"DAILY","StartTime":"2026-09-01","EndTime":"2026-09-07"}
   */
  period?: ListSplitSummaryRequestPeriod;
  /**
   * @remarks
   * The resource tag filter conditions. Different objects in the list and multiple values of the same tag key are matched by using the OR operator. The tag filters are combined with the cost category filters and CommonFilters by using the AND operator.
   * 
   * @example
   * [{"TagKey":"env","TagValues":["prod"]}]
   */
  tagFilters?: ListSplitSummaryRequestTagFilters[];
  static names(): { [key: string]: string } {
    return {
      commonFilters: 'CommonFilters',
      costCategoriesFilters: 'CostCategoriesFilters',
      ecIdAccountIds: 'EcIdAccountIds',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      period: 'Period',
      tagFilters: 'TagFilters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonFilters: { 'type': 'array', 'itemType': ListSplitSummaryRequestCommonFilters },
      costCategoriesFilters: { 'type': 'array', 'itemType': ListSplitSummaryRequestCostCategoriesFilters },
      ecIdAccountIds: { 'type': 'array', 'itemType': ListSplitSummaryRequestEcIdAccountIds },
      maxResults: 'number',
      nextToken: 'string',
      period: ListSplitSummaryRequestPeriod,
      tagFilters: { 'type': 'array', 'itemType': ListSplitSummaryRequestTagFilters },
    };
  }

  validate() {
    if(Array.isArray(this.commonFilters)) {
      $dara.Model.validateArray(this.commonFilters);
    }
    if(Array.isArray(this.costCategoriesFilters)) {
      $dara.Model.validateArray(this.costCategoriesFilters);
    }
    if(Array.isArray(this.ecIdAccountIds)) {
      $dara.Model.validateArray(this.ecIdAccountIds);
    }
    if(this.period && typeof (this.period as any).validate === 'function') {
      (this.period as any).validate();
    }
    if(Array.isArray(this.tagFilters)) {
      $dara.Model.validateArray(this.tagFilters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

