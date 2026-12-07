// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteInvitationCodeRequest extends $dara.Model {
  /**
   * @remarks
   * The desktop client management invitation code to delete.
   * 
   * @example
   * 000000
   */
  invitationCode?: string;
  static names(): { [key: string]: string } {
    return {
      invitationCode: 'InvitationCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invitationCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

