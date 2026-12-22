// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePdnsUdpIpSegmentRequest extends $dara.Model {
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
   * The client IP validation token. The service uses this token to look up the cached client IP address. If a cache miss occurs, the client IP address in the request is used.
   * 
   * @example
   * test_token
   */
  ipToken?: string;
  /**
   * @remarks
   * Specifies the language for the response.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the IP address range.
   * 
   * @example
   * ali
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      ip: 'Ip',
      ipToken: 'IpToken',
      lang: 'Lang',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ip: 'string',
      ipToken: 'string',
      lang: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

