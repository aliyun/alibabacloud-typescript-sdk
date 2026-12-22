// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MetricUnitValue } from "./MetricUnitValue";
import { ScalingRule } from "./ScalingRule";
import { Tag } from "./Tag";


export class AutoScalingConstraintsSupportMetricTags extends $dara.Model {
  /**
   * @remarks
   * The metric name.
   * 
   * @example
   * YarnRootAvailableMemoryUsage
   */
  metricName?: string;
  /**
   * @remarks
   * The metric tag.
   */
  tags?: Tag[];
  static names(): { [key: string]: string } {
    return {
      metricName: 'MetricName',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metricName: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AutoScalingConstraints extends $dara.Model {
  /**
   * @remarks
   * The load-based scaling metric unit descriptions.
   */
  autoScalingMetricUnits?: MetricUnitValue[];
  /**
   * @remarks
   * The list of default load-based elastic scaling rules.
   */
  defaultMetricTriggeredRules?: ScalingRule[];
  /**
   * @remarks
   * The maximum number of nodes adjusted per scaling activity.
   * 
   * @example
   * 1000
   */
  maxAdjustmentValue?: number;
  /**
   * @remarks
   * The maximum number of load-based rules.
   * 
   * @example
   * 10
   */
  maxByLoadRuleCount?: number;
  /**
   * @remarks
   * The maximum number of time-based rules.
   * 
   * @example
   * 10
   */
  maxByTimeRuleCount?: number;
  /**
   * @remarks
   * The list of supported load-based elastic scaling metric tags.
   */
  supportMetricTags?: AutoScalingConstraintsSupportMetricTags[];
  /**
   * @remarks
   * The list of supported load-based elastic scaling metrics.
   * 
   * @example
   * ["YarnRootAvailableMemoryUsage","YarnRootAvailableVcores"]
   */
  supportMetrics?: string[];
  /**
   * @remarks
   * The supported elastic scaling rule types.
   * 
   * @example
   * ["TIME_TRIGGER","METRICS_TRIGGER"]
   */
  supportRuleTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      autoScalingMetricUnits: 'AutoScalingMetricUnits',
      defaultMetricTriggeredRules: 'DefaultMetricTriggeredRules',
      maxAdjustmentValue: 'MaxAdjustmentValue',
      maxByLoadRuleCount: 'MaxByLoadRuleCount',
      maxByTimeRuleCount: 'MaxByTimeRuleCount',
      supportMetricTags: 'SupportMetricTags',
      supportMetrics: 'SupportMetrics',
      supportRuleTypes: 'SupportRuleTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoScalingMetricUnits: { 'type': 'array', 'itemType': MetricUnitValue },
      defaultMetricTriggeredRules: { 'type': 'array', 'itemType': ScalingRule },
      maxAdjustmentValue: 'number',
      maxByLoadRuleCount: 'number',
      maxByTimeRuleCount: 'number',
      supportMetricTags: { 'type': 'array', 'itemType': AutoScalingConstraintsSupportMetricTags },
      supportMetrics: { 'type': 'array', 'itemType': 'string' },
      supportRuleTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.autoScalingMetricUnits)) {
      $dara.Model.validateArray(this.autoScalingMetricUnits);
    }
    if(Array.isArray(this.defaultMetricTriggeredRules)) {
      $dara.Model.validateArray(this.defaultMetricTriggeredRules);
    }
    if(Array.isArray(this.supportMetricTags)) {
      $dara.Model.validateArray(this.supportMetricTags);
    }
    if(Array.isArray(this.supportMetrics)) {
      $dara.Model.validateArray(this.supportMetrics);
    }
    if(Array.isArray(this.supportRuleTypes)) {
      $dara.Model.validateArray(this.supportRuleTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

