// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SubscriptionAndNotifyStrategyForListView } from "./SubscriptionAndNotifyStrategyForListView";


export class ListSubscriptionAndNotifyStrategiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries returned in the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to query the next page. To query the next page, pass this value as the `nextToken` parameter in the next request. If an empty string is returned, no more pages are available.
   * 
   * @example
   * eyJwIjoyLCJzIjoyMH0
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 3e1b8cb2-32eb-4b56-99dd-36b891cf4ec4
   */
  requestId?: string;
  /**
   * @remarks
   * The list of subscription and notification policies returned on the current page.
   */
  subscriptionAndNotifyStrategyList?: SubscriptionAndNotifyStrategyForListView[];
  /**
   * @remarks
   * The total number of entries. The actual total number is returned on the first page, and -1 is returned on subsequent pages.
   * 
   * @example
   * 58
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      subscriptionAndNotifyStrategyList: 'subscriptionAndNotifyStrategyList',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      subscriptionAndNotifyStrategyList: { 'type': 'array', 'itemType': SubscriptionAndNotifyStrategyForListView },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.subscriptionAndNotifyStrategyList)) {
      $dara.Model.validateArray(this.subscriptionAndNotifyStrategyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

