// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnbindTotpAuthenticatorRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The unique identifier of the OTP server. If this parameter is not specified, the default value is iauthn_totp (standard TOTP).
   * 
   * @example
   * iauthn_totp
   */
  totpAuthenticatorId?: string;
  /**
   * @remarks
   * UserID
   * 
   * This parameter is required.
   * 
   * @example
   * user_1asdfghjmnbcxxxxx
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      totpAuthenticatorId: 'TotpAuthenticatorId',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      totpAuthenticatorId: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

