// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The number of entries per page. Default value: 50. Maximum value: 100.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Obtain the token from the response of the previous query. Do not specify this parameter for the first query.
   * 
   * @example
   * ZXZ0OmV2***MmdoOA
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc (ascending order) and desc (descending order). Default value: asc.
   * 
   * @example
   * ASC
   */
  order?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      order: 'Order',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      order: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

