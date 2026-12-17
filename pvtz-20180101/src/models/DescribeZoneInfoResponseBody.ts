// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeZoneInfoResponseBodyBindEdgeDnsClustersEdgeDnsCluster extends $dara.Model {
  clusterId?: string;
  clusterName?: string;
  clusterUserId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      clusterUserId: 'ClusterUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      clusterUserId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeZoneInfoResponseBodyBindEdgeDnsClusters extends $dara.Model {
  edgeDnsCluster?: DescribeZoneInfoResponseBodyBindEdgeDnsClustersEdgeDnsCluster[];
  static names(): { [key: string]: string } {
    return {
      edgeDnsCluster: 'EdgeDnsCluster',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edgeDnsCluster: { 'type': 'array', 'itemType': DescribeZoneInfoResponseBodyBindEdgeDnsClustersEdgeDnsCluster },
    };
  }

  validate() {
    if(Array.isArray(this.edgeDnsCluster)) {
      $dara.Model.validateArray(this.edgeDnsCluster);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeZoneInfoResponseBodyBindVpcsVpc extends $dara.Model {
  regionId?: string;
  regionName?: string;
  vpcId?: string;
  vpcName?: string;
  vpcType?: string;
  vpcUserId?: number;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      regionName: 'RegionName',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
      vpcType: 'VpcType',
      vpcUserId: 'VpcUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      regionName: 'string',
      vpcId: 'string',
      vpcName: 'string',
      vpcType: 'string',
      vpcUserId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeZoneInfoResponseBodyBindVpcs extends $dara.Model {
  vpc?: DescribeZoneInfoResponseBodyBindVpcsVpc[];
  static names(): { [key: string]: string } {
    return {
      vpc: 'Vpc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpc: { 'type': 'array', 'itemType': DescribeZoneInfoResponseBodyBindVpcsVpc },
    };
  }

  validate() {
    if(Array.isArray(this.vpc)) {
      $dara.Model.validateArray(this.vpc);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeZoneInfoResponseBody extends $dara.Model {
  bindEdgeDnsClusters?: DescribeZoneInfoResponseBodyBindEdgeDnsClusters;
  bindVpcs?: DescribeZoneInfoResponseBodyBindVpcs;
  /**
   * @remarks
   * The creation time. The time is displayed in UTC in the yyyy-MM-ddTHH:mmZ format.
   * 
   * @example
   * 2024-07-15T09:40Z
   */
  createTime?: string;
  /**
   * @remarks
   * The creation timestamp.
   * 
   * @example
   * 1721036404000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The creator of the zone.
   * 
   * @example
   * 141339776561****
   */
  creator?: string;
  /**
   * @remarks
   * The type of the creator.
   * 
   * @example
   * USER
   */
  creatorType?: string;
  /**
   * @remarks
   * The built-in authoritative zone group. Valid values:
   * 
   * - **NORMAL_ZONE**: Standard zone group.
   * - **FAST_ZONE**: Fast zone group.
   * 
   * @example
   * FAST_ZONE
   */
  dnsGroup?: string;
  /**
   * @remarks
   * Indicates whether the zone is switching zone groups (between the standard zone group and the fast zone group). Valid values:
   * 
   * - true: Switching.
   * - false: Not switching.
   * 
   * @example
   * false
   */
  dnsGroupChanging?: boolean;
  /**
   * @remarks
   * Indicates whether the zone is a reverse lookup zone. Valid values:
   * - true: Yes.
   * - false: No.
   * 
   * @example
   * false
   */
  isPtr?: boolean;
  /**
   * @remarks
   * Indicates whether recursive proxying for subdomains is enabled. Description:
   * 
   * - ZONE: Disabled. If a query is made for a non-existent subdomain under the domain name, NXDOMAIN is returned to indicate that the subdomain does not exist.
   * 
   * - RECORD: Enabled. If a query is made for a non-existent subdomain under the domain name, the system queries the forwarding and recursive modules in sequence and responds with the final resolution result.
   * 
   * @example
   * ZONE
   */
  proxyPattern?: string;
  /**
   * @remarks
   * The total number of DNS records configured for the zone.
   * 
   * @example
   * 5
   */
  recordCount?: number;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F73F41A3-B6DD-42CA-A793-FFF93277835D
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the zone belongs.
   * 
   * @example
   * rg-acfmykd63gt****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Indicates whether Secondary DNS is enabled. Valid values:
   * 
   * - **true**: Enabled.
   * - **false**: Disabled.
   * 
   * @example
   * false
   */
  slaveDns?: boolean;
  /**
   * @remarks
   * The update time. The time is displayed in UTC in the yyyy-MM-ddTHH:mmZ format.
   * 
   * @example
   * 2024-07-22T09:39Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The update timestamp.
   * 
   * @example
   * 1721641148000
   */
  updateTimestamp?: number;
  /**
   * @remarks
   * The ID of the zone.
   * 
   * @example
   * df2d03865266bd9842306db586d3****
   */
  zoneId?: string;
  /**
   * @remarks
   * The name of the zone.
   * 
   * @example
   * zone-test.cn
   */
  zoneName?: string;
  /**
   * @remarks
   * The tag of the zone.
   * 
   * @example
   * pvtz
   */
  zoneTag?: string;
  /**
   * @remarks
   * The zone type. Valid values:
   * - **AUTH_ZONE**: Authoritative zone.
   * - **CLOUD_PRODUCT_ZONE**: Cloud product authoritative zone.
   * 
   * @example
   * AUTH_ZONE
   */
  zoneType?: string;
  static names(): { [key: string]: string } {
    return {
      bindEdgeDnsClusters: 'BindEdgeDnsClusters',
      bindVpcs: 'BindVpcs',
      createTime: 'CreateTime',
      createTimestamp: 'CreateTimestamp',
      creator: 'Creator',
      creatorType: 'CreatorType',
      dnsGroup: 'DnsGroup',
      dnsGroupChanging: 'DnsGroupChanging',
      isPtr: 'IsPtr',
      proxyPattern: 'ProxyPattern',
      recordCount: 'RecordCount',
      remark: 'Remark',
      requestId: 'RequestId',
      resourceGroupId: 'ResourceGroupId',
      slaveDns: 'SlaveDns',
      updateTime: 'UpdateTime',
      updateTimestamp: 'UpdateTimestamp',
      zoneId: 'ZoneId',
      zoneName: 'ZoneName',
      zoneTag: 'ZoneTag',
      zoneType: 'ZoneType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindEdgeDnsClusters: DescribeZoneInfoResponseBodyBindEdgeDnsClusters,
      bindVpcs: DescribeZoneInfoResponseBodyBindVpcs,
      createTime: 'string',
      createTimestamp: 'number',
      creator: 'string',
      creatorType: 'string',
      dnsGroup: 'string',
      dnsGroupChanging: 'boolean',
      isPtr: 'boolean',
      proxyPattern: 'string',
      recordCount: 'number',
      remark: 'string',
      requestId: 'string',
      resourceGroupId: 'string',
      slaveDns: 'boolean',
      updateTime: 'string',
      updateTimestamp: 'number',
      zoneId: 'string',
      zoneName: 'string',
      zoneTag: 'string',
      zoneType: 'string',
    };
  }

  validate() {
    if(this.bindEdgeDnsClusters && typeof (this.bindEdgeDnsClusters as any).validate === 'function') {
      (this.bindEdgeDnsClusters as any).validate();
    }
    if(this.bindVpcs && typeof (this.bindVpcs as any).validate === 'function') {
      (this.bindVpcs as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

