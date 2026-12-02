// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateScalingRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the instance.
   * 
   * @example
   * c-b25e21e24388****
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the compute group.
   * 
   * This parameter is required.
   * 
   * @example
   * ng-3d5ce6454354****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The content of the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *   "nodeNumber": 1,
   *   "scalingRuleName": "test1",
   *   "scalingOutRule": {
   *     "year": 2026,
   *     "month": 3,
   *     "day": 2,
   *     "hour": 5,
   *     "minute": 50,
   *     "second": 0,
   *     "recurrenceInterval": 1,
   *     "recurrenceType": "DAILY",
   *     "recurrenceValues": null
   *   },
   *   "scalingInRule": {
   *     "year": 2026,
   *     "month": 3,
   *     "day": 2,
   *     "hour": 6,
   *     "minute": 50,
   *     "second": 0,
   *     "recurrenceInterval": 1,
   *     "recurrenceType": "DAILY",
   *     "recurrenceValues": null
   *   }
   * }
   */
  rule?: string;
  /**
   * @remarks
   * The trigger type.
   * 
   * This parameter is required.
   * 
   * @example
   * TIME_TRIGGER
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      nodeGroupId: 'NodeGroupId',
      rule: 'Rule',
      triggerType: 'TriggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      nodeGroupId: 'string',
      rule: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

