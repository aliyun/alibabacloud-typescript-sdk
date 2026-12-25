// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyGatewayRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway description.
   * 
   * @example
   * DG_Test
   */
  gatewayDesc?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The gateway name.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  gatewayName?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayDesc: 'GatewayDesc',
      gatewayId: 'GatewayId',
      gatewayName: 'GatewayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayDesc: 'string',
      gatewayId: 'string',
      gatewayName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

