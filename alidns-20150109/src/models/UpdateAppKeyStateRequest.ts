// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAppKeyStateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the public DNS AppKey to query or operate.
   * 
   * @example
   * 123456_789012
   */
  appKeyId?: string;
  /**
   * @remarks
   * Specifies the language for requests and responses. Valid values: zh for Chinese, en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The target status of the AppKey. Valid values: OPENED indicates that the AppKey is enabled, and CLOSED indicates that the AppKey is disabled.
   * 
   * @example
   * OPENED
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      appKeyId: 'AppKeyId',
      lang: 'Lang',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKeyId: 'string',
      lang: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

