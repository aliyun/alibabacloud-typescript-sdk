// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TransformDBInstanceToEcsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic payment for the order. Valid values:
   * 
   * - **true**: Enables automatic payment for the order.
   * - **false**: Requires manual payment for the order.
   * 
   * > Default value: **true**.
   * 
   * > The migration order for a pay-as-you-go instance is a zero-amount order and automatic payment is always applied. This parameter does not take effect.
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to use a coupon. Valid values:
   * - **default**: The default coupon.
   * - **youhuiquan_promotion_option_id_for_blank**: No coupon is used.
   * - Other values: A custom coupon.
   * 
   * @example
   * youhuiquan_promotion_option_id_for_blank
   */
  couponNo?: string;
  /**
   * @remarks
   * The ID of the local disk instance to be migrated.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-2zeb2d64cb46xxxx
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The target cloud disk storage type after migration. Valid values: **cloud_essd1** and **cloud_auto**.
   * > If this parameter is not specified, the system automatically selects a value. If instance storage capacity of the original instance is less than 40 GB, the default value is **cloud_essd1**. Otherwise, the default value is **cloud_auto**. If **cloud_auto** is selected, instance storage capacity must be at least 40 GB.
   * 
   * @example
   * cloud_auto
   */
  DBInstanceStorageType?: string;
  /**
   * @remarks
   * The effective period of the configuration change. Valid values:
   * - **Immediately**: Default value. Takes effect immediately.
   * - **MaintainTime**: Takes effect during the maintenance window of the instance.
   * - **TimePoint**: Takes effect at a specified point in time.
   * 
   * @example
   * Immediately
   */
  effectiveTime?: string;
  /**
   * @remarks
   * The type of the configuration change. Valid values:
   * 
   * - **UPGRADE**: Upgrades the configuration.
   * - **DOWNGRADE**: Downgrades the configuration.
   * 
   * > Only pay-as-you-go instances are supported.
   * 
   * > Default value: **UPGRADE**. Cross-architecture migration is processed as an upgrade. Set this parameter to UPGRADE.
   * 
   * @example
   * UPGRADE
   */
  orderType?: string;
  /**
   * @remarks
   * Instance storage capacity of the replica set. Unit: GB.
   * > If this parameter is not specified, instance storage capacity of the original instance remains unchanged. The specified value cannot be less than instance storage capacity of the original instance because downgrades are not supported. If the target storage type is **cloud_auto**, instance storage capacity must be at least 40 GB.
   * 
   * @example
   * 20
   */
  storage?: number;
  /**
   * @remarks
   * The target instance type for the cloud disk instance after migration. This parameter is required. The value must be a replica set instance type supported by the cloud disk architecture.
   * 
   * This parameter is required.
   * 
   * @example
   * mdb.shard.2x.2xlarge.d
   */
  targetClass?: string;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      couponNo: 'CouponNo',
      DBInstanceId: 'DBInstanceId',
      DBInstanceStorageType: 'DBInstanceStorageType',
      effectiveTime: 'EffectiveTime',
      orderType: 'OrderType',
      storage: 'Storage',
      targetClass: 'TargetClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      couponNo: 'string',
      DBInstanceId: 'string',
      DBInstanceStorageType: 'string',
      effectiveTime: 'string',
      orderType: 'string',
      storage: 'number',
      targetClass: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

