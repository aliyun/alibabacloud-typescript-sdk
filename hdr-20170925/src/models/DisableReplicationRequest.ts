// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableReplicationRequest extends $dara.Model {
  /**
   * @remarks
   * Protected server ID.
   * 
   * @example
   * sr-000cvyfewfi6fzi9zoql
   */
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

