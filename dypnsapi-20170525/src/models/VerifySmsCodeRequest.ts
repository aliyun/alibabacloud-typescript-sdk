// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifySmsCodeRequest extends $dara.Model {
  /**
   * @remarks
   * The mobile phone number. This parameter is returned when the SMS verification code is obtained.
   * 
   * This parameter is required.
   * 
   * @example
   * 1321111****
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The verification code.
   * 
   * This parameter is required.
   * 
   * @example
   * 12****
   */
  smsCode?: string;
  /**
   * @remarks
   * The SMS token.
   * When you successfully call the operation for sending verification codes in the SMS verification code SDK, the end user receives an SMS verification code, and the SDK returns an SmsToken for SMS verification code validation. For Android clients, call the sendVerifyCode operation to send the verification code. For iOS clients, call the sendVerifyCodeWithTimeout operation to send the verification code. For more information, see [Integration overview](https://help.aliyun.com/document_detail/400434.html).
   * 
   * This parameter is required.
   * 
   * @example
   * sddsbvdbvjd****
   */
  smsToken?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumber: 'PhoneNumber',
      smsCode: 'SmsCode',
      smsToken: 'SmsToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumber: 'string',
      smsCode: 'string',
      smsToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

