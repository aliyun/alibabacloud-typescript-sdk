// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteTunnelRouteResponseBody extends $dara.Model {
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
   * The status of the tunnel route.
   * 
   * @example
   * deleted
   */
  status?: string;
  /**
   * @remarks
   * The ID of the tunnel route.
   * 
   * @example
   * 1234567891
   */
  tunnelRouteId?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      status: 'Status',
      tunnelRouteId: 'TunnelRouteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      status: 'string',
      tunnelRouteId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

