// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNetworkMappingRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the disaster recovery site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  drInfrastructureId?: string;
  /**
   * @remarks
   * The network mapping ID.
   * 
   * This parameter is required.
   * 
   * @example
   * nm-000lzfxh3rh93zxxz39h
   */
  networkMappingId?: string;
  /**
   * @remarks
   * The vSwitch ID of the production site.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-bp1fzplnv9tjfhp3nd9
   */
  primaryNetworkId?: string;
  /**
   * @remarks
   * The ID of the production site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  productInfrastructureId?: string;
  /**
   * @remarks
   * The vSwitch ID of the disaster recovery site.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-j6cqa0wy6k4uqs0eyok
   */
  secondaryNetworkId?: string;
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
      drInfrastructureId: 'DrInfrastructureId',
      networkMappingId: 'NetworkMappingId',
      primaryNetworkId: 'PrimaryNetworkId',
      productInfrastructureId: 'ProductInfrastructureId',
      secondaryNetworkId: 'SecondaryNetworkId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drInfrastructureId: 'string',
      networkMappingId: 'string',
      primaryNetworkId: 'string',
      productInfrastructureId: 'string',
      secondaryNetworkId: 'string',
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

