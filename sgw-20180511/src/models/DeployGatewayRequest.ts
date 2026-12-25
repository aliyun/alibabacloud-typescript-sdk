// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeployGatewayRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway class. Valid values:
   * 
   * - Basic
   * - Standard
   * - Enhanced
   * - Advanced
   * 
   * @example
   * Basic
   */
  gatewayClass?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0001xv7je3580031y***
   */
  gatewayId?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayClass: 'GatewayClass',
      gatewayId: 'GatewayId',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayClass: 'string',
      gatewayId: 'string',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

