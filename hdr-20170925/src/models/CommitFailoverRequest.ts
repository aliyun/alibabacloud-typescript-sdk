// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CommitFailoverRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * @example
   * sr-000bzkmmlwghq3soqry2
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

