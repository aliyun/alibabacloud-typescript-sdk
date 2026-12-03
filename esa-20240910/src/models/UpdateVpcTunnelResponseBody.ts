// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateVpcTunnelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A1B2C3D4-1234-5678-9012-E1F2G3H4I5J6
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the VPC tunnel.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The ID of the VPC tunnel.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      status: 'Status',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      status: 'string',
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

