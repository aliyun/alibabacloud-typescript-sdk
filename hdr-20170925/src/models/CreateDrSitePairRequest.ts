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
   * The ID of the primary cloud.
   * 
   * @example
   * uniq
   */
  primarySiteCloudId?: string;
  /**
   * @remarks
   * The name of the primary site.
   * 
   * This parameter is required.
   * 
   * @example
   * Product
   */
  primarySiteName?: string;
  /**
   * @remarks
   * The region of the primary site.
   * 
   * @example
   * cn-hangzhou
   */
  primarySiteRegionId?: string;
  /**
   * @remarks
   * The type of the primary site. Valid values:
   * - cloud: Cloud.
   * - on_premise: On-premises data center.
   * 
   * This parameter is required.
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
   * vpc-bp1yi846esc2y08m6ws
   */
  primarySiteVpcId?: string;
  /**
   * @remarks
   * The zone ID of the primary site.
   * 
   * @example
   * cn-hangzhou-h
   */
  primarySiteZoneId?: string;
  /**
   * @remarks
   * The replication technology type. Valid values:
   * - hdr_ebs: Cloud disk asynchronous replication disaster recovery.
   * - hdr_cdp: Continuous replication disaster recovery.
   * 
   * This parameter is required.
   * 
   * @example
   * hdr_ebs
   */
  replicationType?: string;
  /**
   * @remarks
   * The ID of the secondary cloud.
   * 
   * @example
   * uniq
   */
  secondarySiteCloudId?: string;
  /**
   * @remarks
   * The name of the secondary site.
   * 
   * This parameter is required.
   * 
   * @example
   * DR
   */
  secondarySiteName?: string;
  /**
   * @remarks
   * The region of the secondary site.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  secondarySiteRegionId?: string;
  /**
   * @remarks
   * The type of the secondary site. Valid values:
   * - cloud: Cloud.
   * - on_premise: On-premises data center.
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
   * vpc-j6c9tjfhp3nd9bjxh73
   */
  secondarySiteVpcId?: string;
  /**
   * @remarks
   * The zone ID of the secondary site.
   * 
   * @example
   * cn-shanghai-b
   */
  secondarySiteZoneId?: string;
  /**
   * @remarks
   * The disaster recovery type. Valid values:
   * - zone2zone: Cross-zone disaster recovery.
   * - cloud2cloud: Cross-region disaster recovery.
   * - cross2cloud: Cross-cloud disaster recovery.
   * - onpremise2cloud: On-premises to Alibaba Cloud disaster recovery.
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

