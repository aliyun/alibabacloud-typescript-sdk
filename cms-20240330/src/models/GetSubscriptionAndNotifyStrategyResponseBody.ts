// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SubscriptionAndNotifyStrategyForView } from "./SubscriptionAndNotifyStrategyForView";


export class GetSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 1A2B3C4D-5E6F-4A7B-8C9D-0E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the subscription and notification policy, including the basic information of the policy and the associated subscription and notification configurations.
   */
  subscriptionAndNotifyStrategy?: SubscriptionAndNotifyStrategyForView;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      subscriptionAndNotifyStrategy: 'subscriptionAndNotifyStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      subscriptionAndNotifyStrategy: SubscriptionAndNotifyStrategyForView,
    };
  }

  validate() {
    if(this.subscriptionAndNotifyStrategy && typeof (this.subscriptionAndNotifyStrategy as any).validate === 'function') {
      (this.subscriptionAndNotifyStrategy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

