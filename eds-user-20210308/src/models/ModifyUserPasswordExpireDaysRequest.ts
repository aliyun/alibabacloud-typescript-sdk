// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyUserPasswordExpireDaysRequest extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The list of usernames for which to set the password expiration period.
   * 
   * This parameter is required.
   */
  endUserIds?: string[];
  /**
   * @remarks
   * The password expiration period for the user, in days.
   * 
   * @example
   * 30
   */
  passwordExpireDays?: number;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      endUserIds: 'EndUserIds',
      passwordExpireDays: 'PasswordExpireDays',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      endUserIds: { 'type': 'array', 'itemType': 'string' },
      passwordExpireDays: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.endUserIds)) {
      $dara.Model.validateArray(this.endUserIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

