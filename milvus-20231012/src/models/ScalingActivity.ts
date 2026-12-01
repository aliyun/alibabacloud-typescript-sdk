// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScalingActivity extends $dara.Model {
  /**
   * @remarks
   * The types of components involved in the auto scaling activity.
   * 
   * @example
   * query
   */
  componentTypes?: string;
  /**
   * @remarks
   * The detailed description of the auto scaling activity, which can be used to identify the cause when the activity fails.
   * 
   * @example
   * Confilct with activity: asa-7f3a2c186c474eb7a6bb8432a394a620
   */
  description?: string;
  /**
   * @remarks
   * The end time of the auto scaling activity.
   */
  endTime?: string;
  /**
   * @remarks
   * The ID of the Milvus instance.
   * 
   * @example
   * c-xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of the elastic scaling policy.
   * 
   * @example
   * AUTO
   */
  policyType?: string;
  /**
   * @remarks
   * The ID of the elastic scaling activity.
   * 
   * @example
   * asa-7f3a2c186c474eb7a6bb8432a394a620
   */
  scalingActivityId?: string;
  /**
   * @remarks
   * The execution status of the auto scaling activity.
   * 
   * @example
   * SUCCESSFUL
   */
  scalingActivityState?: string;
  /**
   * @remarks
   * The ID of the elastic scaling policy.
   * 
   * @example
   * asp-7f3a2c186c474eb7a6bb8432a394a620
   */
  scalingPolicyId?: string;
  /**
   * @remarks
   * The details of the elastic scaling rule.
   * 
   * @example
   * {"ruleId":"asr-7f3a2c186c474eb7a6bb8432a394a620","ruleName":"rule1","timeZone":"Asia/Shanghai","cronStr":"0 0 8 * * ?","startTime":1794182400000,"endTime":1794268800000,"adjustInfos":[{"componentType":"query","targetValue":2}],"disabled":false}
   */
  scalingRuleDetail?: string;
  /**
   * @remarks
   * The ID of the elastic scaling rule.
   * 
   * @example
   * asr-7f3a2c186c474eb7a6bb8432a394a620
   */
  scalingRuleId?: string;
  /**
   * @remarks
   * The name of the rule that triggered the auto scaling activity.
   * 
   * @example
   * rule1
   */
  scalingRuleName?: string;
  /**
   * @remarks
   * The start time of the auto scaling activity.
   */
  startTime?: string;
  /**
   * @remarks
   * The time zone used by the elastic scaling rule.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      componentTypes: 'componentTypes',
      description: 'description',
      endTime: 'endTime',
      instanceId: 'instanceId',
      policyType: 'policyType',
      scalingActivityId: 'scalingActivityId',
      scalingActivityState: 'scalingActivityState',
      scalingPolicyId: 'scalingPolicyId',
      scalingRuleDetail: 'scalingRuleDetail',
      scalingRuleId: 'scalingRuleId',
      scalingRuleName: 'scalingRuleName',
      startTime: 'startTime',
      timeZone: 'timeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentTypes: 'string',
      description: 'string',
      endTime: 'string',
      instanceId: 'string',
      policyType: 'string',
      scalingActivityId: 'string',
      scalingActivityState: 'string',
      scalingPolicyId: 'string',
      scalingRuleDetail: 'string',
      scalingRuleId: 'string',
      scalingRuleName: 'string',
      startTime: 'string',
      timeZone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

