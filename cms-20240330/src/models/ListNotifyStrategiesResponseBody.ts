// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NotifyStrategyForView } from "./NotifyStrategyForView";


export class ListNotifyStrategiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned in this request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next page. A value of null indicates that no more pages are available.
   * 
   * @example
   * VGhpcy1pcy1hLXNhbXBsZQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of notification policies.
   */
  notifyStrategyList?: NotifyStrategyForView[];
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 264C3E89-XXXX-XXXX-XXXX-CE9C2196C7DC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      notifyStrategyList: 'notifyStrategyList',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      notifyStrategyList: { 'type': 'array', 'itemType': NotifyStrategyForView },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.notifyStrategyList)) {
      $dara.Model.validateArray(this.notifyStrategyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

