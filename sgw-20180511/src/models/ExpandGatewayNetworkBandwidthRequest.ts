// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExpandGatewayNetworkBandwidthRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbv****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The new network bandwidth. Unit: Mbit/s. Valid values: a value that is greater than the current bandwidth up to 200.
   * 
   * > - This parameter is required.
   * > - The peak bandwidth is for reference only and does not indicate a service level agreement (SLA). It specifies the upper limit of the bandwidth.
   * 
   * @example
   * 10
   */
  newNetworkBandwidth?: number;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      newNetworkBandwidth: 'NewNetworkBandwidth',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      newNetworkBandwidth: 'number',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

