// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAlertLogListResponseBodyAlertLogListDimensions extends $dara.Model {
  /**
   * @remarks
   * The key of the alerted resource.
   * 
   * @example
   * instanceId
   */
  key?: string;
  /**
   * @remarks
   * The value of the alerted resource.
   * 
   * @example
   * i-m5e1qg6uo38rztr4****
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class DescribeAlertLogListResponseBodyAlertLogListEscalation extends $dara.Model {
  /**
   * @remarks
   * The description of the rule that triggered the alert.
   * 
   * > This is the main body of the alert rule. When the monitoring data meets the alert conditions, the alert rule is triggered.
   * 
   * @example
   * $Average<90
   */
  expression?: string;
  /**
   * @remarks
   * The alert level and alert notification method. Valid values:
   * 
   * <props="china">- P2: Phone call, text message, email, and DingTalk chatbot.
   * 
   * <props="china">- P3: Text message, email, and DingTalk chatbot.
   * 
   * <props="china">- P4: Email and DingTalk chatbot.
   * 
   * <props="china">- OK: No alert.
   * 
   * <props="intl">- P4: Email and DingTalk chatbot.
   * 
   * <props="intl">- OK: No alert.
   * 
   * <props="partner">- P4: Email and DingTalk chatbot.
   * 
   * <props="partner">- OK: No alert.
   * 
   * @example
   * P4
   */
  level?: string;
  /**
   * @remarks
   * The number of alert retries.
   * 
   * @example
   * 1
   */
  times?: number;
  static names(): { [key: string]: string } {
    return {
      expression: 'Expression',
      level: 'Level',
      times: 'Times',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expression: 'string',
      level: 'string',
      times: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBodyAlertLogListExtendedInfo extends $dara.Model {
  /**
   * @remarks
   * The name of the extended field.
   * 
   * @example
   * userId
   */
  name?: string;
  /**
   * @remarks
   * The value of the extended field.
   * 
   * @example
   * 100931896542****
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class DescribeAlertLogListResponseBodyAlertLogListSendDetailChannelResultListResultList extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * - If `Channel` is set to `WEBHOOK`, the status code is 200 or 500.
   * 
   * - If `Channel` is set to `MAIL`, `SMS`, `SLS`, `ONCALL`, `FC`, or `MNS`, this parameter is not returned or is empty.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The details of the returned result.
   * 
   * @example
   * { }
   */
  detail?: string;
  /**
   * @remarks
   * The request ID returned when other Alibaba Cloud services are called.
   * 
   * @example
   * 0BDAF8A8-04DC-5F0C-90E4-724D42C4****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call to the target is successful. Valid values:
   * 
   * - true: Successful.
   * 
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The list of notification targets for the channel.
   */
  notifyTargetList?: string[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      detail: 'Detail',
      requestId: 'RequestId',
      success: 'Success',
      notifyTargetList: 'notifyTargetList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      detail: 'string',
      requestId: 'string',
      success: 'boolean',
      notifyTargetList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.notifyTargetList)) {
      $dara.Model.validateArray(this.notifyTargetList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBodyAlertLogListSendDetailChannelResultList extends $dara.Model {
  /**
   * @remarks
   * The alert push channel. Valid values:
   * 
   * - MAIL: Email.
   * 
   * - SMS: Text message.
   * 
   * - WEBHOOK: Alert callback.
   * 
   * - SLS: Simple Log Service.
   * 
   * - ONCALL: Phone call.
   * 
   * - FC: Function Compute.
   * 
   * - MNS: MSMQ.
   * 
   * @example
   * MAIL
   */
  channel?: string;
  /**
   * @remarks
   * The list of alert notification results sent by CloudMonitor to the channel.
   */
  resultList?: DescribeAlertLogListResponseBodyAlertLogListSendDetailChannelResultListResultList[];
  static names(): { [key: string]: string } {
    return {
      channel: 'Channel',
      resultList: 'ResultList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      resultList: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogListSendDetailChannelResultListResultList },
    };
  }

  validate() {
    if(Array.isArray(this.resultList)) {
      $dara.Model.validateArray(this.resultList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBodyAlertLogListSendDetail extends $dara.Model {
  /**
   * @remarks
   * The list of alert notification results by channel.
   */
  channelResultList?: DescribeAlertLogListResponseBodyAlertLogListSendDetailChannelResultList[];
  /**
   * @remarks
   * The status of the alert notification. Valid values:
   * 
   * - success: The notification is sent successfully.
   * 
   * - Error code: If a configuration error occurs, no notification list is generated and an error code is displayed.
   * 
   * @example
   * success
   */
  resultCode?: string;
  static names(): { [key: string]: string } {
    return {
      channelResultList: 'ChannelResultList',
      resultCode: 'ResultCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelResultList: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogListSendDetailChannelResultList },
      resultCode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.channelResultList)) {
      $dara.Model.validateArray(this.channelResultList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBodyAlertLogListSendResultList extends $dara.Model {
  /**
   * @remarks
   * The alert notification channel. Valid values:
   * - MAIL: Email.
   * - ALIIM: TradeManager.
   * - SMS: Text message.
   * - CALL: Phone call.
   * - DING: DingTalk chatbot.
   * - Merged: Merged alert.
   * 
   * @example
   * MAIL
   */
  key?: string;
  /**
   * @remarks
   * The Notification Recipient for the alert channel.
   */
  value?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBodyAlertLogListWebhookList extends $dara.Model {
  /**
   * @remarks
   * The status code of the alert callback.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The response message of the alert callback.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The URL of the alert callback.
   * 
   * @example
   * https://www.aliyun.com/webhook.html
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBodyAlertLogList extends $dara.Model {
  /**
   * @remarks
   * The timestamp when the alert is triggered.
   * 
   * Unit: milliseconds.
   * 
   * @example
   * 1610043776621
   */
  alertTime?: string;
  /**
   * @remarks
   * The details of the matched alert blacklist.
   * 
   * @example
   * {"id":12****,"metricProject":"acs_ecs_dashboard","userId":173651113438****,"uuid":"8410dbbd-7d30-41c5-94cb-****","name":"alert-****","productCategory":"ecs","instances":[{"instanceId":"i-m5e1qg6uo38rztr4****"}],"metrics":null,"scopeType":"USER","scopeValue":"","startTime":"0001-01-01T00:00:00Z","endTime":"9999-12-31T23:59:59.999999999+08:00","effectiveTime":null,"isEnable":true,"status":1,"gmtCreate":"2021-11-02T16:35:59+08:00","gmtModified":"2021-11-02T16:35:59+08:00","loadTime":"2021-11-02T16:36:15.213072177+08:00"}
   */
  blackListDetail?: string;
  /**
   * @remarks
   * The name of the matched alert blacklist.
   * 
   * @example
   * Black_Test
   */
  blackListName?: string;
  /**
   * @remarks
   * The UUID of the matched alert blacklist.
   * 
   * @example
   * 8410dbbd-7d30-41c5-94cb-****
   */
  blackListUUID?: string;
  /**
   * @remarks
   * The list of alert contacts to be notified by TradeManager.
   */
  contactALIIWWList?: string[];
  /**
   * @remarks
   * The list of alert contacts to be notified by DingTalk.
   */
  contactDingList?: string[];
  /**
   * @remarks
   * The list of alert contact groups.
   */
  contactGroups?: string[];
  /**
   * @remarks
   * The list of alert contacts to be notified by email.
   */
  contactMailList?: string[];
  /**
   * @remarks
   * The list of alert contacts to be notified by phone call.
   */
  contactOnCallList?: string[];
  /**
   * @remarks
   * The list of alert contacts to be notified by text message.
   */
  contactSMSList?: string[];
  /**
   * @remarks
   * The dimensions of the alerted resource.
   */
  dimensions?: DescribeAlertLogListResponseBodyAlertLogListDimensions[];
  /**
   * @remarks
   * The list of webhook URLs for alert contacts.
   */
  dingdingWebhookList?: string[];
  /**
   * @remarks
   * The rule that triggered the alert.
   */
  escalation?: DescribeAlertLogListResponseBodyAlertLogListEscalation;
  /**
   * @remarks
   * The name of the event.
   * 
   * @example
   * IOHang
   */
  eventName?: string;
  /**
   * @remarks
   * The extended information of the alert.
   */
  extendedInfo?: DescribeAlertLogListResponseBodyAlertLogListExtendedInfo[];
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
   * The name of the application group.
   * 
   * @example
   * ECS_Instances
   */
  groupName?: string;
  /**
   * @remarks
   * The ID of the resource.
   * 
   * @example
   * i-m5e1qg6uo38rztr4****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the resource.
   * 
   * @example
   * portalHost
   */
  instanceName?: string;
  /**
   * @remarks
   * The alert level and alert notification method. Valid values:
   * 
   * <props="china">- P2: Phone call, text message, email, and DingTalk chatbot.
   * 
   * <props="china">- P3: Text message, email, and DingTalk chatbot.
   * 
   * <props="china">- P4: Email and DingTalk chatbot.
   * 
   * <props="china">- OK: No alert.
   * 
   * <props="intl">- P4: Email and DingTalk chatbot.
   * 
   * <props="intl">- OK: No alert.
   * 
   * <props="partner">- P4: Email and DingTalk chatbot.
   * 
   * <props="partner">- OK: No alert.
   * 
   * @example
   * P4
   */
  level?: string;
  /**
   * @remarks
   * The change in the alert level. Valid values:
   * - `P4->OK`: The alert is cleared from the P4 level.
   * - `P4->P4`: The alert is triggered at the P4 level.
   * 
   * @example
   * P4->OK
   */
  levelChange?: string;
  /**
   * @remarks
   * The log ID.
   * 
   * @example
   * 7510****::e8a472a0-46ae-4ac0-84b1-e46be368****
   */
  logId?: string;
  /**
   * @remarks
   * The alert-related information, which is a JSON string.
   * 
   * @example
   * {"alertName":"e47aa0ac-4076-44db-a47d-d1083968****_Availability"}
   */
  message?: string;
  /**
   * @remarks
   * The name of the metric.
   * 
   * @example
   * cpu_total
   */
  metricName?: string;
  /**
   * @remarks
   * The namespace of the cloud service.
   * 
   * @example
   * acs_ecs_dashboard
   */
  namespace?: string;
  /**
   * @remarks
   * The identifier of the cloud service. Valid values:
   * 
   * - If the service is an Alibaba Cloud service, the value is the abbreviation of the service name, such as ECS.
   * 
   * - If the service is not an Alibaba Cloud service, the value is in the `acs_keyword` format, such as acs_networkmonitor.
   * 
   * @example
   * ECS
   */
  product?: string;
  /**
   * @remarks
   * The ID of the alert rule.
   * 
   * @example
   * d582b9e9-b1c1-4f17-9279-0fe7333a****_ResponseTime
   */
  ruleId?: string;
  /**
   * @remarks
   * The name of the alert rule.
   * 
   * @example
   * CPU utilization
   */
  ruleName?: string;
  /**
   * @remarks
   * The details of the alert notification result.
   */
  sendDetail?: DescribeAlertLogListResponseBodyAlertLogListSendDetail;
  /**
   * @remarks
   * The list of alert notification results.
   */
  sendResultList?: DescribeAlertLogListResponseBodyAlertLogListSendResultList[];
  /**
   * @remarks
   * The alert status. Valid values:
   * - 0: An alert is triggered or recovers to Normal.
   * - 1: Outside the effective period.
   * - 2: Mute period.
   * - 3: The host is restarting.
   * - 4: The system does not send alert notifications.
   * 
   * <props="china">If the alert status is 0 and the Level parameter is set to P2, P3, or P4, an alert is triggered. If the Level parameter is set to OK, the alert recovers to Normal.
   * <props="intl">If the alert status is 0 and the Level parameter is set to P4, an alert is triggered. If the Level parameter is set to OK, the alert recovers to Normal.
   * <props="partner">If the alert status is 0 and the Level parameter is set to P4, an alert is triggered. If the Level parameter is set to OK, the alert recovers to Normal.
   * 
   * @example
   * 0
   */
  sendStatus?: string;
  /**
   * @remarks
   * The list of webhook URLs for the alert callback.
   */
  webhookList?: DescribeAlertLogListResponseBodyAlertLogListWebhookList[];
  static names(): { [key: string]: string } {
    return {
      alertTime: 'AlertTime',
      blackListDetail: 'BlackListDetail',
      blackListName: 'BlackListName',
      blackListUUID: 'BlackListUUID',
      contactALIIWWList: 'ContactALIIWWList',
      contactDingList: 'ContactDingList',
      contactGroups: 'ContactGroups',
      contactMailList: 'ContactMailList',
      contactOnCallList: 'ContactOnCallList',
      contactSMSList: 'ContactSMSList',
      dimensions: 'Dimensions',
      dingdingWebhookList: 'DingdingWebhookList',
      escalation: 'Escalation',
      eventName: 'EventName',
      extendedInfo: 'ExtendedInfo',
      groupId: 'GroupId',
      groupName: 'GroupName',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      level: 'Level',
      levelChange: 'LevelChange',
      logId: 'LogId',
      message: 'Message',
      metricName: 'MetricName',
      namespace: 'Namespace',
      product: 'Product',
      ruleId: 'RuleId',
      ruleName: 'RuleName',
      sendDetail: 'SendDetail',
      sendResultList: 'SendResultList',
      sendStatus: 'SendStatus',
      webhookList: 'WebhookList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertTime: 'string',
      blackListDetail: 'string',
      blackListName: 'string',
      blackListUUID: 'string',
      contactALIIWWList: { 'type': 'array', 'itemType': 'string' },
      contactDingList: { 'type': 'array', 'itemType': 'string' },
      contactGroups: { 'type': 'array', 'itemType': 'string' },
      contactMailList: { 'type': 'array', 'itemType': 'string' },
      contactOnCallList: { 'type': 'array', 'itemType': 'string' },
      contactSMSList: { 'type': 'array', 'itemType': 'string' },
      dimensions: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogListDimensions },
      dingdingWebhookList: { 'type': 'array', 'itemType': 'string' },
      escalation: DescribeAlertLogListResponseBodyAlertLogListEscalation,
      eventName: 'string',
      extendedInfo: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogListExtendedInfo },
      groupId: 'string',
      groupName: 'string',
      instanceId: 'string',
      instanceName: 'string',
      level: 'string',
      levelChange: 'string',
      logId: 'string',
      message: 'string',
      metricName: 'string',
      namespace: 'string',
      product: 'string',
      ruleId: 'string',
      ruleName: 'string',
      sendDetail: DescribeAlertLogListResponseBodyAlertLogListSendDetail,
      sendResultList: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogListSendResultList },
      sendStatus: 'string',
      webhookList: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogListWebhookList },
    };
  }

  validate() {
    if(Array.isArray(this.contactALIIWWList)) {
      $dara.Model.validateArray(this.contactALIIWWList);
    }
    if(Array.isArray(this.contactDingList)) {
      $dara.Model.validateArray(this.contactDingList);
    }
    if(Array.isArray(this.contactGroups)) {
      $dara.Model.validateArray(this.contactGroups);
    }
    if(Array.isArray(this.contactMailList)) {
      $dara.Model.validateArray(this.contactMailList);
    }
    if(Array.isArray(this.contactOnCallList)) {
      $dara.Model.validateArray(this.contactOnCallList);
    }
    if(Array.isArray(this.contactSMSList)) {
      $dara.Model.validateArray(this.contactSMSList);
    }
    if(Array.isArray(this.dimensions)) {
      $dara.Model.validateArray(this.dimensions);
    }
    if(Array.isArray(this.dingdingWebhookList)) {
      $dara.Model.validateArray(this.dingdingWebhookList);
    }
    if(this.escalation && typeof (this.escalation as any).validate === 'function') {
      (this.escalation as any).validate();
    }
    if(Array.isArray(this.extendedInfo)) {
      $dara.Model.validateArray(this.extendedInfo);
    }
    if(this.sendDetail && typeof (this.sendDetail as any).validate === 'function') {
      (this.sendDetail as any).validate();
    }
    if(Array.isArray(this.sendResultList)) {
      $dara.Model.validateArray(this.sendResultList);
    }
    if(Array.isArray(this.webhookList)) {
      $dara.Model.validateArray(this.webhookList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAlertLogListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The alert history list.
   */
  alertLogList?: DescribeAlertLogListResponseBodyAlertLogList[];
  /**
   * @remarks
   * The status code.
   * 
   * > A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The specified resource is not found.
   */
  message?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1C4A3709-BF52-42EE-87B5-7435F0929585
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. Valid values:
   * 
   * - true: Successful.
   * 
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      alertLogList: 'AlertLogList',
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertLogList: { 'type': 'array', 'itemType': DescribeAlertLogListResponseBodyAlertLogList },
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.alertLogList)) {
      $dara.Model.validateArray(this.alertLogList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

