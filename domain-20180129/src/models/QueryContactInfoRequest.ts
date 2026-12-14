// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryContactInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the contact. Valid values:
   * - **registrant**: The domain name registrant.
   * - **tech**: The technical contact.
   * - **admin**: The administrative contact.
   * - **billing**: The billing contact.
   * 
   * This parameter is required.
   * 
   * @example
   * admin
   */
  contactType?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The language of the error message returned by the API. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * Default value: **en**.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The IP address of the user.
   * 
   * @example
   * 127.0.0.1
   */
  userClientIp?: string;
  static names(): { [key: string]: string } {
    return {
      contactType: 'ContactType',
      domainName: 'DomainName',
      lang: 'Lang',
      userClientIp: 'UserClientIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactType: 'string',
      domainName: 'string',
      lang: 'string',
      userClientIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

