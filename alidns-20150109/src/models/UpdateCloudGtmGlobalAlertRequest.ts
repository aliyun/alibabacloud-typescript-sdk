// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCloudGtmGlobalAlertRequestAlertConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to configure DingTalk alert notifications. Valid values:
   * 
   * - true: Configured. A DingTalk notification is sent when an alert is triggered.
   * - false: Not configured.
   * 
   * @example
   * false
   */
  dingtalkNotice?: boolean;
  /**
   * @remarks
   * Specifies whether to configure email alert notifications. Valid values:
   * 
   * - true: Configured. An email notification is sent when an alert is triggered.
   * 
   * - false or null: Not configured.
   * 
   * @example
   * true
   */
  emailNotice?: boolean;
  /**
   * @remarks
   * The alert event type. Valid values:
   * 
   * - addr_alert: The address is unavailable.
   * 
   * - addr_resume: The address is available.
   * 
   * - addr_pool_unavailable: The address pool is unavailable.
   * 
   * - addr_pool_available: The address pool is available.
   * 
   * @example
   * addr_alert
   */
  noticeType?: string;
  /**
   * @remarks
   * The queries per second (QPS) threshold.
   * 
   * @example
   * 10
   */
  qpsThreshold?: number;
  /**
   * @remarks
   * Specifies whether to configure SMS alert notifications. Valid values:
   * 
   * - true: Configured. An SMS notification is sent when an alert is triggered.
   * - false or null: Not configured.
   * 
   * SMS notifications are supported only on the Alibaba Cloud China site and are not supported on the Alibaba Cloud International site.
   * 
   * @example
   * true
   */
  smsNotice?: boolean;
  /**
   * @remarks
   * The threshold. This parameter is supported only for spike and drop metrics.
   * 
   * @example
   * 100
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

export class UpdateCloudGtmGlobalAlertRequest extends $dara.Model {
  /**
   * @remarks
   * The language in which the response is returned. Valid values:
   * 
   * - zh-CN: Chinese.
   * 
   * - en-US: English.
   * 
   * @example
   * en-US
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The list of alert configurations.
   */
  alertConfig?: UpdateCloudGtmGlobalAlertRequestAlertConfig[];
  /**
   * @remarks
   * The list of alert notification groups.
   */
  alertGroup?: string[];
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can customize the value of this parameter, but you must ensure that it is unique among different requests. The value can be up to 64 ASCII characters in length.
   * 
   * @example
   * 1ae05db4-10e7-11ef-b126-00163e24**22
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
      alertConfig: { 'type': 'array', 'itemType': UpdateCloudGtmGlobalAlertRequestAlertConfig },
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

