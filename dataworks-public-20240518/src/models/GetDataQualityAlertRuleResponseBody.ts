// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleNotificationReceivers extends $dara.Model {
  /**
   * @remarks
   * The additional configuration required for the alert recipient. When ReceiverType is set to DingdingUrl, you can set this parameter to `{"atAll":true}` to mention all members.
   * 
   * @example
   * {"atAll":true}
   */
  extension?: string;
  /**
   * @remarks
   * The type of the alert recipient. Valid values:
   * - ShiftSchedule
   * - WebhookUrl
   * - FeishuUrl
   * - TaskOwner
   * - WeixinUrl
   * - DingdingUrl
   * - DataQualityScanOwner
   * - AliUid
   * 
   * @example
   * TaskOwner
   */
  receiverType?: string;
  /**
   * @remarks
   * The value of the alert recipient.
   */
  receiverValues?: string[];
  static names(): { [key: string]: string } {
    return {
      extension: 'Extension',
      receiverType: 'ReceiverType',
      receiverValues: 'ReceiverValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extension: 'string',
      receiverType: 'string',
      receiverValues: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.receiverValues)) {
      $dara.Model.validateArray(this.receiverValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleNotification extends $dara.Model {
  /**
   * @remarks
   * The notification channels. You can combine email and SMS. Otherwise, specify only one channel.
   */
  channels?: string[];
  /**
   * @remarks
   * The list of recipients for this alert rule. The list contains one recipient.
   */
  receivers?: GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleNotificationReceivers[];
  static names(): { [key: string]: string } {
    return {
      channels: 'Channels',
      receivers: 'Receivers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channels: { 'type': 'array', 'itemType': 'string' },
      receivers: { 'type': 'array', 'itemType': GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleNotificationReceivers },
    };
  }

  validate() {
    if(Array.isArray(this.channels)) {
      $dara.Model.validateArray(this.channels);
    }
    if(Array.isArray(this.receivers)) {
      $dara.Model.validateArray(this.receivers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleTarget extends $dara.Model {
  /**
   * @remarks
   * The list of data quality monitoring IDs associated with this alert rule. The list contains one ID.
   */
  ids?: number[];
  /**
   * @remarks
   * The type of the monitored object. Only `DataQualityScan` is supported.
   * 
   * @example
   * DataQualityScan
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      ids: 'Ids',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ids: { 'type': 'array', 'itemType': 'number' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataQualityAlertRuleResponseBodyDataQualityAlertRule extends $dara.Model {
  /**
   * @remarks
   * The alert condition of the data quality alert rule.
   * 
   * @example
   * results.any { r -> r.status == \"fail\" && r.rule.severity == \"High\" }
   */
  condition?: string;
  /**
   * @remarks
   * The ID of the data quality alert rule.
   * 
   * @example
   * 21045
   */
  id?: number;
  /**
   * @remarks
   * The alert notification configuration.
   */
  notification?: GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleNotification;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * @example
   * 90912
   */
  projectId?: number;
  /**
   * @remarks
   * The target of the data quality alert rule.
   */
  target?: GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleTarget;
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
      id: 'Id',
      notification: 'Notification',
      projectId: 'ProjectId',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: 'string',
      id: 'number',
      notification: GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleNotification,
      projectId: 'number',
      target: GetDataQualityAlertRuleResponseBodyDataQualityAlertRuleTarget,
    };
  }

  validate() {
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    if(this.target && typeof (this.target as any).validate === 'function') {
      (this.target as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataQualityAlertRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data quality alert rule.
   */
  dataQualityAlertRule?: GetDataQualityAlertRuleResponseBodyDataQualityAlertRule;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0bc14115****159376359
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataQualityAlertRule: 'DataQualityAlertRule',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityAlertRule: GetDataQualityAlertRuleResponseBodyDataQualityAlertRule,
      requestId: 'string',
    };
  }

  validate() {
    if(this.dataQualityAlertRule && typeof (this.dataQualityAlertRule as any).validate === 'function') {
      (this.dataQualityAlertRule as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

