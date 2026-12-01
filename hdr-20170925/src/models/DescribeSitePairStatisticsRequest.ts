// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairStatisticsRequest extends $dara.Model {
  securityToken?: string;
  /**
   * @remarks
   * ID of the site pair.
   * 
   * @example
   * s-0005qxusucbp8acutbrv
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

