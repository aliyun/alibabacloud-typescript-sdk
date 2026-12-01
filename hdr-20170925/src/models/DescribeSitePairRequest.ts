// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * This parameter is required.
   * 
   * @example
   * s-0007rvzart0c4cn130df
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      securityToken: 'SecurityToken',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityToken: 'string',
      sitePairId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

