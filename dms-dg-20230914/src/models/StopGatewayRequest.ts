// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StopGatewayRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * dg-nmz841r7b681****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The ID of the gateway node instance.
   * 
   * @example
   * dg-node-hvsGB7qVCaaW****-v-0
   */
  gatewayInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      gatewayInstanceId: 'GatewayInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      gatewayInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

