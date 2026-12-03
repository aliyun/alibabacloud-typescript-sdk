// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PurchaseStaticIPInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The site instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * esa-site-23kde*****
   */
  siteInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      siteInstanceId: 'SiteInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      siteInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

