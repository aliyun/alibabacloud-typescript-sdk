// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteTunnelRouteRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the tunnel route. Both the route and its parent tunnel must be in the active state, and the route must not be referenced.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567891
   */
  tunnelRouteId?: number;
  static names(): { [key: string]: string } {
    return {
      tunnelRouteId: 'TunnelRouteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

