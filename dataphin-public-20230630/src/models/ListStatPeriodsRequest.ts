// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListStatPeriodsRequestQuery extends $dara.Model {
  /**
   * @remarks
   * Optional. Enter a part of the English or Chinese name for fuzzy match. If omitted or only blank spaces are passed, no name filtering is applied.
   * 
   * @example
   * 1d
   */
  keyword?: string;
  /**
   * @remarks
   * Optional. The page number, starting from 1. Default value: 1. Increment Page by 1 for each subsequent page while keeping other filtering conditions unchanged.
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
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      page: 'Page',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      page: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListStatPeriodsRequest extends $dara.Model {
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
   * Optional. The pagination and filtering conditions in JSON format. If omitted, the first page is queried with 20 entries per page. Example: {"Keyword":"Last 1 day","Page":1,"PageSize":20}.
   */
  query?: ListStatPeriodsRequestQuery;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      query: ListStatPeriodsRequestQuery,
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

