// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatSseHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The credential used to verify the ownership of the AccessKey (AK) identity. This parameter is automatically injected by the POP gateway during request forwarding. Callers do not need to pass this parameter.
   * 
   * @example
   * auto-injected-by-pop
   */
  akProven?: string;
  /**
   * @remarks
   * The language of the reply. Valid values: zh-CN (default, Chinese) and en (English). Language values starting with en are processed as English. Values such as zh, zh-CN, zh-Hans, and zh-SG are processed as Chinese. Other values fall back to Chinese.
   * 
   * @example
   * zh-CN
   */
  xAcsAcceptLanguage?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      akProven: 'AkProven',
      xAcsAcceptLanguage: 'x-acs-accept-language',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      akProven: 'string',
      xAcsAcceptLanguage: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

