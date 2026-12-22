// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDomainResponseBody extends $dara.Model {
  /**
   * @remarks
   * The CNAME address assigned by WAF to the domain name.
   * 
   * > This parameter is returned only when the domain name is added to WAF in CNAME mode, which means the **AccessType** request parameter is set to **waf-cloud-dns**.
   * 
   * @example
   * mmspx7qhfvnfzggheh1g2wnbhog66vcv.****.com
   */
  cname?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19****5EB0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      cname: 'Cname',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cname: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

