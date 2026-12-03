// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVpcTunnelRequest extends $dara.Model {
  /**
   * @remarks
   * The VPC tunnel ID.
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

