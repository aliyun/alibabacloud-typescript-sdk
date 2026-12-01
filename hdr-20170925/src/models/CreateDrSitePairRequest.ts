// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDrSitePairRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically create a VPC. This feature is not yet available.
   */
  autoCreateDrVpc?: boolean;
  /**
   * @remarks
   * The ID of the production cloud.
   * 
   * @example
   * uniq
   */
  primarySiteCloudId?: string;
  /**
   * @remarks
   * The name of the production site.
   * 
   * This parameter is required.
   * 
   * @example
   * Product
   */
  primarySiteName?: string;
  /**
   * @remarks
   * The region of the production site.
   * 
   * @example
   * cn-hangzhou
   */
  primarySiteRegionId?: string;
  /**
   * @remarks
   * on_premise, cloud
   * 
   * This parameter is required.
   * 
   * @example
   * cloud
   */
  primarySiteType?: string;
  /**
   * @remarks
   * The VPC ID of the production site.
   * 
   * @example
   * vpc-bp1yi846esc2y08m6ws
   */
  primarySiteVpcId?: string;
  /**
   * @remarks
   * The zone ID of the production site.
   * 
   * @example
   * cn-hangzhou-h
   */
  primarySiteZoneId?: string;
  /**
   * @remarks
   * hdr_cdp: CDP with agent, hdr_ebs: base on ebs block replication
   * 
   * This parameter is required.
   * 
   * @example
   * hdr_ebs
   */
  replicationType?: string;
  /**
   * @remarks
   * The ID of the disaster recovery cloud.
   * 
   * @example
   * uniq
   */
  secondarySiteCloudId?: string;
  /**
   * @remarks
   * The name of the disaster recovery site.
   * 
   * This parameter is required.
   * 
   * @example
   * DR
   */
  secondarySiteName?: string;
  /**
   * @remarks
   * The region of the disaster recovery site.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  secondarySiteRegionId?: string;
  /**
   * @remarks
   * on_premise, cloud
   * 
   * @example
   * cloud
   */
  secondarySiteType?: string;
  /**
   * @remarks
   * The VPC ID of the disaster recovery site.
   * 
   * @example
   * vpc-j6c9tjfhp3nd9bjxh73
   */
  secondarySiteVpcId?: string;
  /**
   * @remarks
   * The zone ID of the disaster recovery site.
   * 
   * @example
   * cn-shanghai-b
   */
  secondarySiteZoneId?: string;
  /**
   * @remarks
   * onpremise2cloud: non-cloud to aliyun, cloud2cloud: means region2region actually, but i18n key is already released, just follow., cross2cloud, zone2zone
   * 
   * This parameter is required.
   * 
   * @example
   * zone2zone
   */
  sitePairType?: string;
  static names(): { [key: string]: string } {
    return {
      autoCreateDrVpc: 'AutoCreateDrVpc',
      primarySiteCloudId: 'PrimarySiteCloudId',
      primarySiteName: 'PrimarySiteName',
      primarySiteRegionId: 'PrimarySiteRegionId',
      primarySiteType: 'PrimarySiteType',
      primarySiteVpcId: 'PrimarySiteVpcId',
      primarySiteZoneId: 'PrimarySiteZoneId',
      replicationType: 'ReplicationType',
      secondarySiteCloudId: 'SecondarySiteCloudId',
      secondarySiteName: 'SecondarySiteName',
      secondarySiteRegionId: 'SecondarySiteRegionId',
      secondarySiteType: 'SecondarySiteType',
      secondarySiteVpcId: 'SecondarySiteVpcId',
      secondarySiteZoneId: 'SecondarySiteZoneId',
      sitePairType: 'SitePairType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoCreateDrVpc: 'boolean',
      primarySiteCloudId: 'string',
      primarySiteName: 'string',
      primarySiteRegionId: 'string',
      primarySiteType: 'string',
      primarySiteVpcId: 'string',
      primarySiteZoneId: 'string',
      replicationType: 'string',
      secondarySiteCloudId: 'string',
      secondarySiteName: 'string',
      secondarySiteRegionId: 'string',
      secondarySiteType: 'string',
      secondarySiteVpcId: 'string',
      secondarySiteZoneId: 'string',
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

