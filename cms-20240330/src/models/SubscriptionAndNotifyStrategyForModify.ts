// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NotifyStrategyForSNSModify } from "./NotifyStrategyForSnsmodify";
import { IncidentResponsePlanForSNSModify } from "./IncidentResponsePlanForSnsmodify";
import { SubscriptionForSNSModify } from "./SubscriptionForSnsmodify";
import { SubscriptionOp } from "./SubscriptionOp";


export class SubscriptionAndNotifyStrategyForModify extends $dara.Model {
  description?: string;
  enabled?: boolean;
  /**
   * @remarks
   * 可省略，后端会从 notifyStrategy 派生
   */
  name?: string;
  notifyStrategy?: NotifyStrategyForSNSModify;
  responsePlan?: IncidentResponsePlanForSNSModify;
  subscription?: SubscriptionForSNSModify;
  /**
   * @remarks
   * Update 专用，对成员订阅做 create/update/remove 批量调整
   */
  subscriptions?: SubscriptionOp[];
  /**
   * @remarks
   * Update 必填，Create 可省略由后端生成
   */
  uuid?: string;
  /**
   * @remarks
   * Update 必填，与后端记录一致才能写入；不一致返回 OPTIMISTIC_LOCK_FAILED
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      enabled: 'enabled',
      name: 'name',
      notifyStrategy: 'notifyStrategy',
      responsePlan: 'responsePlan',
      subscription: 'subscription',
      subscriptions: 'subscriptions',
      uuid: 'uuid',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      enabled: 'boolean',
      name: 'string',
      notifyStrategy: NotifyStrategyForSNSModify,
      responsePlan: IncidentResponsePlanForSNSModify,
      subscription: SubscriptionForSNSModify,
      subscriptions: { 'type': 'array', 'itemType': SubscriptionOp },
      uuid: 'string',
      version: 'number',
    };
  }

  validate() {
    if(this.notifyStrategy && typeof (this.notifyStrategy as any).validate === 'function') {
      (this.notifyStrategy as any).validate();
    }
    if(this.responsePlan && typeof (this.responsePlan as any).validate === 'function') {
      (this.responsePlan as any).validate();
    }
    if(this.subscription && typeof (this.subscription as any).validate === 'function') {
      (this.subscription as any).validate();
    }
    if(Array.isArray(this.subscriptions)) {
      $dara.Model.validateArray(this.subscriptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

