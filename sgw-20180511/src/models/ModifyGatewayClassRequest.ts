// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyGatewayClassRequest extends $dara.Model {
  /**
   * @remarks
   * The target specification for the gateway upgrade. You can call the DescribeGatewayModificationClasses operation to query the specifications to which the gateway can be upgraded. Valid values:
   * 
   * - Basic: Basic.
   * 
   * - Standard: Standard.
   * 
   * - Enhanced: Enhanced.
   * 
   * - Advanced: Advanced.
   * 
   * This parameter is required.
   * 
   * @example
   * Enhanced
   */
  gatewayClass?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-0001xv7580031yzun***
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

