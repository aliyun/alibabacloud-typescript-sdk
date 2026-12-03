// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTunnelRouteRequest extends $dara.Model {
  /**
   * @remarks
   * The tunnel route ID.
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

