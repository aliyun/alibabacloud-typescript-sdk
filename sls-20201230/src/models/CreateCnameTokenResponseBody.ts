// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCnameTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the verification token. The value is a UNIX timestamp in seconds. By default, the token expires 72 hours after it is created.
   * 
   * @example
   * 1796961600
   */
  expireTime?: number;
  /**
   * @remarks
   * The full TXT host record name that must be added to the DNS provider. The fixed format is `_dnsauth.<cname>`.
   * 
   * @example
   * _dnsauth.logs.example.com
   */
  hostRecord?: string;
  /**
   * @remarks
   * The system-generated domain ownership verification token, which is used as the DNS TXT record value.
   * 
   * @example
   * 76e45690f2f9a6d2bee909c7c8b19121
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'expireTime',
      hostRecord: 'hostRecord',
      token: 'token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'number',
      hostRecord: 'string',
      token: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

