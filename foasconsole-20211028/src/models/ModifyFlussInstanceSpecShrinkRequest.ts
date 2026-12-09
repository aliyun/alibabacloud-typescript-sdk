// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyFlussInstanceSpecShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The target resource specifications after the modification. Specify the value based on the `FlussResourceSpec` structure. For example, you can specify the node specifications for TabletServer in the target specifications.
   * 
   * This parameter is required.
   */
  flussResourceSpecShrink?: string;
  /**
   * @remarks
   * The ID of the Apache Fluss instance whose resource specifications you want to modify.
   * 
   * This parameter is required.
   * 
   * @example
   * fluss-cn-gyj4k2tbg01
   */
  instanceId?: string;
  /**
   * @remarks
   * The coupon code used for this specification change.
   * 
   * @example
   * 500011220010099
   */
  promotionCode?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * Specifies whether to use a coupon for this specification change.
   */
  usePromotionCode?: boolean;
  static names(): { [key: string]: string } {
    return {
      flussResourceSpecShrink: 'FlussResourceSpec',
      instanceId: 'InstanceId',
      promotionCode: 'PromotionCode',
      region: 'Region',
      usePromotionCode: 'UsePromotionCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flussResourceSpecShrink: 'string',
      instanceId: 'string',
      promotionCode: 'string',
      region: 'string',
      usePromotionCode: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

