// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairSecurityGroupMappingsRequest extends $dara.Model {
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
  /**
   * @remarks
   * The resource mapping type. Valid values:
   * - DR: production to disaster recovery
   * - DRILL: production to drill
   * - PRODUCT: non-cloud to Alibaba Cloud
   * Default value: DR.
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  static names(): { [key: string]: string } {
    return {
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sitePairId: 'string',
      siteScopeType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

