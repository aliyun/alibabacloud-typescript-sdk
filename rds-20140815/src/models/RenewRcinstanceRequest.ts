// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RenewRCInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * 
   * - **true**: enables automatic payment. Make sure that your account balance is sufficient.
   * - **false**: generates an unpaid order without deducting fees.
   * 
   * 
   * 
   * 
   * > Default value: true. If the balance of your payment method is insufficient, you can change the AutoPay Settings to false to generate an unpaid order. Then, you can log on to the ApsaraDB RDS console to complete the payment.
   * >
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the instance. Valid values:
   * 
   * * **true**: yes.
   * * **false** (default): no.
   * 
   * @example
   * true
   */
  autoRenew?: string;
  /**
   * @remarks
   * Specifies whether to use vouchers. Valid values:
   * * **true** (default): uses vouchers.
   * * **false**: does not use vouchers.
   * 
   * @example
   * true
   */
  autoUseCoupon?: boolean;
  /**
   * @remarks
   * The additional information of the order.
   * 
   * @example
   * {\"promotion_input_param\":\"{\\\"promotionFilter\\\":{},\\\"promotionOptionCode\\\":\\\"youhui_quan\\\"}\"}
   */
  businessInfo?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must ensure that the token is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * ETnLKlblzczshOTUbOC****
   */
  clientToken?: string;
  /**
   * @remarks
   * The commodity code.
   * 
   * <props="china">Default value: **rds_customprepaid_public_cn**.
   * 
   * 
   * 
   * <props="intl">Default value: **rds_customprepaid_public_intl**.
   * 
   * This parameter is required.
   * 
   * @example
   * rds_customprepaid_public_**
   */
  commodityCode?: string;
  /**
   * @remarks
   * The ID of the RDS Custom instance.
   * 
   * @example
   * rc-dh2jf9n6j4s14926****
   */
  instanceId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The billing method of the target instance. Only **Prepaid** (subscription) is supported.
   * 
   * @example
   * Prepaid
   */
  payType?: string;
  /**
   * @remarks
   * Specifies whether to align the subscription period. Valid values:
   * 
   * - **true**: aligns the subscription period.
   * - **false** (default): does not align the subscription period.
   * 
   * @example
   * true
   */
  periodAlign?: boolean;
  /**
   * @remarks
   * The coupon code.
   * 
   * @example
   * 72329885****
   */
  promotionCode?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource.
   * 
   * @example
   * buy
   */
  resource?: string;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The unit of the subscription duration, which is the unit of the **UsedTime** parameter. Valid values:
   * 
   * - **1**: year
   * - **2** (default): month
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  timeType?: string;
  /**
   * @remarks
   * Specifies the subscription duration. Valid values:
   * * If the **TimeType** parameter is set to **1** (year), valid values are **1** to **5**.
   * * If the **TimeType** parameter is set to **2** (month), valid values are **1** to **11**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  usedTime?: string;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      autoRenew: 'AutoRenew',
      autoUseCoupon: 'AutoUseCoupon',
      businessInfo: 'BusinessInfo',
      clientToken: 'ClientToken',
      commodityCode: 'CommodityCode',
      instanceId: 'InstanceId',
      ownerId: 'OwnerId',
      payType: 'PayType',
      periodAlign: 'PeriodAlign',
      promotionCode: 'PromotionCode',
      regionId: 'RegionId',
      resource: 'Resource',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      timeType: 'TimeType',
      usedTime: 'UsedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      autoRenew: 'string',
      autoUseCoupon: 'boolean',
      businessInfo: 'string',
      clientToken: 'string',
      commodityCode: 'string',
      instanceId: 'string',
      ownerId: 'number',
      payType: 'string',
      periodAlign: 'boolean',
      promotionCode: 'string',
      regionId: 'string',
      resource: 'string',
      resourceOwnerAccount: 'string',
      timeType: 'string',
      usedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

