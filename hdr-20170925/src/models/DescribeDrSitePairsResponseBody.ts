// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDrSitePairsResponseBodySitePairsSitePairPrimarySiteInfo extends $dara.Model {
  /**
   * @remarks
   * The total disk capacity of protected instances in bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfProtectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of shadow ECS instances for protected instances in bytes. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfShadowServers?: number;
  /**
   * @remarks
   * The number of protected instances under the site pair.
   * 
   * @example
   * 1
   */
  numberOfProtectedServers?: number;
  /**
   * @remarks
   * The number of recovery points.
   * 
   * @example
   * 10
   */
  numberOfRecoveryPoints?: number;
  /**
   * @remarks
   * The number of shadow ECS instances for protected instances. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 0
   */
  numberOfShadowServers?: number;
  /**
   * @remarks
   * The number of unprotected instances under the site pair. Only ECS instances that have been added to the site pair are counted.
   * 
   * @example
   * 1
   */
  numberOfUnProtectedServers?: number;
  /**
   * @remarks
   * The ID of the security group.
   * 
   * @example
   * sg-bp1n7xtv3h1rnpxbvl
   */
  userSecurityGroupId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      diskSizeOfProtectedServers: 'DiskSizeOfProtectedServers',
      diskSizeOfShadowServers: 'DiskSizeOfShadowServers',
      numberOfProtectedServers: 'NumberOfProtectedServers',
      numberOfRecoveryPoints: 'NumberOfRecoveryPoints',
      numberOfShadowServers: 'NumberOfShadowServers',
      numberOfUnProtectedServers: 'NumberOfUnProtectedServers',
      userSecurityGroupId: 'UserSecurityGroupId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskSizeOfProtectedServers: 'number',
      diskSizeOfShadowServers: 'number',
      numberOfProtectedServers: 'number',
      numberOfRecoveryPoints: 'number',
      numberOfShadowServers: 'number',
      numberOfUnProtectedServers: 'number',
      userSecurityGroupId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDrSitePairsResponseBodySitePairsSitePairSecondarySiteInfo extends $dara.Model {
  /**
   * @remarks
   * The total disk capacity of protected instances in bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfProtectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of shadow ECS instances for protected instances in bytes. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfShadowServers?: number;
  /**
   * @remarks
   * The number of protected instances under the site pair.
   * 
   * @example
   * 1
   */
  numberOfProtectedServers?: number;
  /**
   * @remarks
   * The number of recovery points.
   * 
   * @example
   * 10
   */
  numberOfRecoveryPoints?: number;
  /**
   * @remarks
   * The number of shadow ECS instances for protected instances. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 0
   */
  numberOfShadowServers?: number;
  /**
   * @remarks
   * The number of unprotected instances under the site pair. Only ECS instances that have been added to the site pair are counted.
   * 
   * @example
   * 1
   */
  numberOfUnProtectedServers?: number;
  /**
   * @remarks
   * The ID of the security group.
   * 
   * @example
   * sg-bp1n7xtv3h1rnpxbvl
   */
  userSecurityGroupId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      diskSizeOfProtectedServers: 'DiskSizeOfProtectedServers',
      diskSizeOfShadowServers: 'DiskSizeOfShadowServers',
      numberOfProtectedServers: 'NumberOfProtectedServers',
      numberOfRecoveryPoints: 'NumberOfRecoveryPoints',
      numberOfShadowServers: 'NumberOfShadowServers',
      numberOfUnProtectedServers: 'NumberOfUnProtectedServers',
      userSecurityGroupId: 'UserSecurityGroupId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskSizeOfProtectedServers: 'number',
      diskSizeOfShadowServers: 'number',
      numberOfProtectedServers: 'number',
      numberOfRecoveryPoints: 'number',
      numberOfShadowServers: 'number',
      numberOfUnProtectedServers: 'number',
      userSecurityGroupId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDrSitePairsResponseBodySitePairsSitePairStatistics extends $dara.Model {
  /**
   * @remarks
   * The number of disks of protected instances under the site pair. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 1
   */
  diskCountOfProtectedServers?: number;
  /**
   * @remarks
   * The number of disks of unprotected instances under the site pair. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 1
   */
  diskCountOfUnprotectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of protected instances in bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfProtectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of shadow ECS instances for protected instances in bytes. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfShadowServers?: number;
  /**
   * @remarks
   * The total disk capacity of unprotected instances under the site pair in bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfUnprotectedServers?: number;
  /**
   * @remarks
   * The number of protected instances under the site pair.
   * 
   * @example
   * 1
   */
  numberOfProtectedServers?: number;
  /**
   * @remarks
   * The number of protection groups under the site pair. A single site pair supports up to 512 protection groups. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 1
   */
  numberOfProtectionGroups?: number;
  /**
   * @remarks
   * The number of recovery points.
   * 
   * @example
   * 10
   */
  numberOfRecoveryPoints?: number;
  /**
   * @remarks
   * The number of shadow ECS instances for protected instances. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 0
   */
  numberOfShadowServers?: number;
  /**
   * @remarks
   * The number of unprotected instances under the site pair. Only ECS instances that have been added to the site pair are counted.
   * 
   * @example
   * 1
   */
  numberOfUnProtectedServers?: number;
  static names(): { [key: string]: string } {
    return {
      diskCountOfProtectedServers: 'DiskCountOfProtectedServers',
      diskCountOfUnprotectedServers: 'DiskCountOfUnprotectedServers',
      diskSizeOfProtectedServers: 'DiskSizeOfProtectedServers',
      diskSizeOfShadowServers: 'DiskSizeOfShadowServers',
      diskSizeOfUnprotectedServers: 'DiskSizeOfUnprotectedServers',
      numberOfProtectedServers: 'NumberOfProtectedServers',
      numberOfProtectionGroups: 'NumberOfProtectionGroups',
      numberOfRecoveryPoints: 'NumberOfRecoveryPoints',
      numberOfShadowServers: 'NumberOfShadowServers',
      numberOfUnProtectedServers: 'NumberOfUnProtectedServers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskCountOfProtectedServers: 'number',
      diskCountOfUnprotectedServers: 'number',
      diskSizeOfProtectedServers: 'number',
      diskSizeOfShadowServers: 'number',
      diskSizeOfUnprotectedServers: 'number',
      numberOfProtectedServers: 'number',
      numberOfProtectionGroups: 'number',
      numberOfRecoveryPoints: 'number',
      numberOfShadowServers: 'number',
      numberOfUnProtectedServers: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDrSitePairsResponseBodySitePairsSitePair extends $dara.Model {
  /**
   * @remarks
   * The list of operations that can be performed on the site pair. CreateProtectionGroup is returned only when the site pair has zone mapping, vSwitch mapping, and security group mapping. Otherwise, an empty array is returned.
   */
  allowActions?: string[];
  /**
   * @remarks
   * The creation timestamp in seconds. The value is a 10-digit UNIX timestamp in UTC.
   * 
   * @example
   * 1739155241
   */
  createdTime?: number;
  /**
   * @remarks
   * The ID of the organization.
   * 
   * @example
   * 11
   */
  organizationId?: string;
  /**
   * @remarks
   * The ID of the production cloud.
   * 
   * @example
   * uniq
   */
  primaryCloudId?: string;
  /**
   * @remarks
   * The region ID of the production site.
   * 
   * @example
   * cn-hangzhou
   */
  primaryRegionId?: string;
  /**
   * @remarks
   * The brief statistics of the production site. The current site pair list query API returns a null object.
   */
  primarySiteInfo?: DescribeDrSitePairsResponseBodySitePairsSitePairPrimarySiteInfo;
  /**
   * @remarks
   * The name of the production site.
   * 
   * @example
   * Product
   */
  primarySiteName?: string;
  /**
   * @remarks
   * The type of the production site.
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
  primaryVpcId?: string;
  /**
   * @remarks
   * hdr_cdp: CDP with agent, hdr_ebs: base on ebs block replication
   * 
   * @example
   * hdr_ebs
   */
  replicationType?: string;
  /**
   * @remarks
   * The ID of the resource group to which the site pair belongs.
   * 
   * @example
   * 11
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the disaster recovery cloud.
   * 
   * @example
   * uniq
   */
  secondaryCloudId?: string;
  /**
   * @remarks
   * The region ID of the disaster recovery site.
   * 
   * @example
   * cn-shanghai
   */
  secondaryRegionId?: string;
  /**
   * @remarks
   * The brief statistics of the disaster recovery site. The current site pair list query API returns a null object.
   */
  secondarySiteInfo?: DescribeDrSitePairsResponseBodySitePairsSitePairSecondarySiteInfo;
  /**
   * @remarks
   * The name of the disaster recovery site.
   * 
   * @example
   * DR
   */
  secondarySiteName?: string;
  /**
   * @remarks
   * The type of the disaster recovery site.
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
  secondaryVpcId?: string;
  /**
   * @remarks
   * **[Deprecated]** The number of protected instances under the site pair.
   * 
   * @example
   * 1
   */
  serverCount?: number;
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  /**
   * @remarks
   * onpremise2cloud: non-cloud to aliyun, cloud2cloud: means region2region actually, but i18n key is already released, just follow., cross2cloud, zone2zone
   * 
   * @example
   * zone2zone
   */
  sitePairType?: string;
  /**
   * @remarks
   * The brief statistics of the site pair.
   */
  statistics?: DescribeDrSitePairsResponseBodySitePairsSitePairStatistics;
  /**
   * @remarks
   * The upgrade status of the site pair. Valid values: NonUpgradeable: Not upgradeable. Upgradeable: Upgradeable. UpgradeError: Upgrade error. WaitForRestart: Waiting for restart.
   * 
   * @example
   * NonUpgradeable
   */
  upgradeStatus?: string;
  /**
   * @remarks
   * The version of the site pair. The version increments when the site pair is modified.
   * 
   * @example
   * 34
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      allowActions: 'AllowActions',
      createdTime: 'CreatedTime',
      organizationId: 'OrganizationId',
      primaryCloudId: 'PrimaryCloudId',
      primaryRegionId: 'PrimaryRegionId',
      primarySiteInfo: 'PrimarySiteInfo',
      primarySiteName: 'PrimarySiteName',
      primarySiteType: 'PrimarySiteType',
      primaryVpcId: 'PrimaryVpcId',
      replicationType: 'ReplicationType',
      resourceGroupId: 'ResourceGroupId',
      secondaryCloudId: 'SecondaryCloudId',
      secondaryRegionId: 'SecondaryRegionId',
      secondarySiteInfo: 'SecondarySiteInfo',
      secondarySiteName: 'SecondarySiteName',
      secondarySiteType: 'SecondarySiteType',
      secondaryVpcId: 'SecondaryVpcId',
      serverCount: 'ServerCount',
      sitePairId: 'SitePairId',
      sitePairType: 'SitePairType',
      statistics: 'Statistics',
      upgradeStatus: 'UpgradeStatus',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowActions: { 'type': 'array', 'itemType': 'string' },
      createdTime: 'number',
      organizationId: 'string',
      primaryCloudId: 'string',
      primaryRegionId: 'string',
      primarySiteInfo: DescribeDrSitePairsResponseBodySitePairsSitePairPrimarySiteInfo,
      primarySiteName: 'string',
      primarySiteType: 'string',
      primaryVpcId: 'string',
      replicationType: 'string',
      resourceGroupId: 'string',
      secondaryCloudId: 'string',
      secondaryRegionId: 'string',
      secondarySiteInfo: DescribeDrSitePairsResponseBodySitePairsSitePairSecondarySiteInfo,
      secondarySiteName: 'string',
      secondarySiteType: 'string',
      secondaryVpcId: 'string',
      serverCount: 'number',
      sitePairId: 'string',
      sitePairType: 'string',
      statistics: DescribeDrSitePairsResponseBodySitePairsSitePairStatistics,
      upgradeStatus: 'string',
      version: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.allowActions)) {
      $dara.Model.validateArray(this.allowActions);
    }
    if(this.primarySiteInfo && typeof (this.primarySiteInfo as any).validate === 'function') {
      (this.primarySiteInfo as any).validate();
    }
    if(this.secondarySiteInfo && typeof (this.secondarySiteInfo as any).validate === 'function') {
      (this.secondarySiteInfo as any).validate();
    }
    if(this.statistics && typeof (this.statistics as any).validate === 'function') {
      (this.statistics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDrSitePairsResponseBodySitePairs extends $dara.Model {
  /**
   * @remarks
   * The list of site pairs.
   */
  sitePair?: DescribeDrSitePairsResponseBodySitePairsSitePair[];
  static names(): { [key: string]: string } {
    return {
      sitePair: 'SitePair',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sitePair: { 'type': 'array', 'itemType': DescribeDrSitePairsResponseBodySitePairsSitePair },
    };
  }

  validate() {
    if(Array.isArray(this.sitePair)) {
      $dara.Model.validateArray(this.sitePair);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDrSitePairsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. The value is 200 for a successful call, or a numeric string representing the error code for a failed call.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful for a successful call, or the error description for a failed call.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the current page in a paged query. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paged query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID. The ID is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * The list of site pairs.
   */
  sitePairs?: DescribeDrSitePairsResponseBodySitePairs;
  /**
   * @remarks
   * Indicates whether the call is successful. If the value is false, the gateway maps the error to an API error based on Code and Message.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records that meet the query conditions.
   * 
   * @example
   * 21
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      sitePairs: 'SitePairs',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      sitePairs: DescribeDrSitePairsResponseBodySitePairs,
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.sitePairs && typeof (this.sitePairs as any).validate === 'function') {
      (this.sitePairs as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

