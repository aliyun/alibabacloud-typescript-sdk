// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMobileAgentPackageRequestDisplayConfig extends $dara.Model {
  /**
   * @remarks
   * The display density, in dpi. Valid values: 120 to 600 (inclusive). The value must be an integer. This parameter is supported only for the matrix (CPS) form. If this parameter is specified for the instance group (VM) form, InvalidDpi is returned and no order is generated. The display density for the VM form is derived from the resolution.
   * 
   * @example
   * 480
   */
  dpi?: number;
  /**
   * @remarks
   * The resolution height, in pixels. The value must be an even number. The valid value range varies based on the fulfillment form: 300 to 3000 for the instance group (VM) form, and 480 to 2640 for the matrix (CPS) form. This parameter must be specified together with ResolutionWidth. The width and height are validated separately, and there are no restrictions on the aspect ratio or the size relationship between the width and height.
   * 
   * @example
   * 1920
   */
  resolutionHeight?: number;
  /**
   * @remarks
   * The resolution width, in pixels. The value must be an even number. The valid value range varies based on the fulfillment form: 300 to 3000 for the instance group (VM) form, and 480 to 2640 for the matrix (CPS) form. This parameter must be specified together with ResolutionHeight. If only one of them is specified, InvalidDisplayConfig is returned. If the value exceeds the valid range for the corresponding form, InvalidDisplayConfig is also returned and no order is generated.
   * 
   * @example
   * 1080
   */
  resolutionWidth?: number;
  static names(): { [key: string]: string } {
    return {
      dpi: 'Dpi',
      resolutionHeight: 'ResolutionHeight',
      resolutionWidth: 'ResolutionWidth',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dpi: 'number',
      resolutionHeight: 'number',
      resolutionWidth: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMobileAgentPackageRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. This parameter cannot be empty.
   * 
   * @example
   * key
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * value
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

export class CreateMobileAgentPackageRequest extends $dara.Model {
  /**
   * @remarks
   * The number of resource plans.
   * 
   * @example
   * 1
   */
  amount?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * 
   * - **true**: Automatic payment is enabled. Make sure that your account balance is sufficient.
   * - **false** (default): An order is generated but no payment is deducted.
   * 
   * > If the balance of your payment method is insufficient, you can set this parameter to false. In this case, an unpaid order is generated. You can log on to the WUYING Cloud Phone console to complete the payment.
   * >
   * 
   * @example
   * false
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the instance. Valid values:
   * 
   * * **true**: Yes.
   * * **false** (default): No.
   * 
   * @example
   * false
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The bandwidth plan ID.
   * 
   * @example
   * np-791ncq8qcuoop9hta
   */
  bandwidthPackageId?: string;
  /**
   * @remarks
   * The region where the instance resides. Only cn-hangzhou is supported.
   * 
   * @example
   * cn-hangzhou
   */
  bizRegionId?: string;
  /**
   * @remarks
   * The channel cookie, which is passed through to the sales system when an order is placed.
   * 
   * @example
   * JYL02g1WNiOzMFtNd0wapOUP6zbrMSJxjY1qmGvwNI4Z****5M6ApO6PeZBRMsj1JY1QMgv4ni4zmFTndmW6pO%3E%3R
   */
  channelCookie?: string;
  /**
   * @remarks
   * The order channel type.
   * 
   * @example
   * MobileAgent
   */
  cloudPhoneType?: string;
  /**
   * @remarks
   * The credit amount.
   * 
   * @example
   * 10000.0
   */
  creditAmount?: string;
  /**
   * @remarks
   * The credit limit configuration.
   * 
   * @example
   * 1
   */
  creditConfig?: string;
  /**
   * @remarks
   * The custom display configuration. This parameter is optional. If this parameter is not specified, the existing default display configuration is used. ResolutionWidth and ResolutionHeight must be specified in pairs. If only one of them is specified, InvalidDisplayConfig is returned. Dpi is supported only for the matrix (CPS) form. The instance group (VM) form does not support display density. If Dpi is specified for the VM form, InvalidDpi is returned because the display density for this form is derived from the resolution.
   */
  displayConfig?: CreateMobileAgentPackageRequestDisplayConfig;
  /**
   * @remarks
   * The image ID.
   * 
   * @example
   * imgc-075cllfeuazh0****
   */
  imageId?: string;
  /**
   * @remarks
   * The name of the node instance.
   * 
   * @example
   * CloudPhone
   */
  instanceName?: string;
  /**
   * @remarks
   * The specification of the resource plan.
   * 
   * @example
   * advanced
   */
  mobileAgentPackageSpec?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You do not need to specify this parameter.
   * 
   * @example
   * 2
   */
  packageSpecId?: number;
  /**
   * @remarks
   * The redirect URL for the payment success page.
   * 
   * @example
   * https://aim.wuying.aliyun.com/nodes
   */
  paidCallbackUrl?: string;
  /**
   * @remarks
   * The subscription period of the resource. The unit is specified by PeriodUnit.
   * 
   * @example
   * 1
   */
  period?: number;
  /**
   * @remarks
   * The unit of the subscription period of the resource. Valid values:
   * - **Month**: Month.
   * - **Year**: Year.
   * 
   * @example
   * Month
   */
  periodUnit?: string;
  /**
   * @remarks
   * The promotion ID.
   * 
   * @example
   * 50003308011****
   */
  promotionId?: string;
  /**
   * @remarks
   * The tags.
   */
  tag?: CreateMobileAgentPackageRequestTag[];
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      autoPay: 'AutoPay',
      autoRenew: 'AutoRenew',
      bandwidthPackageId: 'BandwidthPackageId',
      bizRegionId: 'BizRegionId',
      channelCookie: 'ChannelCookie',
      cloudPhoneType: 'CloudPhoneType',
      creditAmount: 'CreditAmount',
      creditConfig: 'CreditConfig',
      displayConfig: 'DisplayConfig',
      imageId: 'ImageId',
      instanceName: 'InstanceName',
      mobileAgentPackageSpec: 'MobileAgentPackageSpec',
      packageSpecId: 'PackageSpecId',
      paidCallbackUrl: 'PaidCallbackUrl',
      period: 'Period',
      periodUnit: 'PeriodUnit',
      promotionId: 'PromotionId',
      tag: 'Tag',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'string',
      autoPay: 'boolean',
      autoRenew: 'boolean',
      bandwidthPackageId: 'string',
      bizRegionId: 'string',
      channelCookie: 'string',
      cloudPhoneType: 'string',
      creditAmount: 'string',
      creditConfig: 'string',
      displayConfig: CreateMobileAgentPackageRequestDisplayConfig,
      imageId: 'string',
      instanceName: 'string',
      mobileAgentPackageSpec: 'string',
      packageSpecId: 'number',
      paidCallbackUrl: 'string',
      period: 'number',
      periodUnit: 'string',
      promotionId: 'string',
      tag: { 'type': 'array', 'itemType': CreateMobileAgentPackageRequestTag },
      zoneId: 'string',
    };
  }

  validate() {
    if(this.displayConfig && typeof (this.displayConfig as any).validate === 'function') {
      (this.displayConfig as any).validate();
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

