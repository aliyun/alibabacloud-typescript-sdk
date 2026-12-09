// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitDetailSummaryRequestCommonFilters extends $dara.Model {
  /**
   * @remarks
   * The name of the field used for filtering. For example, ProductCode represents the product code, and FinanceUnitId represents the financial unit ID.
   * 
   * @example
   * ProductCode
   */
  filterField?: string;
  /**
   * @remarks
   * The matching operation. IN matches the given values. NOT excludes the given values. PREFIX matches by literal prefix. If omitted, IN is used. For the operations supported by each field, refer to the description below.
   * 
   * @example
   * IN
   */
  operation?: string;
  /**
   * @remarks
   * The list of string values to match with the FilterField. For example, to query Elastic Compute Service (ECS) by ProductCode, pass `["ecs"]`.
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

export class ListSplitDetailSummaryRequestCostCategoriesFilters extends $dara.Model {
  /**
   * @remarks
   * The cost category name used for filtering.
   * 
   * This parameter is required.
   * 
   * @example
   * Business line
   */
  costCategoriesKey?: string;
  /**
   * @remarks
   * The list of cost category values to match. If this parameter is omitted or an empty array is passed, records are filtered by the CostCategoriesKey, matching all records that have this cost category.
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

export class ListSplitDetailSummaryRequestEcIdAccountIds extends $dara.Model {
  /**
   * @remarks
   * The list of account IDs to access. If this parameter is empty, all accounts under the current entity ID are selected.
   */
  accountIds?: number[];
  /**
   * @remarks
   * The ID of the enterprise entity.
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

export class ListSplitDetailSummaryRequestPeriod extends $dara.Model {
  /**
   * @remarks
   * Required for daily aggregation. Specify the end date in the YYYY-MM-DD format. The end date can be the same as the start date, but it must fall within the same billing month and cannot be earlier than the start date. For monthly aggregation, this parameter is optional. If specified, it must be the same as StartTime.
   * 
   * @example
   * 2025-08-06
   */
  endTime?: string;
  /**
   * @remarks
   * The aggregation granularity. DAILY aggregates data by billing date. MONTHLY aggregates data by billing month.
   * 
   * @example
   * DAILY
   */
  granularity?: string;
  /**
   * @remarks
   * Required. For daily aggregation, specify the start date in the YYYY-MM-DD format. For monthly aggregation, specify the billing month in the YYYY-MM format.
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

export class ListSplitDetailSummaryRequestTagFilters extends $dara.Model {
  /**
   * @remarks
   * The resource tag key used for filtering.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  tagKey?: string;
  /**
   * @remarks
   * The list of tag values to match. If this parameter is omitted or an empty array is passed, resources are filtered by the TagKey, matching all resources that have this tag key.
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

export class ListSplitDetailSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The list of common filter conditions. Each item specifies the filter field, matching operation, and values through FilterField, Operation, and Values. For supported combinations, refer to the supplementary description of request parameters below.
   */
  commonFilters?: ListSplitDetailSummaryRequestCommonFilters[];
  /**
   * @remarks
   * Filters results by cost category. Each condition specifies a cost category name and the category values to match.
   */
  costCategoriesFilters?: ListSplitDetailSummaryRequestCostCategoriesFilters[];
  /**
   * @remarks
   * The list of enterprises and accounts. If this parameter is empty, the current account is queried.
   */
  ecIdAccountIds?: ListSplitDetailSummaryRequestEcIdAccountIds[];
  /**
   * @remarks
   * The maximum number of split bill summary records returned per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The ID of the primary sales site. If this parameter is empty, the ID of the sales site to which the current user belongs is used by default.
   * 
   * @example
   * 26842
   */
  nbid?: string;
  /**
   * @remarks
   * The pagination cursor. Omit this parameter for the first query. To query the next page, pass the NextToken returned from the previous page as is, and keep the billing cycle and filter conditions consistent.
   * 
   * @example
   * example-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The billing cycle and time granularity for the query. For daily queries, specify a date range within the same billing month. For monthly queries, specify a single billing month.
   * 
   * This parameter is required.
   */
  period?: ListSplitDetailSummaryRequestPeriod;
  /**
   * @remarks
   * Filters results by custom tags on cloud resources. Each condition specifies a tag key and the values to match.
   */
  tagFilters?: ListSplitDetailSummaryRequestTagFilters[];
  static names(): { [key: string]: string } {
    return {
      commonFilters: 'CommonFilters',
      costCategoriesFilters: 'CostCategoriesFilters',
      ecIdAccountIds: 'EcIdAccountIds',
      maxResults: 'MaxResults',
      nbid: 'Nbid',
      nextToken: 'NextToken',
      period: 'Period',
      tagFilters: 'TagFilters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonFilters: { 'type': 'array', 'itemType': ListSplitDetailSummaryRequestCommonFilters },
      costCategoriesFilters: { 'type': 'array', 'itemType': ListSplitDetailSummaryRequestCostCategoriesFilters },
      ecIdAccountIds: { 'type': 'array', 'itemType': ListSplitDetailSummaryRequestEcIdAccountIds },
      maxResults: 'number',
      nbid: 'string',
      nextToken: 'string',
      period: ListSplitDetailSummaryRequestPeriod,
      tagFilters: { 'type': 'array', 'itemType': ListSplitDetailSummaryRequestTagFilters },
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

