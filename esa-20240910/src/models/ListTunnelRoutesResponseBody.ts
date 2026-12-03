// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTunnelRoutesResponseBodyTunnelRoutesReferencesOriginPools extends $dara.Model {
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

export class ListTunnelRoutesResponseBodyTunnelRoutesReferencesRecords extends $dara.Model {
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

export class ListTunnelRoutesResponseBodyTunnelRoutesReferences extends $dara.Model {
  /**
   * @remarks
   * The list of origin pools that reference the tunnel route.
   */
  originPools?: ListTunnelRoutesResponseBodyTunnelRoutesReferencesOriginPools[];
  /**
   * @remarks
   * The list of DNS records that reference the tunnel route.
   */
  records?: ListTunnelRoutesResponseBodyTunnelRoutesReferencesRecords[];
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
      originPools: { 'type': 'array', 'itemType': ListTunnelRoutesResponseBodyTunnelRoutesReferencesOriginPools },
      records: { 'type': 'array', 'itemType': ListTunnelRoutesResponseBodyTunnelRoutesReferencesRecords },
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

export class ListTunnelRoutesResponseBodyTunnelRoutes extends $dara.Model {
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
   * The cloud resource identity. For ECS, ALB, NLB, CLB, and ENI, this is the instance ID. For OSS, this is the bucket name. For IpTarget, this is the destination IP address in the VPC. For VpcDomain, this is the domain name that can be parsed in the VPC. For RDS, this is the internal network connection domain name of the RDS instance.
   * 
   * @example
   * i-bp1xxxxxxxx
   */
  endpoint?: string;
  /**
   * @remarks
   * The resources that reference the tunnel route, grouped by site. An empty array is returned if no resources reference the route.
   */
  references?: ListTunnelRoutesResponseBodyTunnelRoutesReferences[];
  /**
   * @remarks
   * The region where the cloud resource resides.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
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
   * The instance ID of the VPC-connected instance where the cloud resource resides. This parameter is empty if not specified.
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
      references: { 'type': 'array', 'itemType': ListTunnelRoutesResponseBodyTunnelRoutesReferences },
      region: 'string',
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

export class ListTunnelRoutesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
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
   * The total number of entries.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 1
   */
  totalPage?: number;
  /**
   * @remarks
   * The tunnel routes.
   */
  tunnelRoutes?: ListTunnelRoutesResponseBodyTunnelRoutes[];
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      totalPage: 'TotalPage',
      tunnelRoutes: 'TunnelRoutes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
      totalPage: 'number',
      tunnelRoutes: { 'type': 'array', 'itemType': ListTunnelRoutesResponseBodyTunnelRoutes },
    };
  }

  validate() {
    if(Array.isArray(this.tunnelRoutes)) {
      $dara.Model.validateArray(this.tunnelRoutes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

