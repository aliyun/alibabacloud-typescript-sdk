// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyNetworkPackageRequest extends $dara.Model {
  /**
   * @remarks
   * The peak public network bandwidth. Unit: Mbit/s.    
   * If the type is PayByTraffic, Internet bandwidth range is 10 to 200.
   * If the type is PayByBandwidth, Internet bandwidth range is 10 to 1000.
   * 
   * @example
   * 20
   */
  bandwidth?: number;
  /**
   * @remarks
   * The ID of the Internet access package.
   * 
   * This parameter is required.
   * 
   * @example
   * np-amtp8e8q1o9e4****
   */
  networkPackageId?: string;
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
  static names(): { [key: string]: string } {
    return {
      bandwidth: 'Bandwidth',
      networkPackageId: 'NetworkPackageId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidth: 'number',
      networkPackageId: 'string',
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

