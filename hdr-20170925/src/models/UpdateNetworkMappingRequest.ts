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
   * The ID of the network mapping.
   * 
   * This parameter is required.
   * 
   * @example
   * nm-000lzfxh3rh93zxxz39h
   */
  networkMappingId?: string;
  /**
   * @remarks
   * The ID of the production site vSwitch.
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
   * The ID of the disaster recovery site vSwitch.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-j6cqa0wy6k4uqs0eyok
   */
  secondaryNetworkId?: string;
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
   * PRODUCT: non-cloud to aliyun, DR: product site on aliyun, also disaster site, DRILL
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

