// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitDetailSummaryShrinkRequest extends $dara.Model {
  commonFiltersShrink?: string;
  costCategoriesFiltersShrink?: string;
  ecIdAccountIdsShrink?: string;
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
  periodShrink?: string;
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

