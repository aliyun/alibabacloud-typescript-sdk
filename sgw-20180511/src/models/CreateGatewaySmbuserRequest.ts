// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGatewaySMBUserRequest extends $dara.Model {
  /**
   * @remarks
   * The gateway ID.
   * 
   * This parameter is required.
   * 
   * @example
   * gw-000eg44nmxbsfwbvq2**
   */
  gatewayId?: string;
  /**
   * @remarks
   * The SMB password. The password cannot be empty, and can contain letters, digits, and the following special characters: !, @, #, $, %, ^, &, and *.
   * 
   * This parameter is required.
   * 
   * @example
   * 123***
   */
  password?: string;
  securityToken?: string;
  /**
   * @remarks
   * The SMB username. The username must be 1 to 32 characters in length, and can contain letters, digits, hyphens (-), and underscores (_).
   * 
   * This parameter is required.
   * 
   * @example
   * alex
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      password: 'Password',
      securityToken: 'SecurityToken',
      username: 'Username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      password: 'string',
      securityToken: 'string',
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

