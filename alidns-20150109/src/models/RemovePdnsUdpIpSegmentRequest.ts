// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemovePdnsUdpIpSegmentRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address of the enterprise recursive gateway for public DNS.
   * 
   * @example
   * 39.165.97.159
   */
  ip?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Valid values: zh: Chinese. en: English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      ip: 'Ip',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ip: 'string',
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

