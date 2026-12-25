// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendItsmVerifyCodeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the contact who receives the verification code. When the verification code is sent by this ID, it is sent to the mobile phone number registered for the contact.
   * 
   * @example
   * 72f1c6e4-2b35-4d90-8fa1-eca70b439d26
   */
  contactId?: string;
  /**
   * @remarks
   * The mobile phone number used to receive the verification code in the H5 process. The number must match the registered and verified number of the contact. You can specify the country or region code by using `phoneCode`.
   * 
   * @example
   * 138****0000
   */
  phone?: string;
  /**
   * @remarks
   * The country code of the phone number, such as 86, 852, or 65. If this parameter is not specified or is set to 86, the number is considered a number in the Chinese mainland. If the value is not 86, the downstream service concatenates the number in the 00<country code><phone number> format.
   * 
   * @example
   * 86
   */
  phoneCode?: string;
  /**
   * @remarks
   * The H5 session token for ITSM. When sending a verification code by mobile phone number through an H5 session, pass this parameter together with `phone`.
   * 
   * @example
   * [REDACTED JWT]
   */
  session?: string;
  /**
   * @remarks
   * The name of the CloudMonitor workspace used when sending the verification code by contact ID. The H5 process uses the workspace in the session.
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

