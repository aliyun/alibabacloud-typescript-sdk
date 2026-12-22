// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainResponseBodyDomainCloudNativeInstancesProtocolPortConfigs extends $dara.Model {
  /**
   * @remarks
   * The list of ports.
   * 
   * @example
   * [80]
   */
  ports?: number[];
  /**
   * @remarks
   * The protocol type. Valid values:
   * - **http**: HTTP.
   * - **https**: HTTPS.
   * 
   * @example
   * http
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      ports: 'Ports',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ports: { 'type': 'array', 'itemType': 'number' },
      protocol: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ports)) {
      $dara.Model.validateArray(this.ports);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainResponseBodyDomainCloudNativeInstances extends $dara.Model {
  /**
   * @remarks
   * The type of the cloud service instance. Valid values:
   * 
   * - **SLB**: Classic Load Balancing (CLB) instance.
   * - **ECS**: cloud server ECS instance.
   * - **ALB**: Application Load Balancing (ALB) instance.
   * 
   * @example
   * ALB
   */
  cloudNativeProductName?: string;
  /**
   * @remarks
   * The list of public IP addresses of the cloud service instance.
   * 
   * @example
   * ["39.XX.XX.197"]
   */
  IPAddressList?: string[];
  /**
   * @remarks
   * The ID of the cloud service instance.
   * 
   * @example
   * alb-s65nua68wdedsp****
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of protocol and port configurations.
   */
  protocolPortConfigs?: DescribeDomainResponseBodyDomainCloudNativeInstancesProtocolPortConfigs[];
  /**
   * @remarks
   * The type of the traffic redirection port. Valid values:
   * 
   * - **SLB-L4**: traffic is redirected from a Layer 4 listening port of a Classic Load Balancing (CLB) instance to WAF for protection.
   * - **SLB-L7**: traffic is redirected from a Layer 7 listening port of a CLB instance to WAF for protection.
   * - **ECS**: traffic is redirected from a listening port of a cloud server ECS instance to WAF for protection.
   * - **ALB**: traffic is redirected from an HTTP or HTTPS listening port of an Application Load Balancing (ALB) instance to WAF for protection.
   * 
   * @example
   * ALB
   */
  redirectionTypeName?: string;
  static names(): { [key: string]: string } {
    return {
      cloudNativeProductName: 'CloudNativeProductName',
      IPAddressList: 'IPAddressList',
      instanceId: 'InstanceId',
      protocolPortConfigs: 'ProtocolPortConfigs',
      redirectionTypeName: 'RedirectionTypeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudNativeProductName: 'string',
      IPAddressList: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      protocolPortConfigs: { 'type': 'array', 'itemType': DescribeDomainResponseBodyDomainCloudNativeInstancesProtocolPortConfigs },
      redirectionTypeName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.IPAddressList)) {
      $dara.Model.validateArray(this.IPAddressList);
    }
    if(Array.isArray(this.protocolPortConfigs)) {
      $dara.Model.validateArray(this.protocolPortConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainResponseBodyDomainLogHeaders extends $dara.Model {
  /**
   * @remarks
   * The name of the traffic marking field.
   * 
   * @example
   * ALIWAF-TAG
   */
  k?: string;
  /**
   * @remarks
   * The value of the traffic marking field.
   * 
   * @example
   * Yes
   */
  v?: string;
  static names(): { [key: string]: string } {
    return {
      k: 'k',
      v: 'v',
    };
  }

  static types(): { [key: string]: any } {
    return {
      k: 'string',
      v: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainResponseBodyDomain extends $dara.Model {
  /**
   * @remarks
   * The method that WAF uses to obtain the actual IP address of the client. Valid values:
   * 
   * - **0**: WAF reads the first value of the X-Forwarded-For (XFF) field in the request header as the client IP address.
   * - **1**: WAF reads the value of a custom field that you specified in the request header as the client IP address.
   * 
   * > This parameter is returned only when **IsAccessProduct** is set to **1** (which indicates that another Layer 7 proxy service is configured in front of WAF).
   * 
   * @example
   * 1
   */
  accessHeaderMode?: number;
  /**
   * @remarks
   * The list of custom fields used to obtain the client IP address.
   * 
   * > This parameter is returned only when **AccessHeaderMode** is set to **1** (which indicates that WAF reads the value of a custom field that you specified in the request header as the client IP address).
   */
  accessHeaders?: string[];
  /**
   * @remarks
   * The Website Config method. Valid values:
   * - **waf-cloud-dns**: CNAME record.
   * - **waf-cloud-native**: transparent proxy mode.
   * 
   * @example
   * waf-cloud-dns
   */
  accessType?: string;
  /**
   * @remarks
   * The list of configurations for transparent proxy mode.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-native** (which indicates that the domain name is added to WAF in transparent proxy mode).
   */
  cloudNativeInstances?: DescribeDomainResponseBodyDomainCloudNativeInstances[];
  /**
   * @remarks
   * The type of the cluster that corresponds to the WAF instance. Valid values:
   * 
   * - **0**: physical cluster.
   * - **1**: virtual cluster, which is a WAF exclusive cluster.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * 0
   */
  clusterType?: number;
  /**
   * @remarks
   * The CNAME address assigned by WAF to the domain name.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * kdmqyi3ck7xogegxpiyfpb0fj21mgkxn.****.com
   */
  cname?: string;
  /**
   * @remarks
   * The connection timeout period of the WAF cluster. Unit: seconds.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * 5
   */
  connectionTime?: number;
  /**
   * @remarks
   * The list of HTTP/2 ports.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record) and **HttpsPort** is not empty (which indicates that the domain name uses the HTTPS protocol).
   */
  http2Port?: number[];
  /**
   * @remarks
   * The list of HTTP ports.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   */
  httpPort?: number[];
  /**
   * @remarks
   * Specifies whether the HTTP back-to-origin feature is enabled. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record) and **HttpsPort** is not empty (which indicates that the domain name uses the HTTPS protocol).
   * 
   * @example
   * 0
   */
  httpToUserIp?: number;
  /**
   * @remarks
   * The list of HTTPS ports.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   */
  httpsPort?: number[];
  /**
   * @remarks
   * Specifies whether HTTPS force redirect is enabled. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record) and **HttpsPort** is not empty (which indicates that the domain name uses the HTTPS protocol).
   * 
   * @example
   * 0
   */
  httpsRedirect?: number;
  /**
   * @remarks
   * Specifies whether protocol follow for IPv4 back-to-origin and origin fetch over IPv6 is enabled. Valid values:
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * 1
   */
  ipFollowStatus?: number;
  /**
   * @remarks
   * Specifies whether another Layer 7 proxy, such as Anti-DDoS Pro or CDN, is configured in front of WAF for the domain name. This indicates whether client access traffic is forwarded by another Layer 7 proxy before it reaches WAF. Valid values:
   * 
   * - **0**: no.
   * - **1**: yes.
   * 
   * @example
   * 1
   */
  isAccessProduct?: number;
  /**
   * @remarks
   * Specifies whether to maintain persistent connections. Valid values:
   * 
   * - **true**: yes.
   * 
   * - **false**: no.
   * 
   * @example
   * true
   */
  keepalive?: boolean;
  /**
   * @remarks
   * The number of requests that reuse a persistent connection. Valid values: 60 to 1000. Unit: requests.
   * 
   * > This parameter specifies the number of requests that can reuse a persistent connection after persistent connections are enabled.
   * 
   * @example
   * 1000
   */
  keepaliveRequests?: number;
  /**
   * @remarks
   * The timeout period for idle persistent connections. Valid values: 1 to 60. Default value: 15. Unit: seconds.
   * 
   * > This parameter specifies the idle time after which a reused persistent connection is released.
   * 
   * @example
   * 15
   */
  keepaliveTimeout?: number;
  /**
   * @remarks
   * The load balancing algorithm used for back-to-origin routing. Valid values:
   * 
   * - **0**: IP hash algorithm.
   * - **1**: round-robin algorithm.
   * - **2**: least time algorithm.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * 2
   */
  loadBalancing?: number;
  /**
   * @remarks
   * The traffic marking field and value of the domain name, which are used to mark the traffic processed by WAF.
   * 
   * > This parameter is returned only when the traffic marking feature is enabled for the domain name.
   */
  logHeaders?: DescribeDomainResponseBodyDomainLogHeaders[];
  /**
   * @remarks
   * The read connection timeout period of the WAF cluster. Unit: seconds.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * 120
   */
  readTime?: number;
  /**
   * @remarks
   * The ID of the resource group to which the WAF instance belongs.
   * 
   * @example
   * rg-acfm2mkrunv****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Specifies whether to retry when WAF fails to forward requests to the origin server. Valid values:
   * 
   * - **true**: yes.
   * 
   * - **false**: no.
   * 
   * @example
   * false
   */
  retry?: boolean;
  /**
   * @remarks
   * The custom value of the SNI extension field. An empty value indicates that no custom SNI value is specified, and the value of the **Host** field in the request header is used as the value of the SNI extension field by default.
   * 
   * > This parameter is returned only when **SniStatus** is set to **1** (which indicates that back-to-origin SNI is enabled).
   * 
   * @example
   * waf.example.com
   */
  sniHost?: string;
  /**
   * @remarks
   * Specifies whether back-to-origin SNI is enabled. Back-to-origin SNI indicates that when WAF forwards client requests to the origin server and performs a TLS handshake with the origin server, WAF specifies the host to be accessed by using the Server Name Indication (SNI) extension field and establishes an HTTPS connection to the host. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record) and **HttpsPort** is not empty (which indicates that the domain name uses the HTTPS protocol).
   * 
   * @example
   * 1
   */
  sniStatus?: number;
  /**
   * @remarks
   * The address of the origin server.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   */
  sourceIps?: string[];
  /**
   * @remarks
   * The version of the current domain name configuration.
   * 
   * @example
   * 40
   */
  version?: number;
  /**
   * @remarks
   * The write connection timeout period of the WAF cluster. Unit: seconds.
   * 
   * > This parameter is returned only when **AccessType** is set to **waf-cloud-dns** (which indicates that the domain name is added to WAF by using the CNAME record).
   * 
   * @example
   * 120
   */
  writeTime?: number;
  static names(): { [key: string]: string } {
    return {
      accessHeaderMode: 'AccessHeaderMode',
      accessHeaders: 'AccessHeaders',
      accessType: 'AccessType',
      cloudNativeInstances: 'CloudNativeInstances',
      clusterType: 'ClusterType',
      cname: 'Cname',
      connectionTime: 'ConnectionTime',
      http2Port: 'Http2Port',
      httpPort: 'HttpPort',
      httpToUserIp: 'HttpToUserIp',
      httpsPort: 'HttpsPort',
      httpsRedirect: 'HttpsRedirect',
      ipFollowStatus: 'IpFollowStatus',
      isAccessProduct: 'IsAccessProduct',
      keepalive: 'Keepalive',
      keepaliveRequests: 'KeepaliveRequests',
      keepaliveTimeout: 'KeepaliveTimeout',
      loadBalancing: 'LoadBalancing',
      logHeaders: 'LogHeaders',
      readTime: 'ReadTime',
      resourceGroupId: 'ResourceGroupId',
      retry: 'Retry',
      sniHost: 'SniHost',
      sniStatus: 'SniStatus',
      sourceIps: 'SourceIps',
      version: 'Version',
      writeTime: 'WriteTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessHeaderMode: 'number',
      accessHeaders: { 'type': 'array', 'itemType': 'string' },
      accessType: 'string',
      cloudNativeInstances: { 'type': 'array', 'itemType': DescribeDomainResponseBodyDomainCloudNativeInstances },
      clusterType: 'number',
      cname: 'string',
      connectionTime: 'number',
      http2Port: { 'type': 'array', 'itemType': 'number' },
      httpPort: { 'type': 'array', 'itemType': 'number' },
      httpToUserIp: 'number',
      httpsPort: { 'type': 'array', 'itemType': 'number' },
      httpsRedirect: 'number',
      ipFollowStatus: 'number',
      isAccessProduct: 'number',
      keepalive: 'boolean',
      keepaliveRequests: 'number',
      keepaliveTimeout: 'number',
      loadBalancing: 'number',
      logHeaders: { 'type': 'array', 'itemType': DescribeDomainResponseBodyDomainLogHeaders },
      readTime: 'number',
      resourceGroupId: 'string',
      retry: 'boolean',
      sniHost: 'string',
      sniStatus: 'number',
      sourceIps: { 'type': 'array', 'itemType': 'string' },
      version: 'number',
      writeTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.accessHeaders)) {
      $dara.Model.validateArray(this.accessHeaders);
    }
    if(Array.isArray(this.cloudNativeInstances)) {
      $dara.Model.validateArray(this.cloudNativeInstances);
    }
    if(Array.isArray(this.http2Port)) {
      $dara.Model.validateArray(this.http2Port);
    }
    if(Array.isArray(this.httpPort)) {
      $dara.Model.validateArray(this.httpPort);
    }
    if(Array.isArray(this.httpsPort)) {
      $dara.Model.validateArray(this.httpsPort);
    }
    if(Array.isArray(this.logHeaders)) {
      $dara.Model.validateArray(this.logHeaders);
    }
    if(Array.isArray(this.sourceIps)) {
      $dara.Model.validateArray(this.sourceIps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDomainResponseBody extends $dara.Model {
  /**
   * @remarks
   * The configuration information of the domain name.
   */
  domain?: DescribeDomainResponseBodyDomain;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D827FCFE-90A7-4330-9326-D33C8B4C7726
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: DescribeDomainResponseBodyDomain,
      requestId: 'string',
    };
  }

  validate() {
    if(this.domain && typeof (this.domain as any).validate === 'function') {
      (this.domain as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

