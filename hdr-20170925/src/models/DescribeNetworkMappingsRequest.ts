// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNetworkMappingsRequest extends $dara.Model {
  /**
   * @remarks
   * The vSwitch mapping ID.
   * 
   * @example
   * nm-000000000001
   */
  networkMappingId?: string;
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
   * - DR: Production to disaster recovery.
   * - DRILL: Production to drill.
   * - PRODUCT: Non-cloud to Alibaba Cloud.
   * Default value: DR.
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  /**
   * @remarks
   * The zone mapping ID.
   * 
   * @example
   * zm-000zdtbvh5vnhdbbdhnv
   */
  zoneMappingId?: string;
  static names(): { [key: string]: string } {
    return {
      networkMappingId: 'NetworkMappingId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
      zoneMappingId: 'ZoneMappingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkMappingId: 'string',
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

