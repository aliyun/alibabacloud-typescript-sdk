// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnregisterServerRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * This parameter is required.
   * 
   * @example
   * sr-000jf20efavec47ucq5g
   */
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      securityToken: 'SecurityToken',
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityToken: 'string',
      serverId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

