// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDesktopChargeTypeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether automatic payment is enabled for the order fees when you change to the subscription billing method.
   * 
   * @example
   * false
   */
  autoPay?: boolean;
  /**
   * @remarks
   * The target billing method.
   * 
   * @example
   * PrePaid
   */
  chargeType?: string;
  /**
   * @remarks
   * The IDs of the cloud desktops. You can specify 1 to 20 IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * ["ecd-gx2x1dhsmucyy****"]
   */
  desktopId?: string[];
  /**
   * @remarks
   * The subscription duration of the cloud desktop when you change to the subscription billing method. The unit is specified by PeriodUnit. This parameter takes effect and is required only when ChargeType is set to PrePaid.
   * 
   * - If PeriodUnit is set to Week, the valid value is 1.
   * - If PeriodUnit is set to Month, valid values are 1, 2, 3, and 6.
   * - If PeriodUnit is set to Year, valid values are 1, 2, 3, 4, and 5.
   * 
   * @example
   * 1
   */
  period?: number;
  /**
   * @remarks
   * The unit of the subscription duration when you change to the subscription billing method.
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
   * 50003836003****
   */
  promotionId?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/196646.html) operation to query the regions supported by WUYING Workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The user ID of the resource owner in reseller mode. You do not need to specify this parameter if you are not in reseller mode.
   * 
   * @example
   * 1422724566551XXX
   */
  resellerOwnerUid?: number;
  /**
   * @remarks
   * > This parameter is in invitational preview and is not available to the public.
   * 
   * @example
   * 120
   */
  useDuration?: number;
  static names(): { [key: string]: string } {
    return {
      autoPay: 'AutoPay',
      chargeType: 'ChargeType',
      desktopId: 'DesktopId',
      period: 'Period',
      periodUnit: 'PeriodUnit',
      promotionId: 'PromotionId',
      regionId: 'RegionId',
      resellerOwnerUid: 'ResellerOwnerUid',
      useDuration: 'UseDuration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPay: 'boolean',
      chargeType: 'string',
      desktopId: { 'type': 'array', 'itemType': 'string' },
      period: 'number',
      periodUnit: 'string',
      promotionId: 'string',
      regionId: 'string',
      resellerOwnerUid: 'number',
      useDuration: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.desktopId)) {
      $dara.Model.validateArray(this.desktopId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

