// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetGatewayADInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbv****
   */
  gatewayId?: string;
  /**
   * @remarks
   * Specifies whether to enable the AD server. Valid values:
   * 
   * - true: enables the AD server.
   * - false (default): purges the AD server information.
   * 
   * >Notice: 
   * 
   * - If you want to enable the AD server, all parameters are required.
   * - If you want to disable the AD server, you only need to set IsEnabled to false.
   * 
   * </notice>
   * 
   * @example
   * true
   */
  isEnabled?: boolean;
  /**
   * @remarks
   * The password that is used to connect to the AD server. Valid values:
   * 
   * - If IsEnabled is set to false, you can leave this parameter empty.
   * - If IsEnabled is set to true, this parameter is required.
   * 
   * @example
   * 12****
   */
  password?: string;
  securityToken?: string;
  /**
   * @remarks
   * The IP address of the AD server. Valid values:
   * 
   * - If IsEnabled is set to false, you can leave this parameter empty.
   * - If IsEnabled is set to true, this parameter is required. You must enter a valid IP address that consists of digits and periods (.).
   * 
   * @example
   * 12.12.x.x
   */
  serverIp?: string;
  /**
   * @remarks
   * The username that is used to connect to the AD server. Valid values:
   * 
   * - If IsEnabled is set to false, you can leave this parameter empty.
   * - If IsEnabled is set to true, this parameter is required.
   * 
   * @example
   * ale****
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      isEnabled: 'IsEnabled',
      password: 'Password',
      securityToken: 'SecurityToken',
      serverIp: 'ServerIp',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      isEnabled: 'boolean',
      password: 'string',
      securityToken: 'string',
      serverIp: 'string',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

