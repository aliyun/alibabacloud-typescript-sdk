// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataPermissionGranularityRowsRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. The business system user ID used to exactly filter authorization data.
   * 
   * @example
   * emp_001
   */
  customerUserId?: string;
  /**
   * @remarks
   * Required. The ID of the destination permission granularity.
   * 
   * This parameter is required.
   * 
   * @example
   * dpgran_01j8example001
   */
  granularityId?: string;
  /**
   * @remarks
   * Optional. The keyword used to perform a fuzzy search by business system user ID, permission dimension value, or remark.
   * 
   * @example
   * East China
   */
  keyword?: string;
  /**
   * @remarks
   * The minimum value is 1, and the default value is 100. If the value exceeds 100, it is processed as 100. Explicitly passing 0 returns a parameter error.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Do not pass this parameter for the first request. When paginating, pass the value returned from the previous page and keep the filter conditions consistent. An empty string indicates the last page.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      customerUserId: 'CustomerUserId',
      granularityId: 'GranularityId',
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerUserId: 'string',
      granularityId: 'string',
      keyword: 'string',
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

