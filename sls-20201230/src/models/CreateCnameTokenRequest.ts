// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCnameTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The custom domain name for which ownership is to be verified.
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

