// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVpcTunnelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-1234-5678-9012-E1F2G3H4I5J6
   */
  requestId?: string;
  /**
   * @remarks
   * The VPC tunnel status.
   * 
   * @example
   * init
   */
  status?: string;
  /**
   * @remarks
   * The list of tunnel route IDs.
   * 
   * @example
   * [1234567891]
   */
  tunnelRouteIds?: number[];
  /**
   * @remarks
   * The VPC tunnel ID.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      status: 'Status',
      tunnelRouteIds: 'TunnelRouteIds',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      status: 'string',
      tunnelRouteIds: { 'type': 'array', 'itemType': 'number' },
      vpcTunnelId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tunnelRouteIds)) {
      $dara.Model.validateArray(this.tunnelRouteIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

