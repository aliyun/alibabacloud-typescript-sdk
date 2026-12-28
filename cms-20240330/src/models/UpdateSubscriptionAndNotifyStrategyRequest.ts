// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SubscriptionAndNotifyStrategyForModify } from "./SubscriptionAndNotifyStrategyForModify";


export class UpdateSubscriptionAndNotifyStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The update content for the subscription and notification policy. uuid specifies the target policy, and version is used to verify the policy version. You can specify the basic information, subscription configuration, or notification configuration of the policy to be modified.
   */
  body?: SubscriptionAndNotifyStrategyForModify;
  /**
   * @remarks
   * The identifier of the workspace to which the subscription and notification policy to be updated belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * default-cms-1234567890123456-cn-hangzhou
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

