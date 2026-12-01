// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSitePairRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * This parameter is required.
   * 
   * @example
   * s-0003obqyc8f8a6u3bfw4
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

