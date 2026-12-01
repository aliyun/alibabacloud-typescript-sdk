// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMeshFeatureRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable access log collection. Valid values:
   * 
   * - `true`: enables access log collection.
   * 
   * - `false`: disables access log collection.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  accessLogEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable access logs. Valid values:
   * 
   * - `""`: disables access logs.
   * 
   * - `/dev/stdout`: enables access logs.
   * 
   * @example
   * “”
   */
  accessLogFile?: string;
  /**
   * @remarks
   * The custom format of access logs. This parameter is ignored if access log collection is disabled. The value must be a JSON string. The JSON string must contain the following keys: authority_for, bytes_received, bytes_sent, downstream_local_address, downstream_remote_address, duration, istio_policy_status, method, path, protocol, requested_server_name, response_code, response_flags, route_name, start_time, trace_id, upstream_cluster, upstream_host, upstream_local_address, upstream_service_time, upstream_transport_failure_reason, user_agent, and x_forwarded_for.
   * 
   * @example
   * {"authority_for":"%REQ(:AUTHORITY)%","bytes_received":"%BYTES_RECEIVED%","bytes_sent":"%BYTES_SENT%","downstream_local_address":"%DOWNSTREAM_LOCAL_ADDRESS%","downstream_remote_address":"%DOWNSTREAM_REMOTE_ADDRESS%","duration":"%DURATION%","istio_policy_status":"%DYNAMIC_METADATA(istio.mixer:status)%","method":"%REQ(:METHOD)%","path":"%REQ(X-ENVOY-ORIGINAL-PATH?:PATH)%","protocol":"%PROTOCOL%","request_id":"%REQ(X-REQUEST-ID)%","requested_server_name":"%REQUESTED_SERVER_NAME%","response_code":"%RESPONSE_CODE%","response_flags":"%RESPONSE_FLAGS%","route_name":"%ROUTE_NAME%","start_time":"%START_TIME%","trace_id":"%REQ(X-B3-TRACEID)%","upstream_cluster":"%UPSTREAM_CLUSTER%","upstream_host":"%UPSTREAM_HOST%","upstream_local_address":"%UPSTREAM_LOCAL_ADDRESS%","upstream_service_time":"%RESP(X-ENVOY-UPSTREAM-SERVICE-TIME)%","upstream_transport_failure_reason":"%UPSTREAM_TRANSPORT_FAILURE_REASON%","user_agent":"%REQ(USER-AGENT)%","x_forwarded_for":"%REQ(X-FORWARDED-FOR)%"}
   */
  accessLogFormat?: string;
  /**
   * @remarks
   * Specifies whether to collect the access logs of the ASM gateway to Simple Log Service.
   * 
   * @example
   * false
   */
  accessLogGatewayEnabled?: boolean;
  /**
   * @remarks
   * The retention period of the access logs of the ingress gateway that are collected in SLS. Unit: days. For example, `30` indicates 30 days.
   * 
   * @example
   * 30
   */
  accessLogGatewayLifecycle?: number;
  /**
   * @remarks
   * The custom SLS project to which access logs are collected.
   * 
   * @example
   * mesh-log-cf245a429b6ff4b6e97f20797758e****
   */
  accessLogProject?: string;
  /**
   * @remarks
   * Specifies whether to enable the gRPC Access Log Service (ALS) of Envoy. Valid values:
   * 
   * - `true`: enables the gRPC ALS of Envoy.
   * 
   * - `false`: disables the gRPC ALS of Envoy.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  accessLogServiceEnabled?: boolean;
  /**
   * @remarks
   * The endpoint of the gRPC ALS of Envoy.
   * 
   * @example
   * 0.0.0.0
   */
  accessLogServiceHost?: string;
  /**
   * @remarks
   * The port of the gRPC ALS of Envoy.
   * 
   * @example
   * 9999
   */
  accessLogServicePort?: number;
  /**
   * @remarks
   * Specifies whether to collect the access logs of the sidecar proxy to Simple Log Service.
   * 
   * @example
   * false
   */
  accessLogSidecarEnabled?: boolean;
  /**
   * @remarks
   * The retention period of the access logs of the sidecar proxy that are collected in SLS. Unit: days. For example, `30` indicates 30 days.
   * 
   * @example
   * 30
   */
  accessLogSidecarLifecycle?: number;
  /**
   * @remarks
   * The SLS project that is used for mesh audit.
   * 
   * Default value: `mesh-log-{meshId}`.
   * 
   * @example
   * mesh-log-c08ba3fd1e64xxb0f8cc1ad8****
   */
  auditProject?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic sidecar proxy injection using pod annotations. Valid values:
   * 
   * - `true`: enables automatic sidecar proxy injection using pod annotations.
   * 
   * - `false`: disables automatic sidecar proxy injection using pod annotations.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  autoInjectionPolicyEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable data plane clusters to access Istio resources using the Kubernetes API. This feature is available only for ASM instances of v1.9.7.93 or later.
   * 
   * @example
   * false
   */
  CRAggregationEnabled?: boolean;
  /**
   * @remarks
   * The certificate chain from the CA certificate to the root certificate. The certificate chain must contain at least two certificates.
   * 
   * @example
   * Base64-encoded PEM certificate chain.
   */
  certChain?: string;
  /**
   * @remarks
   * The instance type of the service mesh. Valid values:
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
   * Specifies whether to enable Container Network Interface (CNI). Valid values:
   * 
   * - `true`: enables CNI.
   * 
   * - `false`: disables CNI.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  cniEnabled?: boolean;
  /**
   * @remarks
   * The namespaces that are excluded from CNI.
   * 
   * @example
   * kube-system
   */
  cniExcludeNamespaces?: string;
  /**
   * @remarks
   * The degree of parallelism for the sidecar proxy on the data plane.
   * 
   * @example
   * 2
   */
  concurrency?: number;
  /**
   * @remarks
   * Specifies whether to use an external service registry. Valid values:
   * 
   * - `true`: uses an external service registry.
   * 
   * - `false`: does not use an external service registry.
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
   * Specifies whether to use a self-managed Prometheus instance. Valid values:
   * 
   * - `true`: uses a self-managed Prometheus instance.
   * 
   * - `false`: does not use a self-managed Prometheus instance.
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
   * - `true`: uses a self-managed Zipkin system.
   * 
   * - `false`: does not use a self-managed Zipkin system.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  customizedZipkin?: boolean;
  /**
   * @remarks
   * Specifies whether to enable DNS proxying. Valid values:
   * 
   * - `true`: enables DNS proxying.
   * 
   * - `false`: disables DNS proxying.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  DNSProxyingEnabled?: boolean;
  /**
   * @remarks
   * The default scheduling configurations that ASM delivers to the data plane components. You can configure `nodeSelector` and `tolerations` in the JSON format.
   * 
   * > - Modifying this parameter is a high-risk operation. This operation restarts all data plane components in the ASM instance. Proceed with caution.
   * >
   * > - These configurations do not apply to ASM gateways. To configure scheduling for an ASM gateway, specify the scheduling configurations in the gateway settings.
   * 
   * @example
   * {"tolerations":[{"key":"test-taints", "operator":"Exists", "effect":"NoSchedule"}], "nodeSelector":{"kubernetes.io/hostname":"test-nodes"}}
   */
  defaultComponentsScheduleConfig?: string;
  /**
   * @remarks
   * The label selectors for the namespaces of the data plane. The selectors are used for selective service discovery.
   * 
   * @example
   * [{"matchExpressions":[{"key":"asm-discovery","operator":"Exists"}]}]
   */
  discoverySelectors?: string;
  /**
   * @remarks
   * Specifies whether to enable the Dubbo filter. Valid values:
   * 
   * - `true`: enables the Dubbo filter.
   * 
   * - `false`: disables the Dubbo filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  dubboFilterEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable mesh audit. To enable this feature, you must activate [Simple Log Service](https://sls.console.aliyun.com/). Valid values:
   * 
   * - `true`: enables mesh audit.
   * 
   * - `false`: disables mesh audit.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  enableAudit?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic diagnostics for the service mesh. If you enable this feature, the service mesh is automatically diagnosed when you modify an Istio resource in the service mesh.
   * 
   * @example
   * true
   */
  enableAutoDiagnosis?: boolean;
  /**
   * @remarks
   * Specifies whether to load the bootstrap configurations before the sidecar proxy starts.
   * 
   * @example
   * true
   */
  enableBootstrapXdsAgent?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the history revision management feature for Istio resources in Service Mesh (ASM).
   * 
   * @example
   * false
   */
  enableCRHistory?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic sidecar proxy injection for all namespaces. Valid values:
   * 
   * - `true`: enables automatic sidecar proxy injection for all namespaces.
   * 
   * - `false`: disables automatic sidecar proxy injection for all namespaces.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  enableNamespacesByDefault?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the Secret Discovery Service (SDS). Valid values:
   * 
   * - `true`: enables the SDS.
   * 
   * - `false`: disables the SDS.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  enableSDSServer?: boolean;
  /**
   * @remarks
   * The IP address ranges for which outbound traffic is not intercepted.
   * 
   * @example
   * 100.100.XXX.XXX
   */
  excludeIPRanges?: string;
  /**
   * @remarks
   * A comma-separated list of inbound ports that are excluded from redirection.
   * 
   * @example
   * 80,81
   */
  excludeInboundPorts?: string;
  /**
   * @remarks
   * A comma-separated list of outbound ports that are excluded from redirection.
   * 
   * @example
   * 80,81
   */
  excludeOutboundPorts?: string;
  /**
   * @remarks
   * The new CA certificate. You can modify this parameter only if you used a custom certificate when you created the service mesh.
   * 
   * @example
   * Base64-encoded PEM certificate.
   */
  existingCaCert?: string;
  /**
   * @remarks
   * The new CA key. You can modify this parameter only if you used a custom certificate when you created the service mesh.
   * 
   * @example
   * Base64-encoded PEM private key.
   */
  existingCaKey?: string;
  /**
   * @remarks
   * The new root certificate. You can modify this parameter only if you used a custom certificate when you created the service mesh.
   * 
   * @example
   * Base64-encoded PEM certificate.
   */
  existingRootCaCert?: string;
  /**
   * @remarks
   * Specifies whether to enable gateway configuration filtering. Valid values:
   * 
   * - `true`: enables gateway configuration filtering.
   * 
   * - `false`: disables gateway configuration filtering.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  filterGatewayClusterConfig?: boolean;
  /**
   * @remarks
   * Specifies whether to enable Gateway API. Valid values:
   * 
   * - `true`: enables Gateway API.
   * 
   * - `false`: disables Gateway API.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  gatewayAPIEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to wait for the sidecar proxy container to start before the application container starts when a pod is being started.
   * 
   * @example
   * true
   */
  holdApplicationUntilProxyStarts?: boolean;
  /**
   * @remarks
   * Specifies whether to enable support for HTTP 1.0. Valid values:
   * 
   * - `true`: enables support for HTTP 1.0.
   * 
   * - `false`: disables support for HTTP 1.0.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  http10Enabled?: boolean;
  /**
   * @remarks
   * The IP address ranges for which outbound traffic is intercepted.
   * 
   * @example
   * *
   */
  includeIPRanges?: string;
  /**
   * @remarks
   * The inbound ports for which traffic is redirected to the sidecar proxy.
   * 
   * @example
   * 80,81
   */
  includeInboundPorts?: string;
  /**
   * @remarks
   * The outbound ports for which traffic is redirected to the sidecar proxy.
   * 
   * @example
   * 8000,8001
   */
  includeOutboundPorts?: string;
  /**
   * @remarks
   * Specifies whether to create a Classic Load Balancer (CLB) instance for accessing the ASM mesh topology.
   * 
   * @example
   * false
   */
  integrateKiali?: boolean;
  /**
   * @remarks
   * The mode of inbound traffic interception by the sidecar proxy. Valid values:
   * 
   * - `REDIRECT`: the default interception mode. The sidecar proxy intercepts inbound traffic using redirection.
   * 
   * - `TPROXY`: the transparent proxy mode. The sidecar proxy intercepts inbound traffic using a transparent proxy.
   * 
   * @example
   * TPROXY
   */
  interceptionMode?: string;
  /**
   * @remarks
   * If you enable the mesh topology feature and use ARMS Prometheus to collect metrics, and the ARMS Prometheus instance has a token-based authentication configuration, you can use this parameter to specify the authentication token. This authorizes the mesh topology to access the ARMS Prometheus instance.
   * The value is a JSON-encoded string. The key in the JSON object is the ID of the data plane cluster, and the value is the authentication token of the ARMS Prometheus instance that is installed in the data plane cluster.
   * 
   * @example
   * {"c31e3b******5634b":"token_example"}
   */
  kialiArmsAuthTokens?: string;
  /**
   * @remarks
   * Specifies whether to enable the mesh topology feature. To enable this feature, you must first enable Prometheus to collect metrics. If you disable Prometheus to collect metrics, this feature is forcibly disabled. Valid values:
   * 
   * - `true`: enables the mesh topology feature.
   * 
   * - `false`: disables the mesh topology feature.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  kialiEnabled?: boolean;
  /**
   * @remarks
   * If you enable the mesh topology feature and create a CLB instance to access the mesh topology, you can use this parameter to configure the CLB instance for the mesh topology service in different clusters using annotations.
   * 
   * The value is a JSON-encoded string. The key in the JSON object is the ID of the data plane cluster, and the value is the annotation of the mesh topology service in the data plane cluster.
   * 
   * For more information about how to configure a CLB instance using annotations, see <props="intl">[Use annotations to configure a Classic Load Balancer (CLB) instance](https://www.alibabacloud.com/help/container-service-for-kubernetes/latest/use-annotations-to-configure-load-balancing-1).
   * 
   * @example
   * {"c31e3b******5634b":{"service.beta.kubernetes.io/alibaba-cloud-loadbalancer-address-type":"intranet"}}
   */
  kialiServiceAnnotations?: string;
  /**
   * @remarks
   * The labels of the workloads that are offloaded.
   * 
   * @example
   * name=xx,region=xx
   */
  labelsForOffloadedWorkloads?: string;
  /**
   * @remarks
   * The lifecycle of the istio-proxy container.
   * 
   * @example
   * {"postStart":{"exec":{"command":["pilot-agent","wait"]}},"preStop":{"exec":{"command":["/bin/sh","-c","sleep 15"]}}}
   */
  lifecycle?: string;
  /**
   * @remarks
   * The configurations of locality-based load balancing. Valid values:
   * 
   * - `failover`: the configurations of cross-region failover. Example:
   * 
   * ```
   *     failover: [//  struct, the configurations of cross-region failover.
   *         {
   *             // When a service in the China (Beijing) region fails, traffic is transferred to the same service in the China (Hangzhou) region.
   *             from: "cn-beijing", 
   *             to: "cn-hangzhou",
   *         }
   *     ]
   * ```
   * 
   * - `distribute`: the configurations of cross-region traffic distribution. Example:
   * 
   * ```
   * distribute: [ // struct, the configurations of cross-region traffic distribution.
   *         {
   *             // For traffic that is routed to the China (Beijing) region, 70% of the traffic is allocated to the China (Beijing) region and 30% is allocated to the China (Hangzhou) region.
   *             "from": "cn-beijing",
   *             "to": {
   *                 "cn-beijing": 70,
   *                 "cn-hangzhou": 30,
   *             }
   *         }
   *     ]
   * ```
   * 
   * @example
   * {"failover":[{"from":"cn-hangzhou","to":"cn-shanghai"}]}
   */
  localityLBConf?: string;
  /**
   * @remarks
   * Specifies whether to enable locality-based load balancing. Valid values:
   * 
   * - `true`: enables locality-based load balancing.
   * 
   * - `false`: disables locality-based load balancing.
   * 
   * Default value: `false`.
   * 
   * @example
   * true
   */
  localityLoadBalancing?: boolean;
  /**
   * @remarks
   * The log level of the sidecar proxy on the data plane. The log levels are sorted in ascending order of the log verbosity: `none`, `error`, `warn`, `info`, and `debug`.
   * 
   * @example
   * info
   */
  logLevel?: string;
  /**
   * @remarks
   * Specifies whether to enable Microservices Engine (MSE). Valid values:
   * 
   * - `true`: enables MSE.
   * 
   * - `false`: disables MSE.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  MSEEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the MultiBuffer-based acceleration feature.
   * 
   * @example
   * false
   */
  multiBufferEnabled?: boolean;
  /**
   * @remarks
   * The polling delay for the MultiBuffer feature. The default value is empty.
   * 
   * @example
   * 0.02s
   */
  multiBufferPollDelay?: string;
  /**
   * @remarks
   * Specifies whether to enable the MySQL filter. Valid values:
   * 
   * - `true`: enables the MySQL filter.
   * 
   * - `false`: disables the MySQL filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  mysqlFilterEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic node feature discovery.
   * 
   * @example
   * false
   */
  NFDEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to remove the feature labels from nodes when you disable automatic node feature discovery.
   * 
   * This parameter is required only when you set `NFDEnabled` to `false`.
   * 
   * @example
   * false
   */
  NFDLabelPruned?: boolean;
  /**
   * @remarks
   * The maximum number of CPU cores that are allowed for the pod responsible for OPA proxy injection. For example, `1000m` indicates one CPU core.
   * 
   * @example
   * 1000m
   */
  OPAInjectorCPULimit?: string;
  /**
   * @remarks
   * The minimum number of CPU cores that are requested by the pod responsible for OPA proxy injection. For example, `1000m` indicates one CPU core.
   * 
   * @example
   * 80m
   */
  OPAInjectorCPURequirement?: string;
  /**
   * @remarks
   * The maximum memory that is allowed for the pod responsible for OPA proxy injection. For example, `1024Mi` indicates 1024 MB.
   * 
   * @example
   * 1024Mi
   */
  OPAInjectorMemoryLimit?: string;
  /**
   * @remarks
   * The minimum memory that is requested by the pod responsible for OPA proxy injection. For example, `50Mi` indicates 50 MB.
   * 
   * @example
   * 50Mi
   */
  OPAInjectorMemoryRequirement?: string;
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
   * The memory resource limit of the OPA proxy container.
   * 
   * @example
   * 1024Mi
   */
  OPALimitMemory?: string;
  /**
   * @remarks
   * The log level of the OPA proxy container. Valid values:
   * 
   * - `info`: outputs all information.
   * 
   * - `debug`: outputs debugging information and error messages.
   * 
   * - `error`: outputs only error messages.
   * 
   * @example
   * info
   */
  OPALogLevel?: string;
  /**
   * @remarks
   * The CPU resource request of the OPA proxy container.
   * 
   * @example
   * 1
   */
  OPARequestCPU?: string;
  /**
   * @remarks
   * The memory resource request of the OPA proxy container.
   * 
   * @example
   * 512Mi
   */
  OPARequestMemory?: string;
  /**
   * @remarks
   * Specifies whether to enable OPA injection scope control. Valid values:
   * 
   * - `true`: enables OPA injection scope control.
   * 
   * - `false`: disables OPA injection scope control.
   * 
   * @example
   * false
   */
  OPAScopeInjected?: boolean;
  /**
   * @remarks
   * Specifies whether to enable OPA. Valid values:
   * 
   * - `true`: enables OPA.
   * 
   * - `false`: disables OPA.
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
   * - `true`: integrates with the OPA plug-in.
   * 
   * - `false`: does not integrate with the OPA plug-in.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  openAgentPolicy?: boolean;
  /**
   * @remarks
   * The policy for accessing external services. Valid values:
   * 
   * - `ALLOW_ANY`: allows access to all external services.
   * 
   * - `REGISTRY_ONLY`: allows access to only the services that are registered with the service mesh.
   * 
   * @example
   * ALLOW_ANY
   */
  outboundTrafficPolicy?: string;
  /**
   * @remarks
   * Specifies whether to enable HTTP/3 support.
   * 
   * @example
   * false
   */
  pilotEnableQuicListeners?: boolean;
  /**
   * @remarks
   * The endpoint of the Prometheus service. If you do not use a self-managed Prometheus instance, use the endpoint of an ARMS Prometheus instance.
   * 
   * @example
   * http://prometheus:9090
   */
  prometheusUrl?: string;
  /**
   * @remarks
   * The CPU resource limit of the istio-init container.
   * 
   * @example
   * 2000m
   */
  proxyInitCPUResourceLimit?: string;
  /**
   * @remarks
   * The CPU resource request of the istio-init container.
   * 
   * @example
   * 10m
   */
  proxyInitCPUResourceRequest?: string;
  /**
   * @remarks
   * The memory resource limit of the istio-init container.
   * 
   * @example
   * 1024Mi
   */
  proxyInitMemoryResourceLimit?: string;
  /**
   * @remarks
   * The memory resource request of the istio-init container.
   * 
   * @example
   * 10Mi
   */
  proxyInitMemoryResourceRequest?: string;
  /**
   * @remarks
   * The CPU resource limit.
   * 
   * @example
   * 2000m
   */
  proxyLimitCPU?: string;
  /**
   * @remarks
   * The memory resource limit.
   * 
   * @example
   * 1024Mi
   */
  proxyLimitMemory?: string;
  /**
   * @remarks
   * The CPU resources required by the proxy.
   * 
   * @example
   * 100m
   */
  proxyRequestCPU?: string;
  /**
   * @remarks
   * The memory resources required by the proxy.
   * 
   * @example
   * 128Mi
   */
  proxyRequestMemory?: string;
  /**
   * @remarks
   * The additional metrics that are reported by the sidecar proxy on the data plane.
   * 
   * @example
   * {"inclusionRegexps":".*adaptive_concurrency.*"}
   */
  proxyStatsMatcher?: string;
  /**
   * @remarks
   * Specifies whether to enable the Redis filter. Valid values:
   * 
   * - `true`: enables the Redis filter.
   * 
   * - `false`: disables the Redis filter.
   *   Default value: `false`.
   * 
   * @example
   * false
   */
  redisFilterEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to install SMC acceleration.
   * 
   * @example
   * false
   */
  SMCEnabled?: boolean;
  /**
   * @remarks
   * The ID of the service mesh.
   * 
   * This parameter is required.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The CPU resource limit of the sidecar injector pod.
   * 
   * @example
   * 4000m
   */
  sidecarInjectorLimitCPU?: string;
  /**
   * @remarks
   * The memory resource limit of the sidecar injector pod.
   * 
   * @example
   * 2048Mi
   */
  sidecarInjectorLimitMemory?: string;
  /**
   * @remarks
   * The CPU resource request of the sidecar injector pod.
   * 
   * @example
   * 1000m
   */
  sidecarInjectorRequestCPU?: string;
  /**
   * @remarks
   * The memory resource request of the sidecar injector pod.
   * 
   * @example
   * 512Mi
   */
  sidecarInjectorRequestMemory?: string;
  /**
   * @remarks
   * Other configurations for automatic sidecar proxy injection. The value must be in the YAML format.
   * 
   * @example
   * {"injectedAnnotations":{"test/istio-init":"runtime/default2","test/istio-proxy":"runtime/default"},"replicaCount":2,"nodeSelector":{"beta.kubernetes.io/os":"linux"}}
   */
  sidecarInjectorWebhookAsYaml?: string;
  /**
   * @remarks
   * Specifies whether to enable Prometheus to collect metrics. We recommend that you use [Managed Service for Prometheus](https://arms.console.aliyun.com/). Valid values:
   * 
   * - `true`: enables Prometheus to collect metrics.
   * 
   * - `false`: disables Prometheus to collect metrics.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  telemetry?: boolean;
  /**
   * @remarks
   * The duration for which the istio-proxy container waits for connections to drain before termination. For example, a value of 5s indicates 5 seconds.
   * 
   * @example
   * 5s
   */
  terminationDrainDuration?: string;
  /**
   * @remarks
   * Specifies whether to enable the Thrift filter. Valid values:
   * 
   * - `true`: enables the Thrift filter.
   * 
   * - `false`: disables the Thrift filter.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  thriftFilterEnabled?: boolean;
  /**
   * @remarks
   * The custom tags for Tracing Analysis. The value must be a JSON string. The structure is as follows:
   * 
   * ```
   * {
   *     "name1": CustomTag,
   *     "name2": CustomTag
   * }
   * ```
   * 
   * The CustomTag structure can be literal, header, or environment. Select one of them.
   * 
   * ```
   * {
   *     "literal": {
   *         "value": "static field"
   *     }
   *     "header": {
   *         "name": "HEADER name",
   *         "defaultValue": "The default value to use if the specified header does not exist."
   *     }
   *     "environment": {
   *         "name": "Environment variable name",
   *         "defaultValue": "The default value to use if the specified environment variable does not exist."
   *     }
   * }
   * ```
   * 
   * @example
   * {"mytag": {"literal":{"value":"test"}}}
   */
  traceCustomTags?: string;
  /**
   * @remarks
   * The maximum length of the URI of the request that is contained in the \`HttpUrl\` span tag. Default value: `256`.
   * 
   * @example
   * 256
   */
  traceMaxPathTagLength?: string;
  /**
   * @remarks
   * The sampling percentage for Tracing Analysis.
   * 
   * @example
   * 100
   */
  traceSampling?: number;
  /**
   * @remarks
   * Specifies whether to enable Tracing Analysis. To enable this feature, you must activate [Managed Service for OpenTelemetry](https://tracing-analysis.console.aliyun.com/). Valid values:
   * 
   * - `true`: enables Tracing Analysis.
   * 
   * - `false`: disables Tracing Analysis.
   * 
   * Default value: `false`.
   * 
   * @example
   * false
   */
  tracing?: boolean;
  /**
   * @remarks
   * The maximum number of CPU cores that are allowed for the proxy service for exporting Tracing Analysis data. For example, `1000m` indicates one CPU core.
   * 
   * @example
   * 1000Mi
   */
  tracingOnExtZipkinLimitCPU?: string;
  /**
   * @remarks
   * The maximum memory that is allowed for the proxy service for exporting Tracing Analysis data. For example, `1Mi` indicates 1 MB.
   * 
   * @example
   * 1024Mi
   */
  tracingOnExtZipkinLimitMemory?: string;
  /**
   * @remarks
   * The number of replicas for the proxy service that exports Tracing Analysis data.
   * 
   * @example
   * 2
   */
  tracingOnExtZipkinReplicaCount?: string;
  /**
   * @remarks
   * The minimum number of CPU cores that are requested by the proxy service for exporting Tracing Analysis data. For example, `1000m` indicates one CPU core.
   * 
   * @example
   * 200m
   */
  tracingOnExtZipkinRequestCPU?: string;
  /**
   * @remarks
   * The minimum memory that is requested by the proxy service for exporting Tracing Analysis data. For example, `1Mi` indicates 1 MB.
   * 
   * @example
   * 200Mi
   */
  tracingOnExtZipkinRequestMemory?: string;
  /**
   * @remarks
   * Specifies whether to enable the WebAssembly filter. Valid values:
   * 
   * - `true`: enables the WebAssembly filter.
   * 
   * - `false`: disables the WebAssembly filter.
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
      accessLogGatewayEnabled: 'AccessLogGatewayEnabled',
      accessLogGatewayLifecycle: 'AccessLogGatewayLifecycle',
      accessLogProject: 'AccessLogProject',
      accessLogServiceEnabled: 'AccessLogServiceEnabled',
      accessLogServiceHost: 'AccessLogServiceHost',
      accessLogServicePort: 'AccessLogServicePort',
      accessLogSidecarEnabled: 'AccessLogSidecarEnabled',
      accessLogSidecarLifecycle: 'AccessLogSidecarLifecycle',
      auditProject: 'AuditProject',
      autoInjectionPolicyEnabled: 'AutoInjectionPolicyEnabled',
      CRAggregationEnabled: 'CRAggregationEnabled',
      certChain: 'CertChain',
      clusterSpec: 'ClusterSpec',
      cniEnabled: 'CniEnabled',
      cniExcludeNamespaces: 'CniExcludeNamespaces',
      concurrency: 'Concurrency',
      configSourceEnabled: 'ConfigSourceEnabled',
      configSourceNacosID: 'ConfigSourceNacosID',
      customizedPrometheus: 'CustomizedPrometheus',
      customizedZipkin: 'CustomizedZipkin',
      DNSProxyingEnabled: 'DNSProxyingEnabled',
      defaultComponentsScheduleConfig: 'DefaultComponentsScheduleConfig',
      discoverySelectors: 'DiscoverySelectors',
      dubboFilterEnabled: 'DubboFilterEnabled',
      enableAudit: 'EnableAudit',
      enableAutoDiagnosis: 'EnableAutoDiagnosis',
      enableBootstrapXdsAgent: 'EnableBootstrapXdsAgent',
      enableCRHistory: 'EnableCRHistory',
      enableNamespacesByDefault: 'EnableNamespacesByDefault',
      enableSDSServer: 'EnableSDSServer',
      excludeIPRanges: 'ExcludeIPRanges',
      excludeInboundPorts: 'ExcludeInboundPorts',
      excludeOutboundPorts: 'ExcludeOutboundPorts',
      existingCaCert: 'ExistingCaCert',
      existingCaKey: 'ExistingCaKey',
      existingRootCaCert: 'ExistingRootCaCert',
      filterGatewayClusterConfig: 'FilterGatewayClusterConfig',
      gatewayAPIEnabled: 'GatewayAPIEnabled',
      holdApplicationUntilProxyStarts: 'HoldApplicationUntilProxyStarts',
      http10Enabled: 'Http10Enabled',
      includeIPRanges: 'IncludeIPRanges',
      includeInboundPorts: 'IncludeInboundPorts',
      includeOutboundPorts: 'IncludeOutboundPorts',
      integrateKiali: 'IntegrateKiali',
      interceptionMode: 'InterceptionMode',
      kialiArmsAuthTokens: 'KialiArmsAuthTokens',
      kialiEnabled: 'KialiEnabled',
      kialiServiceAnnotations: 'KialiServiceAnnotations',
      labelsForOffloadedWorkloads: 'LabelsForOffloadedWorkloads',
      lifecycle: 'Lifecycle',
      localityLBConf: 'LocalityLBConf',
      localityLoadBalancing: 'LocalityLoadBalancing',
      logLevel: 'LogLevel',
      MSEEnabled: 'MSEEnabled',
      multiBufferEnabled: 'MultiBufferEnabled',
      multiBufferPollDelay: 'MultiBufferPollDelay',
      mysqlFilterEnabled: 'MysqlFilterEnabled',
      NFDEnabled: 'NFDEnabled',
      NFDLabelPruned: 'NFDLabelPruned',
      OPAInjectorCPULimit: 'OPAInjectorCPULimit',
      OPAInjectorCPURequirement: 'OPAInjectorCPURequirement',
      OPAInjectorMemoryLimit: 'OPAInjectorMemoryLimit',
      OPAInjectorMemoryRequirement: 'OPAInjectorMemoryRequirement',
      OPALimitCPU: 'OPALimitCPU',
      OPALimitMemory: 'OPALimitMemory',
      OPALogLevel: 'OPALogLevel',
      OPARequestCPU: 'OPARequestCPU',
      OPARequestMemory: 'OPARequestMemory',
      OPAScopeInjected: 'OPAScopeInjected',
      opaEnabled: 'OpaEnabled',
      openAgentPolicy: 'OpenAgentPolicy',
      outboundTrafficPolicy: 'OutboundTrafficPolicy',
      pilotEnableQuicListeners: 'PilotEnableQuicListeners',
      prometheusUrl: 'PrometheusUrl',
      proxyInitCPUResourceLimit: 'ProxyInitCPUResourceLimit',
      proxyInitCPUResourceRequest: 'ProxyInitCPUResourceRequest',
      proxyInitMemoryResourceLimit: 'ProxyInitMemoryResourceLimit',
      proxyInitMemoryResourceRequest: 'ProxyInitMemoryResourceRequest',
      proxyLimitCPU: 'ProxyLimitCPU',
      proxyLimitMemory: 'ProxyLimitMemory',
      proxyRequestCPU: 'ProxyRequestCPU',
      proxyRequestMemory: 'ProxyRequestMemory',
      proxyStatsMatcher: 'ProxyStatsMatcher',
      redisFilterEnabled: 'RedisFilterEnabled',
      SMCEnabled: 'SMCEnabled',
      serviceMeshId: 'ServiceMeshId',
      sidecarInjectorLimitCPU: 'SidecarInjectorLimitCPU',
      sidecarInjectorLimitMemory: 'SidecarInjectorLimitMemory',
      sidecarInjectorRequestCPU: 'SidecarInjectorRequestCPU',
      sidecarInjectorRequestMemory: 'SidecarInjectorRequestMemory',
      sidecarInjectorWebhookAsYaml: 'SidecarInjectorWebhookAsYaml',
      telemetry: 'Telemetry',
      terminationDrainDuration: 'TerminationDrainDuration',
      thriftFilterEnabled: 'ThriftFilterEnabled',
      traceCustomTags: 'TraceCustomTags',
      traceMaxPathTagLength: 'TraceMaxPathTagLength',
      traceSampling: 'TraceSampling',
      tracing: 'Tracing',
      tracingOnExtZipkinLimitCPU: 'TracingOnExtZipkinLimitCPU',
      tracingOnExtZipkinLimitMemory: 'TracingOnExtZipkinLimitMemory',
      tracingOnExtZipkinReplicaCount: 'TracingOnExtZipkinReplicaCount',
      tracingOnExtZipkinRequestCPU: 'TracingOnExtZipkinRequestCPU',
      tracingOnExtZipkinRequestMemory: 'TracingOnExtZipkinRequestMemory',
      webAssemblyFilterEnabled: 'WebAssemblyFilterEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLogEnabled: 'boolean',
      accessLogFile: 'string',
      accessLogFormat: 'string',
      accessLogGatewayEnabled: 'boolean',
      accessLogGatewayLifecycle: 'number',
      accessLogProject: 'string',
      accessLogServiceEnabled: 'boolean',
      accessLogServiceHost: 'string',
      accessLogServicePort: 'number',
      accessLogSidecarEnabled: 'boolean',
      accessLogSidecarLifecycle: 'number',
      auditProject: 'string',
      autoInjectionPolicyEnabled: 'boolean',
      CRAggregationEnabled: 'boolean',
      certChain: 'string',
      clusterSpec: 'string',
      cniEnabled: 'boolean',
      cniExcludeNamespaces: 'string',
      concurrency: 'number',
      configSourceEnabled: 'boolean',
      configSourceNacosID: 'string',
      customizedPrometheus: 'boolean',
      customizedZipkin: 'boolean',
      DNSProxyingEnabled: 'boolean',
      defaultComponentsScheduleConfig: 'string',
      discoverySelectors: 'string',
      dubboFilterEnabled: 'boolean',
      enableAudit: 'boolean',
      enableAutoDiagnosis: 'boolean',
      enableBootstrapXdsAgent: 'boolean',
      enableCRHistory: 'boolean',
      enableNamespacesByDefault: 'boolean',
      enableSDSServer: 'boolean',
      excludeIPRanges: 'string',
      excludeInboundPorts: 'string',
      excludeOutboundPorts: 'string',
      existingCaCert: 'string',
      existingCaKey: 'string',
      existingRootCaCert: 'string',
      filterGatewayClusterConfig: 'boolean',
      gatewayAPIEnabled: 'boolean',
      holdApplicationUntilProxyStarts: 'boolean',
      http10Enabled: 'boolean',
      includeIPRanges: 'string',
      includeInboundPorts: 'string',
      includeOutboundPorts: 'string',
      integrateKiali: 'boolean',
      interceptionMode: 'string',
      kialiArmsAuthTokens: 'string',
      kialiEnabled: 'boolean',
      kialiServiceAnnotations: 'string',
      labelsForOffloadedWorkloads: 'string',
      lifecycle: 'string',
      localityLBConf: 'string',
      localityLoadBalancing: 'boolean',
      logLevel: 'string',
      MSEEnabled: 'boolean',
      multiBufferEnabled: 'boolean',
      multiBufferPollDelay: 'string',
      mysqlFilterEnabled: 'boolean',
      NFDEnabled: 'boolean',
      NFDLabelPruned: 'boolean',
      OPAInjectorCPULimit: 'string',
      OPAInjectorCPURequirement: 'string',
      OPAInjectorMemoryLimit: 'string',
      OPAInjectorMemoryRequirement: 'string',
      OPALimitCPU: 'string',
      OPALimitMemory: 'string',
      OPALogLevel: 'string',
      OPARequestCPU: 'string',
      OPARequestMemory: 'string',
      OPAScopeInjected: 'boolean',
      opaEnabled: 'boolean',
      openAgentPolicy: 'boolean',
      outboundTrafficPolicy: 'string',
      pilotEnableQuicListeners: 'boolean',
      prometheusUrl: 'string',
      proxyInitCPUResourceLimit: 'string',
      proxyInitCPUResourceRequest: 'string',
      proxyInitMemoryResourceLimit: 'string',
      proxyInitMemoryResourceRequest: 'string',
      proxyLimitCPU: 'string',
      proxyLimitMemory: 'string',
      proxyRequestCPU: 'string',
      proxyRequestMemory: 'string',
      proxyStatsMatcher: 'string',
      redisFilterEnabled: 'boolean',
      SMCEnabled: 'boolean',
      serviceMeshId: 'string',
      sidecarInjectorLimitCPU: 'string',
      sidecarInjectorLimitMemory: 'string',
      sidecarInjectorRequestCPU: 'string',
      sidecarInjectorRequestMemory: 'string',
      sidecarInjectorWebhookAsYaml: 'string',
      telemetry: 'boolean',
      terminationDrainDuration: 'string',
      thriftFilterEnabled: 'boolean',
      traceCustomTags: 'string',
      traceMaxPathTagLength: 'string',
      traceSampling: 'number',
      tracing: 'boolean',
      tracingOnExtZipkinLimitCPU: 'string',
      tracingOnExtZipkinLimitMemory: 'string',
      tracingOnExtZipkinReplicaCount: 'string',
      tracingOnExtZipkinRequestCPU: 'string',
      tracingOnExtZipkinRequestMemory: 'string',
      webAssemblyFilterEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

