// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateNetworkMappingRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the production site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The ID of the production site vSwitch.
   * 
   * @example
   * vsw-bp1fzplnv9tjfhp3nd9
   */
  primaryNetworkId?: string;
  /**
   * @remarks
   * The ID of the disaster recovery site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The ID of the disaster recovery site vSwitch.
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
   * The resource mapping type. Valid values: DR: from production to disaster recovery; DRILL: from production to drill; PRODUCT: from non-cloud to Alibaba Cloud. Default value: DR.
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  /**
   * @remarks
   * The ID of the zone mapping to which the network mapping belongs. A vSwitch mapping must belong to an existing zone mapping.
   * 
   * @example
   * zm-000zdtbvh5vnhdbbdhnv
   */
  zoneMappingId?: string;
  static names(): { [key: string]: string } {
    return {
      primaryInfrastructureId: 'PrimaryInfrastructureId',
      primaryNetworkId: 'PrimaryNetworkId',
      secondaryInfrastructureId: 'SecondaryInfrastructureId',
      secondaryNetworkId: 'SecondaryNetworkId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
      zoneMappingId: 'ZoneMappingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      primaryInfrastructureId: 'string',
      primaryNetworkId: 'string',
      secondaryInfrastructureId: 'string',
      secondaryNetworkId: 'string',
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

