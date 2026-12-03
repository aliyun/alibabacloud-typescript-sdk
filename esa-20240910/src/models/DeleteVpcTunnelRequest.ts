// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteVpcTunnelRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the VPC tunnel. The tunnel must be in the active state, and its routes must not be referenced by DNS records or source address pools.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpcTunnelId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

