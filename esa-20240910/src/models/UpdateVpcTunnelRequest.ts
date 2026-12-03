// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateVpcTunnelRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the VPC tunnel. The description can be up to 512 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Office VPC back-to-origin tunnel
   */
  description?: string;
  /**
   * @remarks
   * The ID of the VPC tunnel.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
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

