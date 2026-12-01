// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScalingRuleAdjustInfos extends $dara.Model {
  /**
   * @remarks
   * index  query data proxy streaming mix_coordinator
   * 
   * @example
   * query
   */
  componentType?: string;
  /**
   * @remarks
   * The target number of nodes for the component after the rule is executed.
   * 
   * @example
   * 2
   */
  targetValue?: string;
  static names(): { [key: string]: string } {
    return {
      componentType: 'componentType',
      targetValue: 'targetValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentType: 'string',
      targetValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ScalingRule extends $dara.Model {
  /**
   * @remarks
   * The list of target resource configurations for each component.
   */
  adjustInfos?: ScalingRuleAdjustInfos[];
  /**
   * @remarks
   * The cron expression that defines when the rule runs.
   * 
   * @example
   * 0 0 8 * * ?
   */
  cronStr?: string;
  /**
   * @remarks
   * Indicates whether the rule is disabled.
   */
  disabled?: boolean;
  /**
   * @remarks
   * The end time of the effective period for the rule.
   * 
   * @example
   * 1794268800000
   */
  endTime?: number;
  /**
   * @remarks
   * The ID of the elastic scaling rule.
   * 
   * @example
   * asr-7f3a2c186c474eb7a6bb8432a394a620
   */
  ruleId?: string;
  /**
   * @remarks
   * The name of the elastic scaling rule.
   * 
   * @example
   * rule1
   */
  scalingRuleName?: string;
  /**
   * @remarks
   * The start time of the effective period for the rule.
   * 
   * @example
   * 1794182400000
   */
  startTime?: number;
  /**
   * @remarks
   * The time zone used to schedule the rule.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      adjustInfos: 'adjustInfos',
      cronStr: 'cronStr',
      disabled: 'disabled',
      endTime: 'endTime',
      ruleId: 'ruleId',
      scalingRuleName: 'scalingRuleName',
      startTime: 'startTime',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adjustInfos: { 'type': 'array', 'itemType': ScalingRuleAdjustInfos },
      cronStr: 'string',
      disabled: 'boolean',
      endTime: 'number',
      ruleId: 'string',
      scalingRuleName: 'string',
      startTime: 'number',
      timeZone: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.adjustInfos)) {
      $dara.Model.validateArray(this.adjustInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

