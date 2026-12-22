// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsAppKeyRequest extends $dara.Model {
  /**
   * @remarks
   * The identifier of the Public DNS AppKey to query or manage.
   * 
   * @example
   * 123456_789012
   */
  appKeyId?: string;
  /**
   * @remarks
   * The verification code used to query the AppKey secret details.
   * 
   * @example
   * 123456
   */
  authCode?: string;
  /**
   * @remarks
   * Specifies the language for the request and response. Valid values: zh for Chinese, en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      appKeyId: 'AppKeyId',
      authCode: 'AuthCode',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeyId: 'string',
      authCode: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

