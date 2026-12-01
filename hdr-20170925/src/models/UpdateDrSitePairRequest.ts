// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDrSitePairRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the primary site.
   * 
   * This parameter is required.
   * 
   * @example
   * Product
   */
  primarySiteName?: string;
  /**
   * @remarks
   * The name of the secondary site.
   * 
   * This parameter is required.
   * 
   * @example
   * DR
   */
  secondarySiteName?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * This parameter is required.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      primarySiteName: 'PrimarySiteName',
      secondarySiteName: 'SecondarySiteName',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      primarySiteName: 'string',
      secondarySiteName: 'string',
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

