// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSummaryTablesRequestQuery extends $dara.Model {
  /**
   * @remarks
   * Optional. Enter a part of the English or Chinese name for fuzzy match. If omitted or only blank spaces are passed, no name filtering is applied.
   * 
   * @example
   * c21c3ac0a
   */
  keyword?: string;
  /**
   * @remarks
   * Optional. The page number starts from 1. Default value: 1. Increment Page by 1 for each subsequent page while keeping other filter conditions unchanged.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * Optional. The number of entries per page. Default value: 20. Both Page and PageSize must be positive integers, and their product must not exceed 2147483647.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * Optional. Pass an array of time granularity strings. Valid values: DAY (day), HOUR (hour), and MINUTE (minute). Example: ["DAY","HOUR"]. If omitted or an empty array [] is passed, no time granularity filtering is applied.
   */
  periodTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      page: 'Page',
      pageSize: 'PageSize',
      periodTypes: 'PeriodTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      page: 'number',
      pageSize: 'number',
      periodTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.periodTypes)) {
      $dara.Model.validateArray(this.periodTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSummaryTablesRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The business unit ID. Only aggregate tables in visible projects under this unit in the current environment are returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * Optional. Default value: PROD. The basic mode uses only PROD (production environment). The standard mode supports DEV (development environment) or PROD (production environment). List and detail queries use the same environment.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Optional. Pass pagination and filter conditions as a JSON object. If omitted, the first page with 20 entries per page is queried. Example: {"PeriodTypes":["DAY"],"Page":1,"PageSize":20}.
   */
  query?: ListSummaryTablesRequestQuery;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      env: 'Env',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizUnitId: 'number',
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      query: ListSummaryTablesRequestQuery,
    };
  }

  validate() {
    if(this.query && typeof (this.query as any).validate === 'function') {
      (this.query as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

