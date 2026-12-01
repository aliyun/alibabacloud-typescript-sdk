// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReversedDisableReplicationRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * ID of the protected server.
   * 
   * @example
   * sr-000cm9ax8sh2i6pc16u9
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

