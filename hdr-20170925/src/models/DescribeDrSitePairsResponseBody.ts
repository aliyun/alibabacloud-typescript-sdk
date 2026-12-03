// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDrSitePairsResponseBodySitePairsSitePairPrimarySiteInfo extends $dara.Model {
  /**
   * @remarks
   * The total disk capacity of protected instances. Unit: bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfProtectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of shadow ECS instances for protected instances. Unit: bytes. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfShadowServers?: number;
  /**
   * @remarks
   * The number of protected instances in the site pair.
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
   * The number of unprotected instances in the site pair. Only ECS instances that have been added to the site pair are counted.
   * 
   * @example
   * 1
   */
  numberOfUnProtectedServers?: number;
  /**
   * @remarks
   * The security group ID.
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
   * The total disk capacity of protected instances. Unit: bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfProtectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of shadow ECS instances for protected instances. Unit: bytes. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfShadowServers?: number;
  /**
   * @remarks
   * The number of protected instances in the site pair.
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
   * The number of unprotected instances in the site pair. Only ECS instances that have been added to the site pair are counted.
   * 
   * @example
   * 1
   */
  numberOfUnProtectedServers?: number;
  /**
   * @remarks
   * The security group ID.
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
   * The number of disks of protected instances in the site pair. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 1
   */
  diskCountOfProtectedServers?: number;
  /**
   * @remarks
   * The number of disks of unprotected instances in the site pair. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 1
   */
  diskCountOfUnprotectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of protected instances. Unit: bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfProtectedServers?: number;
  /**
   * @remarks
   * The total disk capacity of shadow ECS instances for protected instances. Unit: bytes. This field is returned only in continuous replication disaster recovery scenarios.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfShadowServers?: number;
  /**
   * @remarks
   * The total disk capacity of unprotected instances in the site pair. Unit: bytes. The current site pair list query API does not return this statistical field.
   * 
   * @example
   * 42949672960
   */
  diskSizeOfUnprotectedServers?: number;
  /**
   * @remarks
   * The number of protected instances in the site pair.
   * 
   * @example
   * 1
   */
  numberOfProtectedServers?: number;
  /**
   * @remarks
   * The number of protection groups in the site pair. A single site pair supports up to 512 protection groups. The current site pair list query API does not return this statistical field.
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
   * The number of unprotected instances in the site pair. Only ECS instances that have been added to the site pair are counted.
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
   * The list of operations that can be executed on the site pair. CreateProtectionGroup is returned only when the site pair is active and has zone mapping (including the secondary zone), vSwitch mapping, and security group mapping configured. Otherwise, an empty array is returned.
   */
  allowActions?: string[];
  /**
   * @remarks
   * The creation timestamp. Unit: seconds. The value is a 10-digit UNIX timestamp in UTC.
   * 
   * @example
   * 1739155241
   */
  createdTime?: number;
  /**
   * @remarks
   * The organization ID.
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
   * The brief statistics information of the production site. The current site pair list query API returns a null object.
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
   * The replication technology type. Valid values:
   * - hdr_ebs: asynchronous cloud disk replication disaster recovery
   * - hdr_cdp: continuous replication disaster recovery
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
   * The brief statistics information of the disaster recovery site. The current site pair list query API returns a null object.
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
   * **[Deprecated]** The number of protected instances in the site pair.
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
   * The disaster recovery type. Valid values:
   * - zone2zone: cross-zone disaster recovery
   * - cloud2cloud: cross-region disaster recovery
   * - cross2cloud: cross-cloud disaster recovery
   * - onpremise2cloud: on-premises to Alibaba Cloud
   * 
   * @example
   * zone2zone
   */
  sitePairType?: string;
  /**
   * @remarks
   * The brief statistics information of the site pair.
   */
  statistics?: DescribeDrSitePairsResponseBodySitePairsSitePairStatistics;
  /**
   * @remarks
   * The upgrade status of the site pair. Valid values:
   * - NonUpgradeable: not upgradeable
   * - Upgradeable: upgradeable
   * - UpgradeError: upgrade error
   * - WaitForRestart: waiting for restart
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
   * The return code. The value is 200 if the call is successful, or a numeric string representing the error code if the call fails.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. The value is successful if the call is successful, or the error description if the call fails.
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
   * The number of entries to return on each page in a paged query. Default value: 10.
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
   * Indicates whether the call is successful. If the value is false, the gateway maps the response to an API error based on the Code and Message fields.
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

