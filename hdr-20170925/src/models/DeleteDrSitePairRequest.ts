// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDrSitePairRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * This parameter is required.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

