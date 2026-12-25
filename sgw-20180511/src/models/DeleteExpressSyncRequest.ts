// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteExpressSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the express synchronization group.
   * 
   * This parameter is required.
   * 
   * @example
   * sync-0001xv7je357xn8tr***
   */
  expressSyncId?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      expressSyncId: 'ExpressSyncId',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expressSyncId: 'string',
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

