// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOrCreateInvitationCodeRequest extends $dara.Model {
  /**
   * @remarks
   * The validity period in days from the current time. A value of -1 indicates that the code is permanently valid.
   * 
   * @example
   * 1
   */
  expireDays?: number;
  /**
   * @remarks
   * The validity period in minutes from the current time. A value of -1 indicates that the code is permanently valid.
   * 
   * @example
   * 10
   */
  expireMinutes?: number;
  /**
   * @remarks
   * The terminal group ID.
   * 
   * @example
   * tg-XXX
   */
  terminalGroupId?: string;
  /**
   * @remarks
   * The validity period type. If this parameter is not specified or is set to 1, the expiration time is calculated in days. If this parameter is set to 2, the expiration time is calculated in minutes.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      expireDays: 'ExpireDays',
      expireMinutes: 'ExpireMinutes',
      terminalGroupId: 'TerminalGroupId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireDays: 'number',
      expireMinutes: 'number',
      terminalGroupId: 'string',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

