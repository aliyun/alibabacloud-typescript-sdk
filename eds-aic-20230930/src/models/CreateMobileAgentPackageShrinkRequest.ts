// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMobileAgentPackageShrinkRequestTag extends $dara.Model {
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

export class CreateMobileAgentPackageShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The number of packages.
   * 
   * @example
   * 1
   */
  amount?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * 
   * - **true**: enables automatic payment. Make sure that your account balance is sufficient.
   * - **false** (default): generates an order without deducting the fee.
   * 
   * > If your payment method has an insufficient balance, you can set this parameter to false. An unpaid order is generated, and you can log on to the WUYING Cloud Phone console to complete the payment.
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
   * - **true**: yes.
   * - **false** (default): no.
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
   * The region where the instance is deployed. Only cn-hangzhou is supported.
   * 
   * @example
   * cn-hangzhou
   */
  bizRegionId?: string;
  /**
   * @example
   * JYL02g1WNiOzMFtNd0wapOUP6zbrMSJxjY1qmGvwNI4Z****5M6ApO6PeZBRMsj1JY1QMgv4ni4zmFTndmW6pO%3E%3R
   */
  channelCookie?: string;
  /**
   * @remarks
   * The order channel type, which is used to identify the actual product purchased in this package. The value is case-sensitive. Valid values: MobileAgent (default, uses the original order pipeline for MobileAgent packages) and CloudPhone (uses the traditional cloud phone instance group order pipeline, where aic-manager completes the order and provisioning). If an empty string or any other value is passed, a parameter error is returned instead of silently falling back to the default value.
   * 
   * @example
   * CloudPhone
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
   * The custom display configuration. This parameter is optional. If this parameter is not specified, the existing default display configuration is used. ResolutionWidth and ResolutionHeight must be specified in pairs. If only one of them is specified, InvalidDisplayConfig is returned. Dpi is supported only for the matrix (CPS) form. The instance group (VM) form does not support display density. If Dpi is specified for the VM form, InvalidDpi is returned, and the display density for this form is derived from the resolution.
   */
  displayConfigShrink?: string;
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
   * The specification of the package.
   * 
   * @example
   * advanced
   */
  mobileAgentPackageSpec?: string;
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
   * The subscription duration of the resource. The unit is specified by PeriodUnit.
   * 
   * @example
   * 1
   */
  period?: number;
  /**
   * @remarks
   * The unit of the subscription duration. Valid values:
   * - **Month**: month.
   * - **Year**: year.
   * 
   * @example
   * Month
   */
  periodUnit?: string;
  /**
   * @remarks
   * The ID of the promotion.
   * 
   * @example
   * 50003308011****
   */
  promotionId?: string;
  /**
   * @remarks
   * The tag.
   */
  tag?: CreateMobileAgentPackageShrinkRequestTag[];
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
      displayConfigShrink: 'DisplayConfig',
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
      displayConfigShrink: 'string',
      imageId: 'string',
      instanceName: 'string',
      mobileAgentPackageSpec: 'string',
      packageSpecId: 'number',
      paidCallbackUrl: 'string',
      period: 'number',
      periodUnit: 'string',
      promotionId: 'string',
      tag: { 'type': 'array', 'itemType': CreateMobileAgentPackageShrinkRequestTag },
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

