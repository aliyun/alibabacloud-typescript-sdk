// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteNetworkMappingRequest extends $dara.Model {
  /**
   * @remarks
   * The network mapping ID.
   * 
   * @example
   * nm-000lzfxh3rh93zxxz39h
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
  static names(): { [key: string]: string } {
    return {
      networkMappingId: 'NetworkMappingId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkMappingId: 'string',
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

