// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeZoneMappingsRequest extends $dara.Model {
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
  /**
   * @remarks
   * The resource mapping type. Valid values: DR: production to disaster recovery. DRILL: production to drill. PRODUCT: non-cloud to Alibaba Cloud. Default value: DR.
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  /**
   * @remarks
   * The ID of the zone mapping.
   * 
   * @example
   * zm-00000000001
   */
  zoneMappingId?: string;
  static names(): { [key: string]: string } {
    return {
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
      zoneMappingId: 'ZoneMappingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sitePairId: 'string',
      siteScopeType: 'string',
      zoneMappingId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

