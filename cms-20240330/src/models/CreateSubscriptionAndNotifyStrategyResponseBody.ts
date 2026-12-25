// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SubscriptionAndNotifyStrategyForModify } from "./SubscriptionAndNotifyStrategyForModify";


export class CreateSubscriptionAndNotifyStrategyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7d0c0a2e-3b41-4f86-9c12-5a67b8d290e3
   */
  requestId?: string;
  /**
   * @remarks
   * The created subscription and notification policy.
   */
  subscriptionAndNotifyStrategy?: SubscriptionAndNotifyStrategyForModify;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      subscriptionAndNotifyStrategy: 'subscriptionAndNotifyStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      subscriptionAndNotifyStrategy: SubscriptionAndNotifyStrategyForModify,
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

