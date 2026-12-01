// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSitePairRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the primary site.
   * 
   * @example
   * Hangzhou Zone G
   */
  primarySiteName?: string;
  /**
   * @remarks
   * The region ID of the primary site.
   * 
   * @example
   * cn-shanghai
   */
  primarySiteRegionId?: string;
  /**
   * @remarks
   * The type of the primary site.
   * 
   * @example
   * cloud
   */
  primarySiteType?: string;
  /**
   * @remarks
   * The VPC ID of the primary site.
   * 
   * @example
   * vpc-uf6j3rao8wkr7hb4uopv2
   */
  primarySiteVpcId?: string;
  /**
   * @remarks
   * The zone ID of the primary site. This parameter is valid only when the site pair type is cross-zone disaster recovery.
   * 
   * @example
   * cn-hangzhou-g
   */
  primarySiteZoneId?: string;
  /**
   * @remarks
   * The name of the secondary site.
   * 
   * @example
   * Hangzhou Zone F
   */
  secondarySiteName?: string;
  /**
   * @remarks
   * The region ID of the secondary site.
   * 
   * @example
   * cn-hangzhou
   */
  secondarySiteRegionId?: string;
  /**
   * @remarks
   * The type of the secondary site.
   * 
   * @example
   * cloud
   */
  secondarySiteType?: string;
  /**
   * @remarks
   * The VPC ID of the secondary site.
   * 
   * @example
   * vpc-bp1wu55gbyqd7gh3yu3ey
   */
  secondarySiteVpcId?: string;
  /**
   * @remarks
   * The zone ID of the secondary site. This parameter is valid only when the site pair type is cross-zone disaster recovery.
   * 
   * @example
   * cn-hangzhou-i
   */
  secondarySiteZoneId?: string;
  securityToken?: string;
  /**
   * @remarks
   * The site pair type.
   * 
   * @example
   * cloud2cloud
   */
  sitePairType?: string;
  static names(): { [key: string]: string } {
    return {
      primarySiteName: 'PrimarySiteName',
      primarySiteRegionId: 'PrimarySiteRegionId',
      primarySiteType: 'PrimarySiteType',
      primarySiteVpcId: 'PrimarySiteVpcId',
      primarySiteZoneId: 'PrimarySiteZoneId',
      secondarySiteName: 'SecondarySiteName',
      secondarySiteRegionId: 'SecondarySiteRegionId',
      secondarySiteType: 'SecondarySiteType',
      secondarySiteVpcId: 'SecondarySiteVpcId',
      secondarySiteZoneId: 'SecondarySiteZoneId',
      securityToken: 'SecurityToken',
      sitePairType: 'SitePairType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      primarySiteName: 'string',
      primarySiteRegionId: 'string',
      primarySiteType: 'string',
      primarySiteVpcId: 'string',
      primarySiteZoneId: 'string',
      secondarySiteName: 'string',
      secondarySiteRegionId: 'string',
      secondarySiteType: 'string',
      secondarySiteVpcId: 'string',
      secondarySiteZoneId: 'string',
      securityToken: 'string',
      sitePairType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

