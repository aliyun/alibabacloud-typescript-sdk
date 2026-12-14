// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEmailVerificationRequest extends $dara.Model {
  /**
   * @remarks
   * The email addresses to be deleted. Separate multiple email addresses with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * test1@aliyun.com,test2@aliyun.com
   */
  email?: string;
  /**
   * @remarks
   * The language of the error message returned by the API operation. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The IP address of the user. You can set this parameter to 127.0.0.1.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      email: 'Email',
      lang: 'Lang',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      email: 'string',
      lang: 'string',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

