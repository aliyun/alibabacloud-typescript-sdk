// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumeDetailSummaryShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of bill filter conditions. Each item specifies a field, a matching method, and candidate values. Multiple fields can be combined for filtering.
   * 
   * @example
   * [{"FilterField":"ProductCode","Operation":"IN","Values":["ecs"]}]
   */
  commonFiltersShrink?: string;
  /**
   * @remarks
   * The summary dimension. BILLING_ITEM summarizes by billing item, which is the default value. RESOURCE summarizes by resource. PRODUCT summarizes by product. ACCOUNT summarizes by account.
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
  ecIdAccountIdsShrink?: string;
  /**
   * @remarks
   * The maximum number of summary records returned per page. Pass in a positive integer.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The level-1 marketplace ID. If omitted, the marketplace to which the current user belongs is used.
   * 
   * @example
   * 26842
   */
  nbid?: string;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. For subsequent queries, pass in the NextToken returned in the previous response.
   * 
   * @example
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The billing period and time granularity for the query. Query a date range within the same billing month by day, or query a single billing month by month.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Granularity":"DAILY","StartTime":"2025-08-06","EndTime":"2025-08-06"}
   */
  periodShrink?: string;
  static names(): { [key: string]: string } {
    return {
      commonFiltersShrink: 'CommonFilters',
      dimensionType: 'DimensionType',
      ecIdAccountIdsShrink: 'EcIdAccountIds',
      maxResults: 'MaxResults',
      nbid: 'Nbid',
      nextToken: 'NextToken',
      periodShrink: 'Period',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonFiltersShrink: 'string',
      dimensionType: 'string',
      ecIdAccountIdsShrink: 'string',
      maxResults: 'number',
      nbid: 'string',
      nextToken: 'string',
      periodShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

