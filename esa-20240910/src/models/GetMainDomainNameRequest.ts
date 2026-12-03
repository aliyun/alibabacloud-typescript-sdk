// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMainDomainNameRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the site. Set the value to the name of a site that is added to Edge Security Acceleration (ESA) within the current account. You can call the [ListSites](~~ListSites~~) operation to query site names. If the site does not exist, the operation returns a 404 SiteNotFound error.
   * 
   * This parameter is required.
   * 
   * @example
   * sub.example.com
   */
  siteName?: string;
  static names(): { [key: string]: string } {
    return {
      siteName: 'SiteName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      siteName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

