// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTunnelRouteRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the tunnel route. The description can be up to 512 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Production cluster
   */
  description?: string;
  /**
   * @remarks
   * The ID of the tunnel route. Both the route and its parent tunnel must be in the active state.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234567891
   */
  tunnelRouteId?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      tunnelRouteId: 'TunnelRouteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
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

