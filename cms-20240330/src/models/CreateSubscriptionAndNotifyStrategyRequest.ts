// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SubscriptionAndNotifyStrategyForModify } from "./SubscriptionAndNotifyStrategyForModify";


export class CreateSubscriptionAndNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON configuration for creating the subscription and notification policy. `notifyStrategy` is used to configure the notification policy, and `subscription` is used to configure the associated primary subscription.
   */
  body?: SubscriptionAndNotifyStrategyForModify;
  /**
   * @remarks
   * The identifier of the workspace where the subscription and notification policy is to be created. Only letters, digits, underscores (`_`), and hyphens (`-`) are supported. The maximum length is 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * test-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: SubscriptionAndNotifyStrategyForModify,
      workspace: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

