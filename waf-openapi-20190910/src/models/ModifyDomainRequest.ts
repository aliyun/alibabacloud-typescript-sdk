// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The method that WAF uses to obtain the actual IP address of the client. Valid values:
   * 
   * - **0** (default): WAF reads the first value of the X-Forwarded-For (XFF) header field as the client IP address.
   * - **1**: WAF reads the value of a custom header field that you specify as the client IP address.
   * 
   * > This parameter is required only when **IsAccessProduct** is set to **1**, which indicates that a Layer 7 proxy is configured in front of WAF.
   * 
   * @example
   * 0
   */
  accessHeaderMode?: number;
  /**
   * @remarks
   * The list of custom header fields used to obtain the client IP address. Specify the fields in the `["header1","header2",...]` format.
   * 
   * > This parameter is required only when **AccessHeaderMode** is set to **1**, which indicates that WAF reads the value of a custom header field that you specify as the client IP address.
   * 
   * @example
   * ["X-Client-IP"]
   */
  accessHeaders?: string;
  /**
   * @remarks
   * The access mode of the domain name. Valid values:
   * 
   * - **waf-cloud-dns** (default): CNAME record mode.
   * 
   * - **waf-cloud-native**: transparent proxy mode.
   * 
   * @example
   * waf-cloud-dns
   */
  accessType?: string;
  /**
   * @remarks
   * The list of server and port configurations for transparent proxy mode. The value is a string that represents a JSON array. Each element in the JSON array is a struct that contains the following fields:
   * 
   * - **ProtocolPortConfigs**: JSON array | Required | The list of protocol and port configurations. Each element in the JSON array is a struct that contains the following fields:
   *     - **Ports**: Array | Required | The list of ports. Specify the ports in the `[port1,port2,...]` format.
   *     - **Protocol**: String | Required | The protocol type. Valid values: **http** and **https**.
   * - **CloudNativeProductName**: String | Required | The type of the cloud service instance. Valid values: **ECS**, **SLB**, and **ALB**.
   * - **RedirectionTypeName**: String | Required | The type of the traffic redirection port. Valid values: **ECS** (ECS port), **SLB-L4** (Layer 4 SLB port), **SLB-L7** (Layer 7 SLB port), and **ALB** (ALB port).
   * - **InstanceId**: String | Required | The ID of the cloud service instance.
   * - **IPAddressList**: Array | Required | The list of public IP addresses of the cloud service instance. Specify the IP addresses in the `["ip1","ip2",...]` format.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-native**, which indicates that the domain name is added to WAF in transparent proxy mode.
   * 
   * @example
   * [{"ProtocolPortConfigs":[{"Ports":[80],"Protocol":"http"}],"RedirectionTypeName":"ALB","InstanceId":"alb-s65nua68wdedsp****","IPAddressList":["182.XX.XX.113"],"CloudNativeProductName":"ALB"}]
   */
  cloudNativeInstances?: string;
  /**
   * @remarks
   * The type of the WAF protection cluster. Valid values:
   * 
   * - **0** (default): physical cluster.
   * - **1**: virtual cluster, which is a WAF exclusive cluster.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode.
   * 
   * @example
   * 0
   */
  clusterType?: number;
  /**
   * @remarks
   * The connection timeout period for the WAF exclusive cluster. Unit: seconds.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **ClusterType** is set to **1**, which indicates that a WAF exclusive cluster is used.
   * 
   * @example
   * 5
   */
  connectionTime?: number;
  /**
   * @remarks
   * The domain name to be managed.
   * 
   * > You can call the [DescribeDomainNames](https://help.aliyun.com/document_detail/86373.html) operation to query all domain names that are added to WAF for protection.
   * 
   * This parameter is required.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The list of HTTP/2 ports. Specify the ports in the `[port1,port2,...]` format.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **HttpsPort** is not empty, which indicates that the domain name uses the HTTPS protocol.
   * 
   * @example
   * [443]
   */
  http2Port?: string;
  /**
   * @remarks
   * The list of HTTP ports. Specify the ports in the `[port1,port2,...]` format.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode. If you specify this parameter, the domain name uses the HTTP protocol. **HttpPort** and **HttpsPort** cannot be left empty at the same time.
   * 
   * @example
   * [80]
   */
  httpPort?: string;
  /**
   * @remarks
   * Specifies whether to enable HTTP back-to-origin routing. After this feature is enabled, HTTPS requests are forwarded to the origin server over HTTP. The default back-to-origin port is 80. Valid values:
   * 
   * - **0** (default): disables HTTP back-to-origin routing.
   * - **1**: enables HTTP back-to-origin routing.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **HttpsPort** is not empty, which indicates that the domain name uses the HTTPS protocol.
   * 
   * @example
   * 0
   */
  httpToUserIp?: number;
  /**
   * @remarks
   * The list of HTTPS ports. Specify the ports in the `[port1,port2,...]` format.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode. If you specify this parameter, the domain name uses the HTTPS protocol. **HttpPort** and **HttpsPort** cannot be left empty at the same time.
   * 
   * @example
   * [443]
   */
  httpsPort?: string;
  /**
   * @remarks
   * Specifies whether to enable forced HTTPS redirection. After this feature is enabled, HTTP requests from clients are forcibly redirected to HTTPS requests. The default redirection port is 443. Valid values:
   * 
   * - **0** (default): disables forced HTTPS redirection.
   * - **1**: enables forced HTTPS redirection.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **HttpsPort** is not empty, which indicates that the domain name uses the HTTPS protocol.
   * 
   * @example
   * 0
   */
  httpsRedirect?: number;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-7pp26f1****
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether to enable the IPv4/IPv6 back-to-origin protocol follow feature when the origin server addresses include both IPv4 and IPv6 addresses. After this feature is enabled, WAF forwards requests from IPv4 addresses to IPv4 origin servers and requests from IPv6 addresses to IPv6 origin servers. Valid values:
   * 
   * - **0** (default): disabled.
   * - **1**: enabled.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode.
   * 
   * @example
   * 0
   */
  ipFollowStatus?: number;
  /**
   * @remarks
   * Specifies whether a Layer 7 proxy, such as Anti-DDoS Pro or CDN, is configured in front of WAF for the domain name. This indicates whether client traffic is forwarded by another Layer 7 proxy before it reaches WAF. Valid values:
   * 
   * - **0**: no.
   * - **1**: yes.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  isAccessProduct?: number;
  /**
   * @remarks
   * Specifies whether to keep persistent connections alive. Valid values:
   * 
   * - **true** (default): keeps persistent connections alive.
   * 
   * - **false**: does not keep persistent connections alive.
   * 
   * @example
   * true
   */
  keepalive?: boolean;
  /**
   * @remarks
   * The number of requests that can be reused over a persistent connection. Valid values: 60 to 1000. Unit: requests.
   * 
   * > This parameter specifies the number of requests that can be reused over a persistent connection after persistent connections are enabled.
   * 
   * @example
   * 1000
   */
  keepaliveRequests?: number;
  /**
   * @remarks
   * The timeout period for idle persistent connections. Valid values: 1 to 60. Default value: 15. Unit: seconds.
   * 
   * > This parameter specifies the period of time after which an idle persistent connection is released.
   * 
   * @example
   * 60
   */
  keepaliveTimeout?: number;
  /**
   * @remarks
   * The load balancing algorithm used for back-to-origin routing. Valid values:
   * 
   * - **0**: IP hash.
   * - **1**: Round-robin.
   * - **2**: Least time.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode.
   * 
   * @example
   * 0
   */
  loadBalancing?: number;
  /**
   * @remarks
   * The traffic marking field and value for the domain name, which are used to mark the traffic processed by WAF.
   * 
   * The value of this parameter is in the `[{"k":"_key_","v":"_value_"}]` format. `_key_` specifies the custom request header field, and `_value_` specifies the value of the field.
   * 
   * By specifying a custom request header field and its value, WAF automatically adds the specified custom field and value to the request header as a traffic mark when the access traffic of the domain name passes through WAF. This facilitates statistics collection by backend services.
   * 
   * > If the custom header field already exists in the request, the system overwrites the value of the custom field in the request with the specified traffic mark value.
   * 
   * @example
   * [{"k":"ALIWAF-TAG","v":"Yes"}]
   */
  logHeaders?: string;
  /**
   * @remarks
   * The read connection timeout period for the WAF exclusive cluster. Unit: seconds.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **ClusterType** is set to **1**, which indicates that a WAF exclusive cluster is used.
   * 
   * @example
   * 120
   */
  readTime?: number;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: the Chinese mainland.
   * 
   * - **ap-southeast-1**: outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the WAF instance belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-atstuj3rtop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Specifies whether to retry when WAF fails to forward requests to the origin server. Valid values:
   * 
   * - **true** (default): retries.
   * 
   * - **false**: does not retry.
   * 
   * @example
   * true
   */
  retry?: boolean;
  /**
   * @remarks
   * The custom value of the SNI extension field. If you do not specify this parameter, the value of the **Host** field in the request header is used as the value of the SNI extension field by default.
   * 
   * In most cases, you do not need to customize the SNI value unless your business has special configuration requirements and you want WAF to use an SNI value that is different from the actual request host in back-to-origin requests. This parameter specifies the custom SNI value.
   * 
   * > This parameter is required only when **SniStatus** is set to **1**, which indicates that back-to-origin SNI is enabled.
   * 
   * @example
   * waf.example.com
   */
  sniHost?: string;
  /**
   * @remarks
   * Specifies whether to enable back-to-origin SNI. Back-to-origin SNI means that when WAF forwards client requests to the origin server and performs a TLS handshake with the origin server, WAF specifies the host to be accessed by using the Server Name Indication (SNI) extension field and establishes an HTTPS connection to the host. If your origin server has multiple virtual hosts that correspond to different domain names, you must enable back-to-origin SNI. Valid values:
   * - **0**: disables back-to-origin SNI.
   * - **1**: enables back-to-origin SNI.
   * 
   * By default, back-to-origin SNI is disabled for WAF instances in the Chinese mainland and enabled for WAF instances outside the Chinese mainland.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **HttpsPort** is not empty, which indicates that the domain name uses the HTTPS protocol.
   * 
   * @example
   * 1
   */
  sniStatus?: number;
  /**
   * @remarks
   * The IP addresses of the origin server or the back-to-origin domain name for the domain name. You can specify only one of the following items:
   * 
   * - To specify the IP addresses of the origin server, use the `["ip1","ip2",...]` format. You can add up to 20 IP addresses.
   * - To specify the back-to-origin domain name, use the `["domain"]` format. You can specify only one domain name.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode.
   * 
   * @example
   * ["39.XX.XX.197"]
   */
  sourceIps?: string;
  /**
   * @remarks
   * The write connection timeout period for the WAF exclusive cluster. Unit: seconds.
   * 
   * > This parameter is required only when **AccessType** is set to **waf-cloud-dns**, which indicates that the domain name is added to WAF in CNAME record mode, and **ClusterType** is set to **1**, which indicates that a WAF exclusive cluster is used.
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
      connectionTime: 'ConnectionTime',
      domain: 'Domain',
      http2Port: 'Http2Port',
      httpPort: 'HttpPort',
      httpToUserIp: 'HttpToUserIp',
      httpsPort: 'HttpsPort',
      httpsRedirect: 'HttpsRedirect',
      instanceId: 'InstanceId',
      ipFollowStatus: 'IpFollowStatus',
      isAccessProduct: 'IsAccessProduct',
      keepalive: 'Keepalive',
      keepaliveRequests: 'KeepaliveRequests',
      keepaliveTimeout: 'KeepaliveTimeout',
      loadBalancing: 'LoadBalancing',
      logHeaders: 'LogHeaders',
      readTime: 'ReadTime',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      retry: 'Retry',
      sniHost: 'SniHost',
      sniStatus: 'SniStatus',
      sourceIps: 'SourceIps',
      writeTime: 'WriteTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessHeaderMode: 'number',
      accessHeaders: 'string',
      accessType: 'string',
      cloudNativeInstances: 'string',
      clusterType: 'number',
      connectionTime: 'number',
      domain: 'string',
      http2Port: 'string',
      httpPort: 'string',
      httpToUserIp: 'number',
      httpsPort: 'string',
      httpsRedirect: 'number',
      instanceId: 'string',
      ipFollowStatus: 'number',
      isAccessProduct: 'number',
      keepalive: 'boolean',
      keepaliveRequests: 'number',
      keepaliveTimeout: 'number',
      loadBalancing: 'number',
      logHeaders: 'string',
      readTime: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      retry: 'boolean',
      sniHost: 'string',
      sniStatus: 'number',
      sourceIps: 'string',
      writeTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

