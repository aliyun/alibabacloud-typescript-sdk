// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCnameTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The custom domain name for which you want to query the verification token. Only standard lowercase ASCII domain names are supported. Uppercase letters and trailing periods (`.`) are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * logs.example.com
   */
  cname?: string;
  static names(): { [key: string]: string } {
    return {
      cname: 'cname',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cname: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

