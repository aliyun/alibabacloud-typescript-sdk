// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SubscriptionAndNotifyStrategyForView } from "./SubscriptionAndNotifyStrategyForView";


export class UpdateSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 3F81A2C7-0D6E-5B24-8A93-71B6C20E419F
   */
  requestId?: string;
  /**
   * @remarks
   * The updated subscription and notification policy.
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

