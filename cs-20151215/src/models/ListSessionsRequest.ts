// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionsRequest extends $dara.Model {
  /**
   * @remarks
   * The filter conditions. Pass a serialized JSON array as a string. Multiple conditions take effect simultaneously. For each item, use key to specify the field (such as source or cluster_id) and operator to specify the operator. For Equal and NotEqual, values is a single-element string array. For In and NotIn, provide at least one value. For Exists and DoesNotExist, do not pass values.
   * 
   * @example
   * [{"key":"source","operator":"Equal","values":["user"]}]
   */
  filters?: string;
  /**
   * @remarks
   * The maximum number of sessions to return per page. Default value: 20. Valid values: 1 to 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. To query the next page, keep the filter conditions unchanged and pass the next_token returned from the previous request as is.
   * 
   * @example
   * eyJpZCI6MTAwfQ==
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      filters: 'filters',
      maxResults: 'max_results',
      nextToken: 'next_token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filters: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

