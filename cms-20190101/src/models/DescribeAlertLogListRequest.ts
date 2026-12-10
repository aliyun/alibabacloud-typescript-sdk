// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAlertLogListRequest extends $dara.Model {
  /**
   * @remarks
   * The alert contact group.
   * 
   * @example
   * ECS_Group
   */
  contactGroup?: string;
  /**
   * @remarks
   * The end timestamp for querying the alert history.
   * 
   * Unit: milliseconds.
   * 
   * You can query only the alert history within the last year. If the query time range exceeds one year, the `AlertLogList` response parameter is empty.
   * 
   * > The interval between the start time (`StartTime`) and the end time (`EndTime`) must be less than or equal to 15 days. You must specify both parameters or neither. If you do not specify them, the alert history within the last 15 minutes is queried by default.
   * 
   * @example
   * 1610074409694
   */
  endTime?: number;
  /**
   * @remarks
   * The alert type. Valid values:
   * 
   * - TRIGGERED: The alert is triggered.
   * 
   * - RESOLVED: The alert recovers.
   * 
   * @example
   * TRIGGERED
   */
  eventType?: string;
  /**
   * @remarks
   * Aggregates data by spatial dimension, which is equivalent to GROUP BY in SQL. Valid values:
   * - `product`: Data is aggregated by Alibaba Cloud service.
   * - `level`: Data is aggregated by alert level.
   * - `groupId`: Data is aggregated by application group.
   * - `contactGroup`: Data is aggregated by alert contact group.
   * - `product,metricName`: Data is aggregated by Alibaba Cloud service and metric.
   * 
   * @example
   * product
   */
  groupBy?: string;
  /**
   * @remarks
   * The ID of the application group.
   * 
   * @example
   * 7301****
   */
  groupId?: string;
  /**
   * @remarks
   * The time range for retrieving logs. Unit: minutes.
   * 
   * @example
   * 360
   */
  lastMin?: string;
  /**
   * @remarks
   * The alert level and notification method. Valid values:
   * 
   * <props="china">- P2: phone call, text message, email, and DingTalk chatbot
   * 
   * <props="china">- P3: text message, email, and DingTalk chatbot
   * 
   * <props="china">- P4: email and DingTalk chatbot
   * 
   * <props="china">- OK: no alert
   * 
   * <props="intl">- P4: email and DingTalk chatbot
   * 
   * <props="intl">- OK: no alert
   * 
   * <props="partner">- P4: email and DingTalk chatbot
   * 
   * <props="partner">- OK: no alert
   * 
   * @example
   * P4
   */
  level?: string;
  /**
   * @remarks
   * The name of the metric.
   * 
   * > For more information about Alibaba Cloud service monitoring metrics, see [Alibaba Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @example
   * IntranetInRate
   */
  metricName?: string;
  /**
   * @remarks
   * The namespace of the Alibaba Cloud service.
   * 
   * > For more information about the namespaces of Alibaba Cloud service monitoring, see [Alibaba Cloud service monitoring metrics](https://help.aliyun.com/document_detail/163515.html).
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * The page number.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The abbreviation of the Alibaba Cloud service name.
   * 
   * For more information about how to obtain the abbreviation of the Alibaba Cloud service name, see [DescribeProductsOfActiveMetricRule](https://help.aliyun.com/document_detail/114930.html).
   * 
   * @example
   * ECS
   */
  product?: string;
  regionId?: string;
  /**
   * @remarks
   * The ID of the alert rule.
   * 
   * For more information about how to query the ID of an alert rule, see [DescribeMetricRuleList](https://help.aliyun.com/document_detail/114941.html).
   * 
   * @example
   * bc369e8_30f87e517ed2fc****
   */
  ruleId?: string;
  /**
   * @remarks
   * The name of the alert rule.
   * 
   * @example
   * test123
   */
  ruleName?: string;
  /**
   * @remarks
   * The search keyword for querying the alert history.
   * 
   * @example
   * alert
   */
  searchKey?: string;
  /**
   * @remarks
   * The alert status. Valid values:
   * - 0: An alert is triggered or recovers to normal.
   * - 1: The alert is not in the effective period.
   * - 2: The mute period.
   * - 3: The host is restarting.
   * - 4: Do not send alerts.
   * 
   * <props="china">When the alert status is 0, if the value of Level is P2, P3, or P4, an alert is triggered. If the value of Level is OK, the alert recovers to normal.
   * <props="intl">When the alert status is 0, if the value of Level is P4, an alert is triggered. If the value of Level is OK, the alert recovers to normal.
   * <props="partner">When the alert status is 0, if the value of Level is P4, an alert is triggered. If the value of Level is OK, the alert recovers to normal.
   * 
   * @example
   * 0
   */
  sendStatus?: string;
  /**
   * @remarks
   * The type of the alert rule. Valid values:
   * - METRIC: A time series metric alert rule.
   * 
   * @example
   * METRIC
   */
  sourceType?: string;
  /**
   * @remarks
   * The start timestamp for querying the alert history.
   * 
   * Unit: milliseconds.
   * 
   * You can query only the alert history within the last year. If the query time range exceeds one year, the `AlertLogList` response parameter is empty.
   * 
   * > The interval between the start time (`StartTime`) and the end time (`EndTime`) must be less than or equal to 15 days. You must specify both parameters or neither. If you do not specify them, the alert history within the last 15 minutes is queried by default.
   * 
   * @example
   * 1609988009694
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      contactGroup: 'ContactGroup',
      endTime: 'EndTime',
      eventType: 'EventType',
      groupBy: 'GroupBy',
      groupId: 'GroupId',
      lastMin: 'LastMin',
      level: 'Level',
      metricName: 'MetricName',
      namespace: 'Namespace',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      product: 'Product',
      regionId: 'RegionId',
      ruleId: 'RuleId',
      ruleName: 'RuleName',
      searchKey: 'SearchKey',
      sendStatus: 'SendStatus',
      sourceType: 'SourceType',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactGroup: 'string',
      endTime: 'number',
      eventType: 'string',
      groupBy: 'string',
      groupId: 'string',
      lastMin: 'string',
      level: 'string',
      metricName: 'string',
      namespace: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      product: 'string',
      regionId: 'string',
      ruleId: 'string',
      ruleName: 'string',
      searchKey: 'string',
      sendStatus: 'string',
      sourceType: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

