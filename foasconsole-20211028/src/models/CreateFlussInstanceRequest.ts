// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { FlussResourceSpec } from "./FlussResourceSpec";


export class CreateFlussInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the instance.
   * 
   * @example
   * false
   */
  autoRenew?: string;
  /**
   * @remarks
   * The subscription duration. The unit is specified by `PricingCycle`.
   * 
   * This parameter is required.
   * 
   * @example
   * 6
   */
  duration?: number;
  /**
   * @remarks
   * The resource specifications of the Fluss instance, including the specifications and quantity of TabletServers, the cloud disk capacity, and the fixed and elastic compute resources for lake-stream integration synchronization.
   * 
   * This parameter is required.
   */
  flussResourceSpec?: FlussResourceSpec;
  /**
   * @remarks
   * Specifies whether to enable cross-zone high-availability deployment.
   * 
   * @example
   * false
   */
  ha?: string;
  /**
   * @remarks
   * The name of the Fluss instance.
   * 
   * This parameter is required.
   * 
   * @example
   * fluss-test
   */
  instanceName?: string;
  /**
   * @remarks
   * The unit of the subscription duration. Only `Year` and `Month` are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Month
   */
  pricingCycle?: string;
  /**
   * @remarks
   * The coupon code used for this subscription.
   * 
   * @example
   * 500043499350689
   */
  promotionCode?: string;
  /**
   * @remarks
   * The ID of the region where the Fluss instance is created.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * Specifies whether to use a coupon for this subscription.
   */
  usePromotionCode?: boolean;
  /**
   * @remarks
   * The IDs of the vSwitches used to deploy the Fluss instance. Each vSwitch corresponds to a zone.
   * 
   * This parameter is required.
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) where the Fluss instance is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-2ze9xoh8qyt1rnxfmfcdi
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'AutoRenew',
      duration: 'Duration',
      flussResourceSpec: 'FlussResourceSpec',
      ha: 'Ha',
      instanceName: 'InstanceName',
      pricingCycle: 'PricingCycle',
      promotionCode: 'PromotionCode',
      region: 'Region',
      usePromotionCode: 'UsePromotionCode',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'string',
      duration: 'number',
      flussResourceSpec: FlussResourceSpec,
      ha: 'string',
      instanceName: 'string',
      pricingCycle: 'string',
      promotionCode: 'string',
      region: 'string',
      usePromotionCode: 'boolean',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
    };
  }

  validate() {
    if(this.flussResourceSpec && typeof (this.flussResourceSpec as any).validate === 'function') {
      (this.flussResourceSpec as any).validate();
    }
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

