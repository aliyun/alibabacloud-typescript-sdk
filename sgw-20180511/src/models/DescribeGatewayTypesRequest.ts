// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayTypesRequest extends $dara.Model {
  /**
   * @remarks
   * The location of the gateway. Valid values:
   * 
   * - Cloud: a cloud gateway.
   * - On_Premise: an on-premises gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * Cloud
   */
  gatewayLocation?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayLocation: 'GatewayLocation',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayLocation: 'string',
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

