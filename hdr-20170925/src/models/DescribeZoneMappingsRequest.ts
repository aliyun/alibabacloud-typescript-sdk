// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeZoneMappingsRequest extends $dara.Model {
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

