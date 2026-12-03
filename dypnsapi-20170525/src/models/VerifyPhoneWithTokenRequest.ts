// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyPhoneWithTokenRequest extends $dara.Model {
  ownerId?: number;
  /**
   * @remarks
   * The phone number to be verified.
   * 
   * This parameter is required.
   * 
   * @example
   * 1380000****
   */
  phoneNumber?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The phone number verification token obtained from JSSDK. The validity period and usage limits of the token are as follows:
   * - China Telecom: 10 minutes, can be used only once.
   * - China Unicom: 30 minutes, can be used only once.
   * - China Mobile: 2 minutes, can be used only once.
   * 
   * This parameter is required.
   * 
   * @example
   * Dfafdafad542****
   */
  spToken?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      phoneNumber: 'PhoneNumber',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      spToken: 'SpToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      phoneNumber: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      spToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

