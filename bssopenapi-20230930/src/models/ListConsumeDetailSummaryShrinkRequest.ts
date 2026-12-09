// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumeDetailSummaryShrinkRequest extends $dara.Model {
  commonFiltersShrink?: string;
  /**
   * @example
   * BILLING_ITEM
   */
  dimensionType?: string;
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
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * This parameter is required.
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

