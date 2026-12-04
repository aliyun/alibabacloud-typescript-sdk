// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateMultiOrderRequestOrderItemsComponents extends $dara.Model {
  /**
   * @remarks
   * The key of the module.
   * 
   * @example
   * RegionId
   */
  key?: string;
  /**
   * @remarks
   * The value of the module.
   * 
   * The sample values and valid values for each key of the monthly duration package for Enterprise Edition are as follows:
   * 
   * - RegionId: cn-shanghai
   * - InstanceType: eds.enterprise_office.4c8g
   * - DurationType (hours): [Enum] 
   *    - 120
   *    - 250
   * - OsType: [Enum] 
   *    - Windows
   *    - Linux
   * - RootDiskSize (GiB): 80
   * - RootDiskCategory: [Enum] 
   *    - cloud_efficiency (Ultra cloud disk)
   *    - cloud_auto (Auto cloud disk)
   *    - cloud_essd (Enhanced standard SSD, supported only by specific instance types)
   * - RootPerformanceLevel: [Enum] 
   *    - PL0
   *    - PL1
   *    - PL2
   *    - PL3
   * - DataDiskSize (GiB): Valid values are the same as those of RootDiskSize.
   * - DataDiskCategory: Valid values are the same as those of RootDiskCategory.
   * - DataPerformanceLevel: Valid values are the same as those of RootPerformanceLevel.
   * 
   * @example
   * cn-shanghai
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

export class CreateMultiOrderRequestOrderItems extends $dara.Model {
  /**
   * @remarks
   * The purchase quantity.
   * 
   * @example
   * 1
   */
  amount?: number;
  /**
   * @remarks
   * Specifies whether to enable automatic payment.
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal.
   * 
   * @example
   * false
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * Specifies whether to modify the configuration of the monthly duration package.
   * 
   * @example
   * true
   */
  buyChange?: boolean;
  /**
   * @remarks
   * The product modules.
   */
  components?: CreateMultiOrderRequestOrderItemsComponents[];
  /**
   * @remarks
   * The instance IDs.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The callback URL after the order is paid. Specify the URL to receive the payment result based on your business requirements.
   * 
   * @example
   * https://example.com/order/paid
   */
  paidCallBackUrl?: string;
  /**
   * @remarks
   * The subscription period. Valid values:
   * 
   * - When PeriodUnit is set to Year, valid values are 1, 2, 3, and 5.
   * 
   * - When PeriodUnit is set to Month, valid values are 1, 2, 3, and 6.
   * 
   * @example
   * 1
   */
  period?: number;
  /**
   * @remarks
   * The unit of the subscription period for subscription instances.
   * 
   * > This parameter is required only when the billing method of the instance is subscription. This parameter is case-sensitive. Make sure that the spelling is correct.
   * 
   * @example
   * Year
   */
  periodUnit?: string;
  /**
   * @remarks
   * The promotion ID.
   * 
   * @example
   * youhuiquan_promotion_option_id_for_blank
   */
  promotionId?: string;
  /**
   * @remarks
   * The resource IDs.
   * > For the monthly duration package, this parameter corresponds to the cloud computer ID. This parameter is required when OrderType is not set to create.
   */
  resourceIds?: string[];
  /**
   * @remarks
   * The resource type.
   * > This parameter is case-sensitive. Make sure that the spelling is correct.
   * 
   * This parameter is required.
   * 
   * @example
   * DurationPackage
   */
  resourceType?: string;
  /**
   * @remarks
   * The unified expiration date, which can be a day from the 1st to the 28th of a month. If this parameter is not specified, the standard renewal process is applied.
   * 
   * @example
   * 15
   */
  unifiedExpireDay?: number;
  static names(): { [key: string]: string } {
    return {
      amount: 'Amount',
      autoPay: 'AutoPay',
      autoRenew: 'AutoRenew',
      buyChange: 'BuyChange',
      components: 'Components',
      instanceIds: 'InstanceIds',
      paidCallBackUrl: 'PaidCallBackUrl',
      period: 'Period',
      periodUnit: 'PeriodUnit',
      promotionId: 'PromotionId',
      resourceIds: 'ResourceIds',
      resourceType: 'ResourceType',
      unifiedExpireDay: 'UnifiedExpireDay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amount: 'number',
      autoPay: 'boolean',
      autoRenew: 'boolean',
      buyChange: 'boolean',
      components: { 'type': 'array', 'itemType': CreateMultiOrderRequestOrderItemsComponents },
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      paidCallBackUrl: 'string',
      period: 'number',
      periodUnit: 'string',
      promotionId: 'string',
      resourceIds: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      unifiedExpireDay: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.components)) {
      $dara.Model.validateArray(this.components);
    }
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.resourceIds)) {
      $dara.Model.validateArray(this.resourceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateMultiOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The cookie information used for channel attribution. Specify this parameter if channel attribution information exists. Otherwise, you can leave it empty.
   * 
   * @example
   * channel=example
   */
  channelCookie?: string;
  /**
   * @remarks
   * The product information.
   */
  orderItems?: CreateMultiOrderRequestOrderItems[];
  /**
   * @remarks
   * The order type.
   * 
   * @example
   * create
   */
  orderType?: string;
  /**
   * @remarks
   * The extended properties.
   * 
   * @example
   * {"PackageUsedUpStrategyKey":"Postpaid"}
   */
  properties?: { [key: string]: string };
  /**
   * @remarks
   * The ID of the actual end user. This parameter is required when a reseller partner places an order.
   * 
   * @example
   * 100000000001
   */
  resellerOwnerUid?: number;
  static names(): { [key: string]: string } {
    return {
      channelCookie: 'ChannelCookie',
      orderItems: 'OrderItems',
      orderType: 'OrderType',
      properties: 'Properties',
      resellerOwnerUid: 'ResellerOwnerUid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelCookie: 'string',
      orderItems: { 'type': 'array', 'itemType': CreateMultiOrderRequestOrderItems },
      orderType: 'string',
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      resellerOwnerUid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.orderItems)) {
      $dara.Model.validateArray(this.orderItems);
    }
    if(this.properties) {
      $dara.Model.validateMap(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

