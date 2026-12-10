// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGroupMonitoringAgentProcessRequestAlertConfigTargetList extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud Resource Name (ARN) of the resource.
   * 
   * For information about how to obtain the resource ARN, see [DescribeMetricRuleTargets](https://help.aliyun.com/document_detail/121592.html).
   * 
   * The ARN format is `acs:{service abbreviation}:{regionId}:{userId}:/{resource type}/{resource name}/message`. Example: `acs:mns:cn-hangzhou:120886317861****:/queues/test123/message`. The parameters are described as follows:
   * 
   * - {service abbreviation}: Only Simple Message Queue (formerly MNS) is supported.
   * 
   * - {userId}: The Alibaba Cloud account ID.
   * 
   * - {regionId}: The region where the Simple Message Queue (formerly MNS) queue or topic resides.
   * 
   * - {resource type}: The type of the resource to accept alerts. Valid values:
   *   
   *     - **queues**: Queue.
   *     - **topics**: Topic.
   * 
   * - {resource name}: The name of the resource.
   * 
   *     - If the resource type is **queues**, the resource name is the queue name.
   *     - If the resource type is **topics**, the resource name is the topic name.
   * 
   * @example
   * acs:mns:cn-hangzhou:120886317861****:/queues/test/message
   */
  arn?: string;
  /**
   * @remarks
   * The ID of the alert target.
   * 
   * For information about how to obtain the alert target ID, see [DescribeMetricRuleTargets](https://help.aliyun.com/document_detail/121592.html).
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
   * - INFO: Info.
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

export class CreateGroupMonitoringAgentProcessRequestAlertConfig extends $dara.Model {
  /**
   * @remarks
   * The threshold comparison operator. Valid values:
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
   * Valid values of N: 1 to 3.
   * 
   * This parameter is required.
   * 
   * @example
   * GreaterThanOrEqualToThreshold
   */
  comparisonOperator?: string;
  /**
   * @remarks
   * The effective period of the alert rule.
   * 
   * Valid values of N: 1 to 3.
   * 
   * @example
   * 07:00-22:59
   */
  effectiveInterval?: string;
  /**
   * @remarks
   * The alert level. Valid values:
   * 
   * - critical: Critical. This is the default value.
   * - warn: Warning.
   * - info: Info.
   * 
   * Valid values of N: 1 to 3.
   * 
   * This parameter is required.
   * 
   * @example
   * warn
   */
  escalationsLevel?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. Ignore this parameter.
   * 
   * @example
   * 00:00-05:30
   */
  noEffectiveInterval?: string;
  /**
   * @remarks
   * The mute period. Unit: seconds. Minimum value: 3600 (1 hour). Default value: 86400 (1 day).
   * 
   * Valid values of N: 1 to 3.
   * 
   * > If the monitoring data continuously exceeds the alert rule threshold, the system will send only one alert notification within each mute period.
   * 
   * @example
   * 86400
   */
  silenceTime?: string;
  /**
   * @remarks
   * The alert statistical method.
   * 
   * Valid values of N: 1 to 3.
   * 
   * > Only Average is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Average
   */
  statistics?: string;
  /**
   * @remarks
   * The list of alert targets.
   */
  targetList?: CreateGroupMonitoringAgentProcessRequestAlertConfigTargetList[];
  /**
   * @remarks
   * The alert threshold.
   * 
   * Valid values of N: 1 to 3.
   * 
   * Unit: count.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  threshold?: string;
  /**
   * @remarks
   * The number of consecutive times the alert condition is met before an alert is triggered. Default value: 3.
   * 
   * Valid values of N: 1 to 3.
   * 
   * > An alert is triggered only when the metric reaches the threshold for the specified number of consecutive times.
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  times?: string;
  /**
   * @remarks
   * The webhook URL for alert callbacks.
   * 
   * Valid values of N: 1 to 3.
   * 
   * @example
   * https://www.aliyun.com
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
      targetList: { 'type': 'array', 'itemType': CreateGroupMonitoringAgentProcessRequestAlertConfigTargetList },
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

export class CreateGroupMonitoringAgentProcessRequestMatchExpress extends $dara.Model {
  /**
   * @remarks
   * The matching condition. Valid values:
   * 
   * - all: All. This is the default value.
   * - startWith: Prefix.
   * - endWith: Suffix.
   * - contains: Contains.
   * - notContains: Does not contain.
   * - equals: Equals.
   * 
   * Valid values of N: 1 to 3.
   * 
   * @example
   * startWith
   */
  function?: string;
  /**
   * @remarks
   * The type of the matching condition.
   * 
   * Valid values of N: 1 to 3.
   * 
   * > Only Name, which indicates the instance name, is supported.
   * 
   * @example
   * name1
   */
  name?: string;
  /**
   * @remarks
   * The name of the matched instance.
   * 
   * Valid values of N: 1 to 3.
   * 
   * @example
   * portalHost
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      function: 'Function',
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      function: 'string',
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateGroupMonitoringAgentProcessRequest extends $dara.Model {
  /**
   * @remarks
   * The list of alert rule configurations.
   * 
   * Valid values of N: 1 to 3.
   * 
   * This parameter is required.
   */
  alertConfig?: CreateGroupMonitoringAgentProcessRequestAlertConfig[];
  /**
   * @remarks
   * The ID of the application group.
   * 
   * For information about how to obtain the application group ID, see [DescribeMonitorGroups](https://help.aliyun.com/document_detail/115032.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 3607****
   */
  groupId?: string;
  /**
   * @remarks
   * The list of matching conditional expressions.
   * 
   * Valid values of N: 1 to 3.
   */
  matchExpress?: CreateGroupMonitoringAgentProcessRequestMatchExpress[];
  /**
   * @remarks
   * The condition for matching instances. Valid values:
   * 
   * - all: All instances.
   * - and: AND.
   * - or: OR.
   * 
   * @example
   * and
   */
  matchExpressFilterRelation?: string;
  /**
   * @remarks
   * The name of the process.
   * 
   * This parameter is required.
   * 
   * @example
   * Process_Java
   */
  processName?: string;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      alertConfig: 'AlertConfig',
      groupId: 'GroupId',
      matchExpress: 'MatchExpress',
      matchExpressFilterRelation: 'MatchExpressFilterRelation',
      processName: 'ProcessName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertConfig: { 'type': 'array', 'itemType': CreateGroupMonitoringAgentProcessRequestAlertConfig },
      groupId: 'string',
      matchExpress: { 'type': 'array', 'itemType': CreateGroupMonitoringAgentProcessRequestMatchExpress },
      matchExpressFilterRelation: 'string',
      processName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alertConfig)) {
      $dara.Model.validateArray(this.alertConfig);
    }
    if(Array.isArray(this.matchExpress)) {
      $dara.Model.validateArray(this.matchExpress);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

