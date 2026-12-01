// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateServiceMeshRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * env
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * prod
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateServiceMeshRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable access log. Valid values:
   * 
   * - `true`: Enables access log.
   * 
   * - `false`: Disables access log.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  accessLogEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable or disable access log. Valid values:
   * 
   * - "": Disables access log.
   * 
   * - `/dev/stdout`: Enables access log.
   * 
   * @example
   * /dev/stdout
   */
  accessLogFile?: string;
  /**
   * @remarks
   * The custom format of access logs. This parameter is available only if you enable access log. The value must be a JSON string that contains the following keys: authority_for, bytes_received, bytes_sent, downstream_local_address, downstream_remote_address, duration, istio_policy_status, method, path, protocol, requested_server_name, response_code, response_flags, route_name, start_time, trace_id, upstream_cluster, upstream_host, upstream_local_address, upstream_service_time, upstream_transport_failure_reason, user_agent, and x_forwarded_for.
   * 
   * @example
   * {"authority_for":"%REQ(:AUTHORITY)%","bytes_received":"%BYTES_RECEIVED%","bytes_sent":"%BYTES_SENT%","downstream_local_address":"%DOWNSTREAM_LOCAL_ADDRESS%","downstream_remote_address":"%DOWNSTREAM_REMOTE_ADDRESS%","duration":"%DURATION%","istio_policy_status":"%DYNAMIC_METADATA(istio.mixer:status)%","method":"%REQ(:METHOD)%","path":"%REQ(X-ENVOY-ORIGINAL-PATH?:PATH)%","protocol":"%PROTOCOL%","request_id":"%REQ(X-REQUEST-ID)%","requested_server_name":"%REQUESTED_SERVER_NAME%","response_code":"%RESPONSE_CODE%","response_flags":"%RESPONSE_FLAGS%","route_name":"%ROUTE_NAME%","start_time":"%START_TIME%","trace_id":"%REQ(X-B3-TRACEID)%","upstream_cluster":"%UPSTREAM_CLUSTER%","upstream_host":"%UPSTREAM_HOST%","upstream_local_address":"%UPSTREAM_LOCAL_ADDRESS%","upstream_service_time":"%RESP(X-ENVOY-UPSTREAM-SERVICE-TIME)%","upstream_transport_failure_reason":"%UPSTREAM_TRANSPORT_FAILURE_REASON%","user_agent":"%REQ(USER-AGENT)%","x_forwarded_for":"%REQ(X-FORWARDED-FOR)%"}
   */
  accessLogFormat?: string;
  /**
   * @remarks
   * The Simple Log Service project for access log collection.
   * 
   * @example
   * mesh-log-cf245a429b6ff4b6e97f20797758*****
   */
  accessLogProject?: string;
  /**
   * @remarks
   * Specifies whether to enable the gRPC Access Log Service (ALS) for Envoy. Valid values:
   * 
   * - `true`: Enables the gRPC ALS for Envoy.
   * 
   * - `false`: Disables the gRPC ALS for Envoy.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  accessLogServiceEnabled?: boolean;
  /**
   * @remarks
   * The endpoint of the gRPC ALS for Envoy.
   * 
   * @example
   * 0.0.0.0
   */
  accessLogServiceHost?: string;
  /**
   * @remarks
   * The port of the gRPC ALS for Envoy.
   * 
   * @example
   * 9999
   */
  accessLogServicePort?: number;
  /**
   * @remarks
   * The specification of the Server Load Balancer (SLB) instance that is bound to the API server. Valid values: `slb.s1.small`, `slb.s2.small`, `slb.s2.medium`, `slb.s3.small`, `slb.s3.medium`, and `slb.s3.large`.
   * 
   * @example
   * slb.s1.small
   */
  apiServerLoadBalancerSpec?: string;
  /**
   * @remarks
   * Specifies whether to expose the API server to the Internet. Valid values:
   * 
   * - `true`: Exposes the API server to the Internet.
   * 
   * - `false`: Does not expose the API server to the Internet.
   * 
   * Default value: `false`.
   * 
   * > If this parameter is set to false, you cannot access the API server of the cluster from the Internet.
   * 
   * @example
   * false
   */
  apiServerPublicEip?: boolean;
  /**
   * @remarks
   * The name of the Simple Log Service project that is used for mesh audit.
   * 
   * Default value: mesh-log-{meshId}.
   * 
   * @example
   * mesh-log-xxxx
   */
  auditProject?: string;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal for the subscription SLB instance. Valid values:
   * 
   * - `true`: Enables auto-renewal.
   * 
   * - `false`: Disables auto-renewal.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * This parameter is valid only if you set `ChargeType` to `PrePay`. The auto-renewal period. If the subscription duration is less than one year, the value of this parameter indicates the number of months for which you want to renew the instance. If the subscription duration is more than one year, the value of this parameter indicates the number of years for which you want to renew the instance.
   * 
   * @example
   * 3
   */
  autoRenewPeriod?: number;
  /**
   * @remarks
   * Specifies whether to enable data plane clusters to access Istio resources using the Kubernetes API. This feature is available only for ASM instances of v1.9.7.93 or later. Valid values:
   * 
   * - `true`: Enables data plane clusters to access Istio resources.
   * 
   * - `false`: Disables data plane clusters to access Istio resources.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  CRAggregationEnabled?: boolean;
  /**
   * @remarks
   * The certificate chain from the CA certificate to the root certificate. The chain must contain at least two certificates.
   * 
   * @example
   * Base64-encoded PEM certificate chain.
   */
  certChain?: string;
  /**
   * @remarks
   * The billing method of the SLB instance. Valid values:
   * 
   * - `PayOnDemand`: Pay-as-you-go.
   * 
   * - `PrePay`: Subscription.
   * 
   * @example
   * PrePay
   */
  chargeType?: string;
  /**
   * @remarks
   * The cluster domain.
   * 
   * @example
   * cluster.local
   */
  clusterDomain?: string;
  /**
   * @remarks
   * The specification of the Service Mesh instance. Valid values:
   * 
   * - `standard`: Standard Edition.
   * 
   * - `enterprise`: Enterprise Edition.
   * 
   * - `ultimate`: Ultimate Edition.
   * 
   * @example
   * standard
   */
  clusterSpec?: string;
  /**
   * @remarks
   * Specifies whether to enable an external service registry. Valid values:
   * 
   * - `true`: Enables an external service registry.
   * 
   * - `false`: Disables an external service registry.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  configSourceEnabled?: boolean;
  /**
   * @remarks
   * The ID of the Nacos instance.
   * 
   * @example
   * mse-cn-tl326******
   */
  configSourceNacosID?: string;
  /**
   * @remarks
   * Specifies whether to enable control plane log collection. Valid values:
   * 
   * - `true`: Enables control plane log collection.
   * 
   * - `false`: Disables control plane log collection.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  controlPlaneLogEnabled?: boolean;
  /**
   * @remarks
   * The Simple Log Service project for control plane log collection.
   * 
   * @example
   * mesh-log-cf245a429b6ff4b6e97f20797758*****
   */
  controlPlaneLogProject?: string;
  /**
   * @remarks
   * Specifies whether to use a self-managed Prometheus system. Valid values:
   * 
   * - `true`: Uses a self-managed Prometheus system.
   * 
   * - `false`: Does not use a self-managed Prometheus system.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  customizedPrometheus?: boolean;
  /**
   * @remarks
   * Specifies whether to use a self-managed Zipkin system. Valid values:
   * 
   * - `true`: Uses a self-managed Zipkin system.
   * 
   * - `false`: Uses Alibaba Cloud Tracing Analysis.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  customizedZipkin?: boolean;
  /**
   * @remarks
   * Specifies whether to enable DNS proxy. Valid values:
   * 
   * - `true`: Enables DNS proxy.
   * 
   * - `false`: Disables DNS proxy.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  DNSProxyingEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the Dubbo filter. Valid values:
   * 
   * - `true`: Enables the Dubbo filter.
   * 
   * - `false`: Disables the Dubbo filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  dubboFilterEnabled?: boolean;
  /**
   * @remarks
   * The edition of the ASM instance.
   * 
   * @example
   * Pro
   */
  edition?: string;
  /**
   * @remarks
   * Specifies whether to enable the ACMG mode.
   * 
   * @example
   * false
   */
  enableACMG?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the Ambient Mesh mode for the Service Mesh instance.
   * 
   * @example
   * false
   */
  enableAmbient?: boolean;
  /**
   * @remarks
   * Specifies whether to enable mesh audit. To enable this feature, you must first activate [Simple Log Service](https://sls.console.aliyun.com/). Valid values:
   * 
   * - `true`: Enables mesh audit.
   * 
   * - `false`: Disables mesh audit.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  enableAudit?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the history version management feature for Istio resources in ASM. Valid values:
   * 
   * - `true`: Enables the history version management feature.
   * 
   * - `false`: Disables the history version management feature.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  enableCRHistory?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the Secret Discovery Service (SDS). Valid values:
   * 
   * - `true`: Enables SDS.
   * 
   * - `false`: Disables SDS.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  enableSDSServer?: boolean;
  /**
   * @remarks
   * The IP address ranges that are not allowed to access the proxy.
   * 
   * @example
   * 100.100.10*.***
   */
  excludeIPRanges?: string;
  /**
   * @remarks
   * A comma-separated list of inbound ports to be excluded.
   * 
   * @example
   * 80,81
   */
  excludeInboundPorts?: string;
  /**
   * @remarks
   * A comma-separated list of outbound ports to be excluded.
   * 
   * @example
   * 80,81
   */
  excludeOutboundPorts?: string;
  /**
   * @remarks
   * The CA certificate in Base64-encoded format. This parameter is typically used to migrate a self-managed Istio cluster to ASM. The value corresponds to the content of the ca-cert.pem file in the istio-ca-secret secret, which is in the istio-system namespace of the self-managed Istio cluster.
   * 
   * @example
   * Ca cert content, base64 encoding format
   */
  existingCaCert?: string;
  /**
   * @remarks
   * The CA private key in Base64-encoded format. This parameter is typically used to migrate a self-managed Istio cluster to ASM. The value corresponds to the content of the ca-key.pem file in the istio-ca-secret secret, which is in the istio-system namespace of the self-managed Istio cluster.
   * 
   * @example
   * Ca key content, base64 encoding format
   */
  existingCaKey?: string;
  /**
   * @remarks
   * The type of the existing certificate:
   * 
   * - 1: A self-signed certificate of Istiod. This corresponds to the istio-ca-secret secret in the istio-system namespace. If you use this type, you must also provide the `ExistingCaCert` and `ExsitingCaKey` parameters.
   * 
   * - 2: An external certificate of Istiod. For more information, see [plugin ca cert](https://istio.io/latest/docs/tasks/security/cert-management/plugin-ca-cert/). This generally corresponds to the cacerts secret in the istio-system namespace. If you use this type, you must also provide the `ExisingRootCaCert` and `ExisingRootCaKey` parameters.
   * 
   * @example
   * 1
   * 
   * @deprecated
   */
  existingCaType?: string;
  /**
   * @remarks
   * The existing root certificate.
   * 
   * @example
   * Root certificate content in base64 encoding
   */
  existingRootCaCert?: string;
  /**
   * @remarks
   * The private key that corresponds to the existing root certificate.
   * 
   * @example
   * Root key content, base64 encoding format
   * 
   * @deprecated
   */
  existingRootCaKey?: string;
  /**
   * @remarks
   * Specifies whether to enable gateway configuration filtering. Valid values:
   * 
   * - `true`: Enables gateway configuration filtering.
   * 
   * - `false`: Disables gateway configuration filtering.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  filterGatewayClusterConfig?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the Gateway API. Valid values:
   * 
   * - `true`: Enables the Gateway API.
   * 
   * - `false`: Disables the Gateway API.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  gatewayAPIEnabled?: boolean;
  /**
   * @remarks
   * When you create a Service Mesh instance, you can add a cluster to the instance. If you do not specify this parameter, no cluster is added. The cluster must be in the same VPC and vSwitch as the Service Mesh instance, and must have the same domain name.
   * 
   * @example
   * ACK clusterid
   */
  guestCluster?: string;
  /**
   * @remarks
   * The IP address ranges that are allowed to access the proxy.
   * 
   * @example
   * *
   */
  includeIPRanges?: string;
  /**
   * @remarks
   * The Istio version.
   * 
   * @example
   * v1.5.4.1-g5960ec40-aliyun
   */
  istioVersion?: string;
  /**
   * @remarks
   * Specifies whether to enable the mesh topology feature. To enable this feature, you must first enable Prometheus monitoring. If Prometheus monitoring is disabled, this feature is forcibly disabled. Valid values:
   * 
   * - `true`: Enables the mesh topology feature.
   * 
   * - `false`: Disables the mesh topology feature.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  kialiEnabled?: boolean;
  /**
   * @remarks
   * The configurations of locality load balancing.
   * 
   * @example
   * {"failover":[{"from":"cn-hangzhou","to":"cn-shanghai"}]}
   */
  localityLBConf?: string;
  /**
   * @remarks
   * Specifies whether to enable locality load balancing. Valid values:
   * 
   * - `true`: Enables locality load balancing.
   * 
   * - `false`: Disables locality load balancing.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  localityLoadBalancing?: boolean;
  /**
   * @remarks
   * Specifies whether to enable Microservices Engine (MSE). Valid values:
   * 
   * - `true`: Enables MSE.
   * 
   * - `false`: Disables MSE.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  MSEEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable TLS performance optimization that is based on MultiBuffer. Valid values:
   * 
   * - `true`: Enables the feature.
   * 
   * - `false`: Disables the feature.
   * 
   * Default value: `true`.
   * 
   * @example
   * true
   */
  multiBufferEnabled?: boolean;
  /**
   * @remarks
   * The synchronization period of the MultiBuffer enabling status. Default value: `30s`.
   * 
   * @example
   * 30s
   */
  multiBufferPollDelay?: string;
  /**
   * @remarks
   * Specifies whether to enable the MySQL filter. Valid values:
   * 
   * - `true`: Enables the MySQL filter.
   * 
   * - `false`: Disables the MySQL filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  mysqlFilterEnabled?: boolean;
  /**
   * @remarks
   * The name of the Service Mesh instance.
   * 
   * @example
   * mesh1
   */
  name?: string;
  /**
   * @remarks
   * The CPU resource limit of the OPA proxy container.
   * 
   * @example
   * 2
   */
  OPALimitCPU?: string;
  /**
   * @remarks
   * The memory resource limit of the OPA proxy container. You can use the standard Kubernetes memory format. For example, 1 Mi indicates 1024 KB.
   * 
   * @example
   * 1024Mi
   */
  OPALimitMemory?: string;
  /**
   * @remarks
   * The log level of the OPA proxy container.
   * 
   * @example
   * info
   */
  OPALogLevel?: string;
  /**
   * @remarks
   * The CPU resource request of the OPA proxy container. You can use the standard Kubernetes CPU format. For example, 1 indicates one vCPU.
   * 
   * @example
   * 1
   */
  OPARequestCPU?: string;
  /**
   * @remarks
   * The memory resource request of the OPA proxy container. You can use the standard Kubernetes memory format. For example, 1 Mi indicates 1024 KB.
   * 
   * @example
   * 512Mi
   */
  OPARequestMemory?: string;
  /**
   * @remarks
   * Specifies whether to enable OPA. Valid values:
   * 
   * - `true`: Enables OPA.
   * 
   * - `false`: Disables OPA.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  opaEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to integrate with the Open Policy Agent (OPA) plug-in. Valid values:
   * 
   * - `true`: Integrates with the OPA plug-in.
   * 
   * - `false`: Does not integrate with the OPA plug-in.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  openAgentPolicy?: boolean;
  /**
   * @remarks
   * This parameter is valid only if you set `ChargeType` to `PrePay`. The subscription duration of the SLB instance. Unit: months. If you want to purchase the instance for one year, enter 12.
   * 
   * @example
   * 3
   */
  period?: number;
  /**
   * @remarks
   * The specification of the SLB instance that is bound to Istio Pilot of the control plane. Valid values: `slb.s1.small`, `slb.s2.small`, `slb.s2.medium`, `slb.s3.small`, `slb.s3.medium`, and `slb.s3.large`.
   * 
   * @example
   * slb.s1.small
   */
  pilotLoadBalancerSpec?: string;
  /**
   * @remarks
   * The playground scenario. If you specify this parameter, an ASM playground instance is created. Valid value:
   * 
   * - ewmaLb: the exponentially weighted moving average (EWMA) load balancing scenario
   * 
   * @example
   * ewmaLb
   */
  playgroundScene?: string;
  /**
   * @remarks
   * The endpoint of the self-managed Prometheus system.
   * 
   * @example
   * http://prometheus:9090
   */
  prometheusUrl?: string;
  /**
   * @remarks
   * The CPU resource limit of the proxy container.
   * 
   * @example
   * 2000m
   */
  proxyLimitCPU?: string;
  /**
   * @remarks
   * The memory resource limit of the proxy container.
   * 
   * @example
   * 1024Mi
   */
  proxyLimitMemory?: string;
  /**
   * @remarks
   * The CPU resource request of the proxy container.
   * 
   * @example
   * 100m
   */
  proxyRequestCPU?: string;
  /**
   * @remarks
   * The memory resource request of the proxy container.
   * 
   * @example
   * 128Mi
   */
  proxyRequestMemory?: string;
  /**
   * @remarks
   * Specifies whether to enable the Redis filter. Valid values:
   * 
   * - `true`: Enables the Redis filter.
   * 
   * - `false`: Disables the Redis filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * true
   */
  redisFilterEnabled?: boolean;
  /**
   * @remarks
   * The ID of the region where the Service Mesh instance resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The tags to add to the Service Mesh instance. The following information is included:
   * 
   * - key: The tag key.
   * 
   * - value: The tag value.
   */
  tag?: CreateServiceMeshRequestTag[];
  /**
   * @remarks
   * Specifies whether to enable Prometheus monitoring. We recommend that you use [Managed Service for Prometheus](https://arms.console.aliyun.com/). Valid values:
   * 
   * - `true`: Enables Prometheus monitoring.
   * 
   * - `false`: Disables Prometheus monitoring.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  telemetry?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the Thrift filter. Valid values:
   * 
   * - `true`: Enables the Thrift filter.
   * 
   * - `false`: Disables the Thrift filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  thriftFilterEnabled?: boolean;
  /**
   * @remarks
   * The tracing sampling percentage.
   * 
   * @example
   * 100
   */
  traceSampling?: number;
  /**
   * @remarks
   * Specifies whether to enable Tracing Analysis. Valid values:
   * 
   * - `true`: Enables Tracing Analysis.
   * 
   * - `false`: Disables Tracing Analysis.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  tracing?: boolean;
  /**
   * @remarks
   * Specifies whether to use an existing certificate authority (CA) certificate and private key.
   * 
   * @example
   * false
   */
  useExistingCA?: boolean;
  /**
   * @remarks
   * The virtual switch ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ["vsw-xzegf5dndkbf4m6eg****"]
   */
  vSwitches?: string;
  /**
   * @remarks
   * The virtual private cloud (VPC) ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-xzelac2tw4ic7wz31****
   */
  vpcId?: string;
  /**
   * @remarks
   * Specifies whether to enable the WebAssembly filter. Valid values:
   * 
   * - `true`: Enables the WebAssembly filter.
   * 
   * - `false`: Disables the WebAssembly filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  webAssemblyFilterEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessLogEnabled: 'AccessLogEnabled',
      accessLogFile: 'AccessLogFile',
      accessLogFormat: 'AccessLogFormat',
      accessLogProject: 'AccessLogProject',
      accessLogServiceEnabled: 'AccessLogServiceEnabled',
      accessLogServiceHost: 'AccessLogServiceHost',
      accessLogServicePort: 'AccessLogServicePort',
      apiServerLoadBalancerSpec: 'ApiServerLoadBalancerSpec',
      apiServerPublicEip: 'ApiServerPublicEip',
      auditProject: 'AuditProject',
      autoRenew: 'AutoRenew',
      autoRenewPeriod: 'AutoRenewPeriod',
      CRAggregationEnabled: 'CRAggregationEnabled',
      certChain: 'CertChain',
      chargeType: 'ChargeType',
      clusterDomain: 'ClusterDomain',
      clusterSpec: 'ClusterSpec',
      configSourceEnabled: 'ConfigSourceEnabled',
      configSourceNacosID: 'ConfigSourceNacosID',
      controlPlaneLogEnabled: 'ControlPlaneLogEnabled',
      controlPlaneLogProject: 'ControlPlaneLogProject',
      customizedPrometheus: 'CustomizedPrometheus',
      customizedZipkin: 'CustomizedZipkin',
      DNSProxyingEnabled: 'DNSProxyingEnabled',
      dubboFilterEnabled: 'DubboFilterEnabled',
      edition: 'Edition',
      enableACMG: 'EnableACMG',
      enableAmbient: 'EnableAmbient',
      enableAudit: 'EnableAudit',
      enableCRHistory: 'EnableCRHistory',
      enableSDSServer: 'EnableSDSServer',
      excludeIPRanges: 'ExcludeIPRanges',
      excludeInboundPorts: 'ExcludeInboundPorts',
      excludeOutboundPorts: 'ExcludeOutboundPorts',
      existingCaCert: 'ExistingCaCert',
      existingCaKey: 'ExistingCaKey',
      existingCaType: 'ExistingCaType',
      existingRootCaCert: 'ExistingRootCaCert',
      existingRootCaKey: 'ExistingRootCaKey',
      filterGatewayClusterConfig: 'FilterGatewayClusterConfig',
      gatewayAPIEnabled: 'GatewayAPIEnabled',
      guestCluster: 'GuestCluster',
      includeIPRanges: 'IncludeIPRanges',
      istioVersion: 'IstioVersion',
      kialiEnabled: 'KialiEnabled',
      localityLBConf: 'LocalityLBConf',
      localityLoadBalancing: 'LocalityLoadBalancing',
      MSEEnabled: 'MSEEnabled',
      multiBufferEnabled: 'MultiBufferEnabled',
      multiBufferPollDelay: 'MultiBufferPollDelay',
      mysqlFilterEnabled: 'MysqlFilterEnabled',
      name: 'Name',
      OPALimitCPU: 'OPALimitCPU',
      OPALimitMemory: 'OPALimitMemory',
      OPALogLevel: 'OPALogLevel',
      OPARequestCPU: 'OPARequestCPU',
      OPARequestMemory: 'OPARequestMemory',
      opaEnabled: 'OpaEnabled',
      openAgentPolicy: 'OpenAgentPolicy',
      period: 'Period',
      pilotLoadBalancerSpec: 'PilotLoadBalancerSpec',
      playgroundScene: 'PlaygroundScene',
      prometheusUrl: 'PrometheusUrl',
      proxyLimitCPU: 'ProxyLimitCPU',
      proxyLimitMemory: 'ProxyLimitMemory',
      proxyRequestCPU: 'ProxyRequestCPU',
      proxyRequestMemory: 'ProxyRequestMemory',
      redisFilterEnabled: 'RedisFilterEnabled',
      regionId: 'RegionId',
      tag: 'Tag',
      telemetry: 'Telemetry',
      thriftFilterEnabled: 'ThriftFilterEnabled',
      traceSampling: 'TraceSampling',
      tracing: 'Tracing',
      useExistingCA: 'UseExistingCA',
      vSwitches: 'VSwitches',
      vpcId: 'VpcId',
      webAssemblyFilterEnabled: 'WebAssemblyFilterEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLogEnabled: 'boolean',
      accessLogFile: 'string',
      accessLogFormat: 'string',
      accessLogProject: 'string',
      accessLogServiceEnabled: 'boolean',
      accessLogServiceHost: 'string',
      accessLogServicePort: 'number',
      apiServerLoadBalancerSpec: 'string',
      apiServerPublicEip: 'boolean',
      auditProject: 'string',
      autoRenew: 'boolean',
      autoRenewPeriod: 'number',
      CRAggregationEnabled: 'boolean',
      certChain: 'string',
      chargeType: 'string',
      clusterDomain: 'string',
      clusterSpec: 'string',
      configSourceEnabled: 'boolean',
      configSourceNacosID: 'string',
      controlPlaneLogEnabled: 'boolean',
      controlPlaneLogProject: 'string',
      customizedPrometheus: 'boolean',
      customizedZipkin: 'boolean',
      DNSProxyingEnabled: 'boolean',
      dubboFilterEnabled: 'boolean',
      edition: 'string',
      enableACMG: 'boolean',
      enableAmbient: 'boolean',
      enableAudit: 'boolean',
      enableCRHistory: 'boolean',
      enableSDSServer: 'boolean',
      excludeIPRanges: 'string',
      excludeInboundPorts: 'string',
      excludeOutboundPorts: 'string',
      existingCaCert: 'string',
      existingCaKey: 'string',
      existingCaType: 'string',
      existingRootCaCert: 'string',
      existingRootCaKey: 'string',
      filterGatewayClusterConfig: 'boolean',
      gatewayAPIEnabled: 'boolean',
      guestCluster: 'string',
      includeIPRanges: 'string',
      istioVersion: 'string',
      kialiEnabled: 'boolean',
      localityLBConf: 'string',
      localityLoadBalancing: 'boolean',
      MSEEnabled: 'boolean',
      multiBufferEnabled: 'boolean',
      multiBufferPollDelay: 'string',
      mysqlFilterEnabled: 'boolean',
      name: 'string',
      OPALimitCPU: 'string',
      OPALimitMemory: 'string',
      OPALogLevel: 'string',
      OPARequestCPU: 'string',
      OPARequestMemory: 'string',
      opaEnabled: 'boolean',
      openAgentPolicy: 'boolean',
      period: 'number',
      pilotLoadBalancerSpec: 'string',
      playgroundScene: 'string',
      prometheusUrl: 'string',
      proxyLimitCPU: 'string',
      proxyLimitMemory: 'string',
      proxyRequestCPU: 'string',
      proxyRequestMemory: 'string',
      redisFilterEnabled: 'boolean',
      regionId: 'string',
      tag: { 'type': 'array', 'itemType': CreateServiceMeshRequestTag },
      telemetry: 'boolean',
      thriftFilterEnabled: 'boolean',
      traceSampling: 'number',
      tracing: 'boolean',
      useExistingCA: 'boolean',
      vSwitches: 'string',
      vpcId: 'string',
      webAssemblyFilterEnabled: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

