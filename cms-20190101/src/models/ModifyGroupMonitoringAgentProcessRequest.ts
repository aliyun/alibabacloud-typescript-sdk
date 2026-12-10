// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyGroupMonitoringAgentProcessRequestAlertConfigTargetList extends $dara.Model {
  /**
   * @remarks
   * The ARN of the resource.
   * 
   * For more information about how to obtain the ARN of a resource, see [DescribeMetricRuleTargets](https://help.aliyun.com/document_detail/121592.html).
   * 
   * The ARN of a resource is in the following format: `acs:{service abbreviation}:{regionId}:{userId}:/{resource type}/{resource name}/message`. Example: `acs:mns:cn-hangzhou:120886317861****:/queues/test123/message`. The parameter descriptions are as follows:
   * 
   * - {service abbreviation}: The abbreviation of the Alibaba Cloud service. Only Simple Message Queue (formerly MNS) is supported.
   * 
   * - {userId}: The Alibaba Cloud account ID.
   * 
   * - {regionId}: The region where the Simple Message Queue (formerly MNS) queue or topic resides.
   * 
   * - {resource type}: The type of the resource used to accept the alert. Valid values:
   * 
   *   - **queues**: Queue.
   *   - **topics**: Topic.
   * 
   * - {resource name}: The name of the resource.
   * 
   *   - If the resource type is **queues**, the resource name is the queue name.
   *   - If the resource type is **topics**, the resource name is the topic name.
   * 
   * @example
   * acs:mns:cn-hangzhou:120886317861****:/queues/test/message
   */
  arn?: string;
  /**
   * @remarks
   * The ID of the alert trigger target.
   * 
   * For more information about how to obtain the ID of an alert trigger target, see [DescribeMetricRuleTargets](https://help.aliyun.com/document_detail/121592.html).
   * 
   * @example
   * 1
   */
  id?: string;
  /**
   * @remarks
   * The JSON-formatted parameters for the alert callback.
   * 
   * @example
   * {"customField1":"value1","customField2":"$.name"}
   */
  jsonParams?: string;
  /**
   * @remarks
   * The alert level. Valid values:
   * 
   * - INFO: Information.
   * - WARN: Warning.
   * - CRITICAL: Critical.
   * 
   * @example
   * ["INFO", "WARN", "CRITICAL"]
   */
  level?: string;
  static names(): { [key: string]: string } {
    return {
      arn: 'Arn',
      id: 'Id',
      jsonParams: 'JsonParams',
      level: 'Level',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arn: 'string',
      id: 'string',
      jsonParams: 'string',
      level: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyGroupMonitoringAgentProcessRequestAlertConfig extends $dara.Model {
  /**
   * @remarks
   * The comparison operator for the Critical-level threshold. Valid values of N: 1 to 200. Valid values:
   * 
   * - GreaterThanOrEqualToThreshold: Greater than or equal to.
   * - GreaterThanThreshold: Greater than.
   * - LessThanOrEqualToThreshold: Less than or equal to.
   * - LessThanThreshold: Less than.
   * - NotEqualToThreshold: Not equal to.
   * - GreaterThanYesterday: Greater than the value at the same time yesterday.
   * - LessThanYesterday: Less than the value at the same time yesterday.
   * - GreaterThanLastWeek: Greater than the value at the same time last week.
   * - LessThanLastWeek: Less than the value at the same time last week.
   * - GreaterThanLastPeriod: Greater than the value in the previous period.
   * - LessThanLastPeriod: Less than the value in the previous period.
   * 
   * This parameter is required.
   * 
   * @example
   * GreaterThanOrEqualToThreshold
   */
  comparisonOperator?: string;
  /**
   * @remarks
   * The effective period of the alert rule. Valid values of N: 1 to 200.
   * 
   * @example
   * 00:00-22:59
   */
  effectiveInterval?: string;
  /**
   * @remarks
   * The alert level. Valid values of N: 1 to 200. Valid values:
   * - critical: Critical. Default value.
   * - warn: Warning.
   * - info: Information.
   * 
   * This parameter is required.
   * 
   * @example
   * warn
   */
  escalationsLevel?: string;
  /**
   * @remarks
   * Ignore this parameter.
   * 
   * @example
   * 00:00-05:30(Deprecated: true)
   */
  noEffectiveInterval?: string;
  /**
   * @remarks
   * The mute period. Valid values of N: 1 to 200.
   * 
   * Unit: seconds. Minimum value: 3600 (1 hour). Default value: 86400 (1 day).
   * >If the monitoring data continuously exceeds the threshold of the alert rule, the system sends only one alert notification within each mute period.
   * 
   * @example
   * 86400
   */
  silenceTime?: string;
  /**
   * @remarks
   * The statistical method for the alert. Valid values of N: 1 to 200.
   * 
   * >Only Average is supported.
   * 
   * @example
   * Average
   */
  statistics?: string;
  /**
   * @remarks
   * None.
   */
  targetList?: ModifyGroupMonitoringAgentProcessRequestAlertConfigTargetList[];
  /**
   * @remarks
   * The alert threshold. Valid values of N: 1 to 200.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  threshold?: string;
  /**
   * @remarks
   * The number of consecutive times the alert level is reached. Valid values of N: 1 to 200. Default value: 3.
   * 
   * >An alert is triggered only when the alert level is reached for the specified number of consecutive times and the alert threshold is met.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  times?: string;
  /**
   * @remarks
   * The webhook URL to which a POST request is sent when an alert is triggered. Valid values of N: 1 to 200.
   * 
   * @example
   * http://www.aliyun.com
   */
  webhook?: string;
  static names(): { [key: string]: string } {
    return {
      comparisonOperator: 'ComparisonOperator',
      effectiveInterval: 'EffectiveInterval',
      escalationsLevel: 'EscalationsLevel',
      noEffectiveInterval: 'NoEffectiveInterval',
      silenceTime: 'SilenceTime',
      statistics: 'Statistics',
      targetList: 'TargetList',
      threshold: 'Threshold',
      times: 'Times',
      webhook: 'Webhook',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comparisonOperator: 'string',
      effectiveInterval: 'string',
      escalationsLevel: 'string',
      noEffectiveInterval: 'string',
      silenceTime: 'string',
      statistics: 'string',
      targetList: { 'type': 'array', 'itemType': ModifyGroupMonitoringAgentProcessRequestAlertConfigTargetList },
      threshold: 'string',
      times: 'string',
      webhook: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targetList)) {
      $dara.Model.validateArray(this.targetList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ModifyGroupMonitoringAgentProcessRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule configurations.
   * 
   * This parameter is required.
   */
  alertConfig?: ModifyGroupMonitoringAgentProcessRequestAlertConfig[];
  /**
   * @remarks
   * The ID of the application group.
   * 
   * This parameter is required.
   * 
   * @example
   * 6780****
   */
  groupId?: string;
  /**
   * @remarks
   * The ID of the process monitoring task in the application group.
   * 
   * This parameter is required.
   * 
   * @example
   * 92E3065F-0980-4E31-9AA0-BA6****
   */
  id?: string;
  /**
   * @remarks
   * Ignore this parameter.
   * 
   * @example
   * and(Deprecated: true)
   */
  matchExpressFilterRelation?: string;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      alertConfig: 'AlertConfig',
      groupId: 'GroupId',
      id: 'Id',
      matchExpressFilterRelation: 'MatchExpressFilterRelation',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertConfig: { 'type': 'array', 'itemType': ModifyGroupMonitoringAgentProcessRequestAlertConfig },
      groupId: 'string',
      id: 'string',
      matchExpressFilterRelation: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alertConfig)) {
      $dara.Model.validateArray(this.alertConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

