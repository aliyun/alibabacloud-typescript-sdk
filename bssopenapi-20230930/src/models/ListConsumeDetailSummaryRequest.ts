// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumeDetailSummaryRequestCommonFilters extends $dara.Model {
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

export class ListConsumeDetailSummaryRequestEcIdAccountIds extends $dara.Model {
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

export class ListConsumeDetailSummaryRequestPeriod extends $dara.Model {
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

export class ListConsumeDetailSummaryRequest extends $dara.Model {
  commonFilters?: ListConsumeDetailSummaryRequestCommonFilters[];
  /**
   * @example
   * BILLING_ITEM
   */
  dimensionType?: string;
  ecIdAccountIds?: ListConsumeDetailSummaryRequestEcIdAccountIds[];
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
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * This parameter is required.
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

