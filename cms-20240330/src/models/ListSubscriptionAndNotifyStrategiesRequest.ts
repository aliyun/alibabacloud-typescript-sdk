// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSubscriptionAndNotifyStrategiesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return per page. If you do not specify this parameter or specify a value less than or equal to 0, the default value 20 is used. If you specify a value greater than 100, the value 100 is used.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The search keyword for the subscription and notification policy name. Fuzzy matching is supported.
   * 
   * @example
   * Core
   */
  name?: string;
  /**
   * @remarks
   * The pagination token. This parameter is optional when you query the first page. To query the next page, pass the `nextToken` value returned in the previous response.
   * 
   * @example
   * eyJwIjoyLCJzIjoyMH0
   */
  nextToken?: string;
  /**
   * @remarks
   * The field used to sort the results. `createTime` sorts the results by creation time, and `updateTime` sorts the results by update time. If this parameter is not specified, the results are sorted by creation time.
   * 
   * @example
   * updateTime
   */
  orderBy?: string;
  /**
   * @remarks
   * The sort order. `asc` indicates ascending order, and `desc` indicates descending order. If this parameter is not specified, the results are sorted in descending order.
   * 
   * @example
   * asc
   */
  orderDesc?: string;
  /**
   * @remarks
   * The identifier of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * workspace-test-001
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      orderBy: 'orderBy',
      orderDesc: 'orderDesc',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      orderBy: 'string',
      orderDesc: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

