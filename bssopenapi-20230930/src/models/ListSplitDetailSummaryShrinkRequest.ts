// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitDetailSummaryShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of common filter conditions. Each item specifies the filter field, matching operation, and values through FilterField, Operation, and Values. For supported combinations, refer to the supplementary description of request parameters below.
   */
  commonFiltersShrink?: string;
  /**
   * @remarks
   * Filters results by cost category. Each condition specifies a cost category name and the category values to match.
   */
  costCategoriesFiltersShrink?: string;
  /**
   * @remarks
   * The list of enterprises and accounts. If this parameter is empty, the current account is queried.
   */
  ecIdAccountIdsShrink?: string;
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
  periodShrink?: string;
  /**
   * @remarks
   * Filters results by custom tags on cloud resources. Each condition specifies a tag key and the values to match.
   */
  tagFiltersShrink?: string;
  static names(): { [key: string]: string } {
    return {
      commonFiltersShrink: 'CommonFilters',
      costCategoriesFiltersShrink: 'CostCategoriesFilters',
      ecIdAccountIdsShrink: 'EcIdAccountIds',
      maxResults: 'MaxResults',
      nbid: 'Nbid',
      nextToken: 'NextToken',
      periodShrink: 'Period',
      tagFiltersShrink: 'TagFilters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonFiltersShrink: 'string',
      costCategoriesFiltersShrink: 'string',
      ecIdAccountIdsShrink: 'string',
      maxResults: 'number',
      nbid: 'string',
      nextToken: 'string',
      periodShrink: 'string',
      tagFiltersShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

