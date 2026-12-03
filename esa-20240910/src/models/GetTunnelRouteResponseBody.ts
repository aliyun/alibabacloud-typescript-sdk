// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTunnelRouteResponseBodyReferencesOriginPools extends $dara.Model {
  /**
   * @remarks
   * The origin pool ID.
   * 
   * @example
   * 1234567893
   */
  originPoolId?: number;
  /**
   * @remarks
   * The origin pool name.
   * 
   * @example
   * pool-1
   */
  originPoolName?: string;
  static names(): { [key: string]: string } {
    return {
      originPoolId: 'OriginPoolId',
      originPoolName: 'OriginPoolName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originPoolId: 'number',
      originPoolName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTunnelRouteResponseBodyReferencesRecords extends $dara.Model {
  /**
   * @remarks
   * The record ID.
   * 
   * @example
   * 1234567892
   */
  recordId?: number;
  /**
   * @remarks
   * The record name.
   * 
   * @example
   * www.example.com
   */
  recordName?: string;
  static names(): { [key: string]: string } {
    return {
      recordId: 'RecordId',
      recordName: 'RecordName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      recordId: 'number',
      recordName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTunnelRouteResponseBodyReferences extends $dara.Model {
  /**
   * @remarks
   * The list of origin pools that reference the tunnel route.
   */
  originPools?: GetTunnelRouteResponseBodyReferencesOriginPools[];
  /**
   * @remarks
   * The list of DNS records that reference the tunnel route.
   */
  records?: GetTunnelRouteResponseBodyReferencesRecords[];
  /**
   * @remarks
   * The site ID.
   * 
   * @example
   * 1234567894
   */
  siteId?: number;
  /**
   * @remarks
   * The site name.
   * 
   * @example
   * example.com
   */
  siteName?: string;
  static names(): { [key: string]: string } {
    return {
      originPools: 'OriginPools',
      records: 'Records',
      siteId: 'SiteId',
      siteName: 'SiteName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originPools: { 'type': 'array', 'itemType': GetTunnelRouteResponseBodyReferencesOriginPools },
      records: { 'type': 'array', 'itemType': GetTunnelRouteResponseBodyReferencesRecords },
      siteId: 'number',
      siteName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.originPools)) {
      $dara.Model.validateArray(this.originPools);
    }
    if(Array.isArray(this.records)) {
      $dara.Model.validateArray(this.records);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTunnelRouteResponseBody extends $dara.Model {
  /**
   * @remarks
   * The creation time in UTC.
   * 
   * @example
   * 2025-01-01T00:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Production cluster
   */
  description?: string;
  /**
   * @remarks
   * The cloud resource identity. For ECS, ALB, NLB, CLB, and ENI, the value is the instance ID. For OSS, the value is the bucket name. For IpTarget, the value is the destination IP address in the VPC. For VpcDomain, the value is the domain name to parse in the VPC. For RDS, the value is the internal network connection domain name of the ApsaraDB RDS instance.
   * 
   * @example
   * i-bp1xxxxxxxx
   */
  endpoint?: string;
  /**
   * @remarks
   * The resources that reference the tunnel route, grouped by site. If no resources reference the route, an empty array is returned.
   */
  references?: GetTunnelRouteResponseBodyReferences[];
  /**
   * @remarks
   * The region where the cloud resource is located.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-1234-5678-9012-E1F2G3H4I5J6
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the tunnel route.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The tunnel route ID.
   * 
   * @example
   * 1234567891
   */
  tunnelRouteId?: number;
  /**
   * @remarks
   * The type of the cloud resource.
   * 
   * @example
   * ECS
   */
  type?: string;
  /**
   * @remarks
   * The update time in UTC.
   * 
   * @example
   * 2025-01-01T00:00:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The list of vSwitch IDs.
   * 
   * @example
   * ["vsw-bp1xxxxxxxx"]
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The instance ID of the VPC-connected instance where the cloud resource is located. This parameter is empty if not specified.
   * 
   * @example
   * vpc-bp1xxxxxxxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The parent VPC tunnel ID.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      endpoint: 'Endpoint',
      references: 'References',
      region: 'Region',
      requestId: 'RequestId',
      status: 'Status',
      tunnelRouteId: 'TunnelRouteId',
      type: 'Type',
      updateTime: 'UpdateTime',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      endpoint: 'string',
      references: { 'type': 'array', 'itemType': GetTunnelRouteResponseBodyReferences },
      region: 'string',
      requestId: 'string',
      status: 'string',
      tunnelRouteId: 'number',
      type: 'string',
      updateTime: 'string',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
      vpcTunnelId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.references)) {
      $dara.Model.validateArray(this.references);
    }
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

