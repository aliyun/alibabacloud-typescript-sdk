// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGatewayCategoriesRequest extends $dara.Model {
  /**
   * @remarks
   * >Notice: 
   * 
   * - This parameter is required.
   * 
   * </notice>
   * 
   * The location of the gateway. Valid values:
   * 
   * - Cloud: an online gateway.
   * - On_Premise: an on-premises gateway.
   * 
   * @example
   * On_Premise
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

