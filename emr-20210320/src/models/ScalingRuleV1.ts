// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScalingRuleV1RuleParam extends $dara.Model {
  /**
   * @remarks
   * [Load trigger parameter] The comparison operator.
   * 
   * @example
   * >
   */
  comparisonOperator?: string;
  /**
   * @remarks
   * [Load trigger parameter] The evaluation count.
   * 
   * @example
   * 1
   */
  evaluationCount?: number;
  /**
   * @remarks
   * [Time scheduling parameter] The recurrence expiration time.
   * 
   * @example
   * 0
   */
  launchExpirationTime?: number;
  /**
   * @remarks
   * [Time scheduling parameter] The start time of the period.
   * 
   * @example
   * 2021-09-15T04:02Z
   */
  launchTime?: string;
  /**
   * @remarks
   * [Load trigger parameter] The metric name.
   * 
   * @example
   * YarnRootAvailableVCores
   */
  metricName?: string;
  /**
   * @remarks
   * [Load trigger parameter] The statistical period in minutes.
   * 
   * @example
   * 5
   */
  period?: number;
  /**
   * @remarks
   * [Time scheduling parameter] The end time of the recurrence.
   * 
   * @example
   * 2021-09-16T05:02Z
   */
  recurrenceEndTime?: string;
  /**
   * @remarks
   * [Time scheduling parameter] The recurrence type.
   * 
   * @example
   * Daily
   */
  recurrenceType?: string;
  /**
   * @remarks
   * [Time scheduling parameter] The recurrence value.
   * 
   * @example
   * 1
   */
  recurrenceValue?: string;
  /**
   * @remarks
   * [Load trigger parameter] The statistical method.
   * 
   * @example
   * Average
   */
  statistics?: string;
  /**
   * @remarks
   * [Load trigger parameter] The threshold.
   * 
   * @example
   * 1
   */
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      comparisonOperator: 'ComparisonOperator',
      evaluationCount: 'EvaluationCount',
      launchExpirationTime: 'LaunchExpirationTime',
      launchTime: 'LaunchTime',
      metricName: 'MetricName',
      period: 'Period',
      recurrenceEndTime: 'RecurrenceEndTime',
      recurrenceType: 'RecurrenceType',
      recurrenceValue: 'RecurrenceValue',
      statistics: 'Statistics',
      threshold: 'Threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comparisonOperator: 'string',
      evaluationCount: 'number',
      launchExpirationTime: 'number',
      launchTime: 'string',
      metricName: 'string',
      period: 'number',
      recurrenceEndTime: 'string',
      recurrenceType: 'string',
      recurrenceValue: 'string',
      statistics: 'string',
      threshold: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ScalingRuleV1 extends $dara.Model {
  /**
   * @remarks
   * The adjustment type.
   * 
   * @example
   * QUANTITY_CHANGE_IN_CAPACITY
   */
  adjustmentType?: string;
  /**
   * @remarks
   * The adjustment value. A positive value indicates scale-out, and a negative value indicates scale-in.
   * 
   * @example
   * 1
   */
  adjustmentValue?: number;
  /**
   * @remarks
   * The cooldown time in seconds.
   * 
   * @example
   * 4
   */
  coolDownTime?: number;
  /**
   * @remarks
   * The rule name.
   * 
   * @example
   * tule1
   */
  ruleName?: string;
  /**
   * @remarks
   * The rule parameters.
   */
  ruleParam?: ScalingRuleV1RuleParam;
  /**
   * @remarks
   * The rule type.
   * 
   * @example
   * BY_LOAD
   */
  ruleType?: string;
  /**
   * @remarks
   * The ID of the elastic scaling rule configuration.
   * 
   * @example
   * SCB-DCD96BCCFED1****
   */
  scalingConfigBizId?: string;
  static names(): { [key: string]: string } {
    return {
      adjustmentType: 'AdjustmentType',
      adjustmentValue: 'AdjustmentValue',
      coolDownTime: 'CoolDownTime',
      ruleName: 'RuleName',
      ruleParam: 'RuleParam',
      ruleType: 'RuleType',
      scalingConfigBizId: 'ScalingConfigBizId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adjustmentType: 'string',
      adjustmentValue: 'number',
      coolDownTime: 'number',
      ruleName: 'string',
      ruleParam: ScalingRuleV1RuleParam,
      ruleType: 'string',
      scalingConfigBizId: 'string',
    };
  }

  validate() {
    if(this.ruleParam && typeof (this.ruleParam as any).validate === 'function') {
      (this.ruleParam as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

