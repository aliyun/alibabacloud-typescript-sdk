// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyRCInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Valid values:
   * - **true** (default): enables automatic payment. Make sure that your account balance is sufficient.
   * - **false**: generates an order without deducting fees.
   * > If the balance of your payment method is insufficient, you can set the AutoPay parameter to false. An unpaid order is generated, and you can log on to the ApsaraDB RDS console to pay for the order.
   * >
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically use coupons. Valid values:
   * - **true**: yes. This is the default value.
   * - **false**: no.
   * 
   * > If you use a coupon and then downgrade the instance type, the amount deducted by the voucher is not refunded.
   * 
   * @example
   * true
   */
  autoUseCoupon?: boolean;
  /**
   * @remarks
   * The extended business information. Pass the information as a JSON-formatted string.
   * 
   * @example
   * {"rds_ai_app":"fvv_szgk"}
   */
  businessInfo?: string;
  /**
   * @remarks
   * The upgrade or downgrade direction of the instance. Valid values:
   * > You do not need to specify this parameter. The system automatically determines whether to upgrade or downgrade the instance. If you want to specify this parameter, follow these rules:
   * - **Up** (default): upgrades the instance type. Make sure that the balance of your payment method is sufficient.
   * - **Down**: downgrades the instance type. When the instance type specified by InstanceType is lower than the current instance type, set Direction to Down.
   * 
   * @example
   * Up
   */
  direction?: string;
  /**
   * @remarks
   * Specifies whether to perform a precheck on this operation. Valid values:
   * - **true**: performs a precheck without modifying the instance. The system checks items such as request parameters, request format, service limits, and inventory.
   * - **false**: sends a normal request and modifies the instance directly after the request passes the precheck. This is the default value.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-uf62br2491p5l****
   */
  instanceId?: string;
  /**
   * @remarks
   * The destination instance type. For more information about the resource specifications supported by ApsaraDB RDS Target instances, see [ApsaraDB RDS Target instance types](https://help.aliyun.com/document_detail/2844823.html).
   * 
   * @example
   * mysql.i8.large.2cm
   */
  instanceType?: string;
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
   * The restart time of the instance.
   * 
   * - If RebootWhenFinished is set to **false** and the instance is in the **Running** state, you **must** specify a restart time within 48 hours.
   * - Specify the time in the ISO 8601 standard in the `yyyy-MM-ddTHH:mmZ` format. The time must be in UTC.
   * 
   * @example
   * 2025-04-03T12:05Z
   */
  rebootTime?: string;
  /**
   * @remarks
   * Specifies whether to immediately restart the instance after the instance type change is complete. Valid values:
   * 
   * - **true**: yes. This is the default value.
   * - **false**: no.
   * 
   * > If the instance is in the **Stopped** state, it remains in the original state and is not restarted even if you set RebootWhenFinished=true.
   * 
   * @example
   * true
   */
  rebootWhenFinished?: boolean;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hagnzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      autoUseCoupon: 'AutoUseCoupon',
      businessInfo: 'BusinessInfo',
      direction: 'Direction',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
      instanceType: 'InstanceType',
      promotionCode: 'PromotionCode',
      rebootTime: 'RebootTime',
      rebootWhenFinished: 'RebootWhenFinished',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      autoUseCoupon: 'boolean',
      businessInfo: 'string',
      direction: 'string',
      dryRun: 'boolean',
      instanceId: 'string',
      instanceType: 'string',
      promotionCode: 'string',
      rebootTime: 'string',
      rebootWhenFinished: 'boolean',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

