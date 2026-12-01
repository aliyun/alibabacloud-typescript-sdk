// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TriggerReversedRegisterRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * ID of the protected server
   * 
   * @example
   * sr-0007rvzart0bneyhl4q1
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

