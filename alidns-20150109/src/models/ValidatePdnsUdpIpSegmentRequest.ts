// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidatePdnsUdpIpSegmentRequest extends $dara.Model {
  /**
   * @remarks
   * The IP address of the Public DNS enterprise recursive gateway.
   * 
   * @example
   * 39.165.97.159
   */
  ip?: string;
  /**
   * @remarks
   * The client IP validation token. The service uses this token to look up cached client IP addresses. If no match is found, the client IP address in the request is used.
   * 
   * @example
   * test_token
   */
  ipToken?: string;
  /**
   * @remarks
   * Specifies the language of the request and response messages. Valid values: zh for Chinese and en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      ip: 'Ip',
      ipToken: 'IpToken',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ip: 'string',
      ipToken: 'string',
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

