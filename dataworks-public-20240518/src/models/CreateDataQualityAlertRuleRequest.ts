// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataQualityAlertRuleRequestNotificationReceivers extends $dara.Model {
  /**
   * @remarks
   * The additional configuration for the alert recipient. When `ReceiverType` is `DingdingUrl`, you can set this parameter to `{"atAll":true}` to mention all members.
   * 
   * @example
   * {"atAll":true}
   */
  extension?: string;
  /**
   * @remarks
   * The type of the alert recipient.
   * - AliUid
   * - WebhookUrl
   * - DingdingUrl
   * - WeixinUrl
   * - FeishuUrl
   * - TaskOwner
   * - DataQualityScanOwner
   * - ShiftSchedule
   * 
   * This parameter is required.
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

export class CreateDataQualityAlertRuleRequestNotification extends $dara.Model {
  /**
   * @remarks
   * The notification channels. You can combine email and SMS. Otherwise, specify only one channel.
   * 
   * This parameter is required.
   */
  channels?: string[];
  /**
   * @remarks
   * The list of alert recipients. Specify exactly one recipient.
   * 
   * This parameter is required.
   */
  receivers?: CreateDataQualityAlertRuleRequestNotificationReceivers[];
  static names(): { [key: string]: string } {
    return {
      channels: 'Channels',
      receivers: 'Receivers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channels: { 'type': 'array', 'itemType': 'string' },
      receivers: { 'type': 'array', 'itemType': CreateDataQualityAlertRuleRequestNotificationReceivers },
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

export class CreateDataQualityAlertRuleRequestTarget extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality scan to be monitored. Specify exactly one ID. You can use the `PageInfo.DataQualityScans[].Id` value returned by [ListDataQualityScans](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScans).
   * 
   * This parameter is required.
   */
  ids?: number[];
  /**
   * @remarks
   * The type of the monitored object. Only DataQualityScan is supported.
   * 
   * This parameter is required.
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

export class CreateDataQualityAlertRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The alert condition for the data quality monitoring alert rule.
   * 
   * This parameter is required.
   * 
   * @example
   * results.any { r -> r.status == \"fail\" && r.rule.severity == \"High\" }
   */
  condition?: string;
  /**
   * @remarks
   * The list of alert channels.
   * 
   * This parameter is required.
   */
  notification?: CreateDataQualityAlertRuleRequestNotification;
  /**
   * @remarks
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * The monitoring target for the data quality alert rule.
   * 
   * This parameter is required.
   */
  target?: CreateDataQualityAlertRuleRequestTarget;
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
      notification: 'Notification',
      projectId: 'ProjectId',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: 'string',
      notification: CreateDataQualityAlertRuleRequestNotification,
      projectId: 'number',
      target: CreateDataQualityAlertRuleRequestTarget,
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

