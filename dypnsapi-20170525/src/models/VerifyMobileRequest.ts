// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyMobileRequest extends $dara.Model {
  /**
   * @remarks
   * The value of the AccessCode parameter obtained by the client SDK, which is the token for local mobile phone number verification.
   * Token validity period and usage limits:
   * - China Telecom: 10 minutes. The token can be used only once.
   * - China Unicom: 30 minutes. The token can be used only once.
   * - China Mobile: 2 minutes. The token can be used only once.
   * 
   * This parameter is required.
   * 
   * @example
   * Dfafdafad542****
   */
  accessCode?: string;
  /**
   * @remarks
   * The external serial number.
   * 
   * @example
   * 123456
   */
  outId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The mobile phone number to be verified.
   * 
   * This parameter is required.
   * 
   * @example
   * 13800****00
   */
  phoneNumber?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accessCode: 'AccessCode',
      outId: 'OutId',
      ownerId: 'OwnerId',
      phoneNumber: 'PhoneNumber',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessCode: 'string',
      outId: 'string',
      ownerId: 'number',
      phoneNumber: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

