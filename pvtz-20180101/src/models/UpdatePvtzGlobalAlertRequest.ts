// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePvtzGlobalAlertRequestAlertConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable DingTalk notifications. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  dingtalkNotice?: boolean;
  /**
   * @remarks
   * Specifies whether to enable email notifications. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   */
  emailNotice?: boolean;
  /**
   * @remarks
   * The alert event type. Valid values:
   * - resolve_success_decrease_ratio: A sudden drop in the DNS resolution success rate.
   * - resolve_qps_increase_ratio: A sudden increase in queries per second (QPS).
   * - resolve_qps_decrease_ratio: A sudden drop in QPS.
   * - resolve_rt_avg: The average DNS resolution latency exceeds the threshold.
   * 
   * @example
   * resolve_rt_avg
   */
  noticeType?: string;
  /**
   * @remarks
   * The QPS threshold.
   * 
   * @example
   * 10
   */
  qpsThreshold?: number;
  /**
   * @remarks
   * Specifies whether to enable SMS notifications. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * SMS notifications are disabled for users on the Alibaba Cloud International site.
   * 
   * @example
   * true
   */
  smsNotice?: boolean;
  /**
   * @remarks
   * The alert threshold. For a sudden drop in the DNS resolution success rate or a sudden increase or drop in QPS, enter a percentage value. For the average DNS resolution latency, enter a latency value in milliseconds.
   * 
   * @example
   * 150
   */
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      dingtalkNotice: 'DingtalkNotice',
      emailNotice: 'EmailNotice',
      noticeType: 'NoticeType',
      qpsThreshold: 'QpsThreshold',
      smsNotice: 'SmsNotice',
      threshold: 'Threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dingtalkNotice: 'boolean',
      emailNotice: 'boolean',
      noticeType: 'string',
      qpsThreshold: 'number',
      smsNotice: 'boolean',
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

export class UpdatePvtzGlobalAlertRequest extends $dara.Model {
  /**
   * @remarks
   * The supported language. Valid values:
   * - zh-CN: Chinese.
   * - en-US: English.
   * - ja: Japanese.
   * 
   * @example
   * zh-CN
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The list of global alert notification configurations.
   */
  alertConfig?: UpdatePvtzGlobalAlertRequestAlertConfig[];
  /**
   * @remarks
   * The list of contact groups that receive alert notifications.
   */
  alertGroup?: string[];
  /**
   * @remarks
   * The client token used for backend request tracking.
   * 
   * @example
   * 7b96f4c93d52450b8a6a19c720de4831
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      alertConfig: 'AlertConfig',
      alertGroup: 'AlertGroup',
      clientToken: 'ClientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      alertConfig: { 'type': 'array', 'itemType': UpdatePvtzGlobalAlertRequestAlertConfig },
      alertGroup: { 'type': 'array', 'itemType': 'string' },
      clientToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alertConfig)) {
      $dara.Model.validateArray(this.alertConfig);
    }
    if(Array.isArray(this.alertGroup)) {
      $dara.Model.validateArray(this.alertGroup);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

