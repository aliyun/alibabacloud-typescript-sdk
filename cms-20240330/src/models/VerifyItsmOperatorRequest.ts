// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyItsmOperatorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the contact in the CloudMonitor Event Center, which is used to look up the mobile phone number that receives the verification code based on the contact.
   * 
   * @example
   * 11111111-2222-4333-8444-555555555555
   */
  contactId?: string;
  /**
   * @remarks
   * The mobile phone number used for H5 verification. The number must be the same as the registered and verified mobile phone number of the contact. The country or region code is specified by `phoneCode`.
   * 
   * @example
   * 138****0000
   */
  phone?: string;
  /**
   * @remarks
   * The country code of the phone number, such as 86, 852, or 65. If this parameter is not specified or is set to 86, the number is considered a phone number in the Chinese mainland. If the value is not 86, the downstream service concatenates the number in the 00<country code><phone number> format.
   * 
   * @example
   * 86
   */
  phoneCode?: string;
  /**
   * @remarks
   * The H5 session credential in the event notification. This parameter must be passed together with `phone` when verification is performed by using a mobile phone number.
   * 
   * @example
   * [REDACTED JWT]
   */
  session?: string;
  /**
   * @remarks
   * The workspace identifier of the CloudMonitor Event Center.
   * 
   * @example
   * default-cms-1234567890123456-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      contactId: 'contactId',
      phone: 'phone',
      phoneCode: 'phoneCode',
      session: 'session',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactId: 'string',
      phone: 'string',
      phoneCode: 'string',
      session: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

