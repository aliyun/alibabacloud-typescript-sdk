// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOriginPoolResponseBodyOriginsAuthConf extends $dara.Model {
  /**
   * @remarks
   * The AccessKey required when AuthType is set to private_cross_account or private.
   * 
   * @example
   * yourAccessKeyID
   */
  accessKey?: string;
  /**
   * @remarks
   * The authentication type. Valid values:
   * 
   * - public: Public read/write. Used when the origin server is OSS or S3 and has public read/write permissions.
   * - private_same_account: Private same-account. Used when the origin server is OSS and the authentication type is same-account private authentication.
   * - private_cross_account: Private cross-account. Used when the origin server is OSS and the authentication type is cross-account private authentication.
   * - private: Private. Used when the origin server is S3 and the authentication type is private.
   * 
   * @example
   * public
   */
  authType?: string;
  /**
   * @remarks
   * The region of the origin server required when the origin server is AWS S3.
   * 
   * @example
   * us-east-1
   */
  region?: string;
  /**
   * @remarks
   * The SecretKey required when AuthType is set to private_cross_account or private.
   * 
   * @example
   * yourAccessKeySecret
   */
  secretKey?: string;
  /**
   * @remarks
   * The signature version required when the origin server is AWS S3.
   * 
   * @example
   * v4
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      accessKey: 'AccessKey',
      authType: 'AuthType',
      region: 'Region',
      secretKey: 'SecretKey',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKey: 'string',
      authType: 'string',
      region: 'string',
      secretKey: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBodyOriginsSourceInfo extends $dara.Model {
  /**
   * @remarks
   * The identifier of the cloud resource of the tunnel route, such as the instance ID, bucket name, IP address, or domain name.
   * 
   * @example
   * i-bp1xxxxxxxx
   */
  endpoint?: string;
  /**
   * @remarks
   * The region where the cloud resource of the tunnel route is located.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The ID of the referenced tunnel route.
   * 
   * @example
   * 1234567891
   */
  tunnelRouteId?: number;
  /**
   * @remarks
   * The cloud resource type of the tunnel route, such as ECS or NLB. This is different from the tunnel_route value of the origin server Type.
   * 
   * @example
   * ECS
   */
  type?: string;
  /**
   * @remarks
   * The list of vSwitch IDs specified for the tunnel route. This parameter is empty if not specified.
   */
  vSwitchIds?: string[];
  /**
   * @remarks
   * The instance ID of the VPC-connected instance specified for the tunnel routing. This parameter is empty if not specified.
   * 
   * @example
   * vpc-bp1xxxxxxxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The ID of the VPC tunnel to which the tunnel route belongs.
   * 
   * @example
   * 1234567890
   */
  vpcTunnelId?: number;
  static names(): { [key: string]: string } {
    return {
      endpoint: 'Endpoint',
      region: 'Region',
      tunnelRouteId: 'TunnelRouteId',
      type: 'Type',
      vSwitchIds: 'VSwitchIds',
      vpcId: 'VpcId',
      vpcTunnelId: 'VpcTunnelId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpoint: 'string',
      region: 'string',
      tunnelRouteId: 'number',
      type: 'string',
      vSwitchIds: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
      vpcTunnelId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBodyOrigins extends $dara.Model {
  /**
   * @remarks
   * The addresses of the origin server, such as www.example.com. If Type is set to tunnel_route, this parameter indicates the ID of the referenced tunnel routing.
   * 
   * @example
   * www.example.com
   */
  address?: string;
  /**
   * @remarks
   * The authentication information. If the origin server is OSS or S3 and requires authentication, you must pass the authentication configuration information.
   */
  authConf?: GetOriginPoolResponseBodyOriginsAuthConf;
  /**
   * @remarks
   * Indicates whether the origin server is enabled. Valid values:
   * 
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The request header included in back-to-origin requests. Only Host is supported.
   * 
   * @example
   * {
   *         "Host": [
   *           "example.com"
   *         ]
   *       }
   */
  header?: any;
  /**
   * @remarks
   * The ID of the origin server.
   * 
   * @example
   * 99750209487****
   */
  id?: number;
  /**
   * @remarks
   * The internal type of the origin server. This parameter is read-only and generated by the server. If Type is set to tunnel_route, tunnel_route is returned.
   * 
   * @example
   * tunnel_route
   */
  innerType?: string;
  /**
   * @remarks
   * The IP protocol version used for back-to-origin requests. Valid values:
   * - round_robin: Default policy. Randomly polls IPv4 or IPv6 origin servers.
   * - ipv4_first: Prioritizes IPv4 origin servers.
   * - ipv6_first: Prioritizes IPv6 origin servers.
   * - follow: Prioritizes the IP version used by the client.
   * 
   * @example
   * round_robin
   */
  ipVersionPolicy?: string;
  /**
   * @remarks
   * The name of the origin server.
   * 
   * @example
   * origin1
   */
  name?: string;
  /**
   * @remarks
   * The source information of the origin server. This parameter is read-only. If Type is set to tunnel_route, the server queries and populates this parameter based on the tunnel route ID in Address. You do not need to specify this parameter when creating or updating an origin server.
   */
  sourceInfo?: GetOriginPoolResponseBodyOriginsSourceInfo;
  /**
   * @remarks
   * The type of the origin server. Valid values:
   * 
   * - ip_domain: IP address or domain name origin server.
   * - OSS: OSS address origin server.
   * - S3: AWS S3 origin server.
   * - tunnel_route: Tunnel route origin server. For the actual cloud resource type, see SourceInfo.Type.
   * 
   * @example
   * ip_domain
   */
  type?: string;
  /**
   * @remarks
   * The weight. Valid values: integers from 0 to 100.
   * 
   * @example
   * 50
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      authConf: 'AuthConf',
      enabled: 'Enabled',
      header: 'Header',
      id: 'Id',
      innerType: 'InnerType',
      ipVersionPolicy: 'IpVersionPolicy',
      name: 'Name',
      sourceInfo: 'SourceInfo',
      type: 'Type',
      weight: 'Weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      authConf: GetOriginPoolResponseBodyOriginsAuthConf,
      enabled: 'boolean',
      header: 'any',
      id: 'number',
      innerType: 'string',
      ipVersionPolicy: 'string',
      name: 'string',
      sourceInfo: GetOriginPoolResponseBodyOriginsSourceInfo,
      type: 'string',
      weight: 'number',
    };
  }

  validate() {
    if(this.authConf && typeof (this.authConf as any).validate === 'function') {
      (this.authConf as any).validate();
    }
    if(this.sourceInfo && typeof (this.sourceInfo as any).validate === 'function') {
      (this.sourceInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBodyReferencesDnsRecords extends $dara.Model {
  /**
   * @remarks
   * The ID of the record.
   * 
   * @example
   * 104285288635****
   */
  id?: number;
  /**
   * @remarks
   * The name of the record.
   * 
   * @example
   * www.example.com
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBodyReferencesIPARecords extends $dara.Model {
  /**
   * @remarks
   * The ID of the record.
   * 
   * @example
   * 104285288635****
   */
  id?: number;
  /**
   * @remarks
   * The name of the record.
   * 
   * @example
   * ipa.example.com
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBodyReferencesLoadBalancers extends $dara.Model {
  /**
   * @remarks
   * The load balancing ID.
   * 
   * @example
   * 99874066052****
   */
  id?: number;
  /**
   * @remarks
   * The load balancing name.
   * 
   * @example
   * lb1.example.com
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBodyReferences extends $dara.Model {
  /**
   * @remarks
   * The list of Layer 7 records that use this origin address pool as the origin server.
   */
  dnsRecords?: GetOriginPoolResponseBodyReferencesDnsRecords[];
  /**
   * @remarks
   * The list of Layer 4 records that use this origin address pool as the origin server.
   */
  IPARecords?: GetOriginPoolResponseBodyReferencesIPARecords[];
  /**
   * @remarks
   * The list of load balancing that use this origin IPAM pool.
   */
  loadBalancers?: GetOriginPoolResponseBodyReferencesLoadBalancers[];
  static names(): { [key: string]: string } {
    return {
      dnsRecords: 'DnsRecords',
      IPARecords: 'IPARecords',
      loadBalancers: 'LoadBalancers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dnsRecords: { 'type': 'array', 'itemType': GetOriginPoolResponseBodyReferencesDnsRecords },
      IPARecords: { 'type': 'array', 'itemType': GetOriginPoolResponseBodyReferencesIPARecords },
      loadBalancers: { 'type': 'array', 'itemType': GetOriginPoolResponseBodyReferencesLoadBalancers },
    };
  }

  validate() {
    if(Array.isArray(this.dnsRecords)) {
      $dara.Model.validateArray(this.dnsRecords);
    }
    if(Array.isArray(this.IPARecords)) {
      $dara.Model.validateArray(this.IPARecords);
    }
    if(Array.isArray(this.loadBalancers)) {
      $dara.Model.validateArray(this.loadBalancers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOriginPoolResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the origin address pool is enabled. Valid values:
   * 
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The origin address pool ID.
   * 
   * @example
   * 103852052519****
   */
  id?: number;
  /**
   * @remarks
   * The name of the origin address pool. The name must be unique within a site.
   * 
   * @example
   * pool1
   */
  name?: string;
  /**
   * @remarks
   * The information about the origin servers added to the origin address pool.
   */
  origins?: GetOriginPoolResponseBodyOrigins[];
  /**
   * @remarks
   * The domain name allocated to the origin IPAM pool, which can be used as the addresses of the origin server for records under the site.
   * 
   * @example
   * pool1.example.com
   */
  recordName?: string;
  /**
   * @remarks
   * The number of load balancing that reference this origin IPAM pool.
   * 
   * @example
   * 5
   */
  referenceLBCount?: number;
  /**
   * @remarks
   * The reference information of the origin IPAM pool. An origin IPAM pool is considered referenced when it is configured in load balancing or configured as an origin server in a record.
   */
  references?: GetOriginPoolResponseBodyReferences;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 04F0F334-1335-436C-A1D7-6C044FE73368
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the site to which the origin address pool belongs.
   * 
   * @example
   * 21655860979****
   */
  siteId?: number;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      id: 'Id',
      name: 'Name',
      origins: 'Origins',
      recordName: 'RecordName',
      referenceLBCount: 'ReferenceLBCount',
      references: 'References',
      requestId: 'RequestId',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      id: 'number',
      name: 'string',
      origins: { 'type': 'array', 'itemType': GetOriginPoolResponseBodyOrigins },
      recordName: 'string',
      referenceLBCount: 'number',
      references: GetOriginPoolResponseBodyReferences,
      requestId: 'string',
      siteId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.origins)) {
      $dara.Model.validateArray(this.origins);
    }
    if(this.references && typeof (this.references as any).validate === 'function') {
      (this.references as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

