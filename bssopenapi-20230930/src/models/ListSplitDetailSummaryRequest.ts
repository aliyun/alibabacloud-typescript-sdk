// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitDetailSummaryRequestCommonFilters extends $dara.Model {
  /**
   * @example
   * ProductCode
   */
  filterField?: string;
  /**
   * @example
   * IN
   */
  operation?: string;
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
   * This parameter is required.
   * 
   * @example
   * 业务线
   */
  costCategoriesKey?: string;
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
  accountIds?: number[];
  /**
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
   * @example
   * 2025-08-06
   */
  endTime?: string;
  /**
   * @example
   * DAILY
   */
  granularity?: string;
  /**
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
   * This parameter is required.
   * 
   * @example
   * department
   */
  tagKey?: string;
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
  commonFilters?: ListSplitDetailSummaryRequestCommonFilters[];
  costCategoriesFilters?: ListSplitDetailSummaryRequestCostCategoriesFilters[];
  ecIdAccountIds?: ListSplitDetailSummaryRequestEcIdAccountIds[];
  /**
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @example
   * 26842
   */
  nbid?: string;
  /**
   * @example
   * example-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  period?: ListSplitDetailSummaryRequestPeriod;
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

