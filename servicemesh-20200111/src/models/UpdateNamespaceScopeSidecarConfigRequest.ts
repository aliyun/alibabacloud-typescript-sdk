// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateNamespaceScopeSidecarConfigRequestScaledSidecarResource extends $dara.Model {
  /**
   * @remarks
   * The baseline container for calculating sidecar resources.
   * 
   * @example
   * app
   */
  containerRef?: string;
  /**
   * @remarks
   * The resource calculation strategy for the sidecar.
   * 
   * @example
   * PercentageRef
   */
  resourceCalculationStrategy?: string;
  /**
   * @remarks
   * The resource percentage for the sidecar.
   * 
   * @example
   * 10
   */
  resourcePercentage?: number;
  static names(): { [key: string]: string } {
    return {
      containerRef: 'ContainerRef',
      resourceCalculationStrategy: 'ResourceCalculationStrategy',
      resourcePercentage: 'ResourcePercentage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerRef: 'string',
      resourceCalculationStrategy: 'string',
      resourcePercentage: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateNamespaceScopeSidecarConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The concurrency settings for the istio-proxy.
   * 
   * @example
   * 2
   */
  concurrency?: number;
  /**
   * @remarks
   * Specifies whether to enable core dumps for the sidecar proxy container. A core dump captures the memory state when a program crashes. Valid values:
   * 
   * - `true`: enables core dumps for the sidecar proxy container.
   * 
   * - `false`: disables core dumps for the sidecar proxy container.
   * 
   * @example
   * false
   */
  enableCoreDump?: boolean;
  /**
   * @remarks
   * The IP address ranges for outbound access that are not intercepted, corresponding to `global.proxy.excludelPRanges`.
   * 
   * @example
   * 172.16.0.0/12
   */
  excludeIPRanges?: string;
  /**
   * @remarks
   * The inbound traffic ports that bypass the sidecar proxy.
   * 
   * @example
   * 82
   */
  excludeInboundPorts?: string;
  /**
   * @remarks
   * The outbound traffic ports that bypass the sidecar proxy.
   * 
   * @example
   * 81
   */
  excludeOutboundPorts?: string;
  /**
   * @remarks
   * Specifies whether to wait for the istio-proxy to start before the application starts. Valid values:
   * 
   * - `true`: waits for the istio-proxy to start before the application starts.
   * 
   * - `false`: does not wait for the istio-proxy to start before the application starts.
   * 
   * @example
   * true
   */
  holdApplicationUntilProxyStarts?: boolean;
  /**
   * @remarks
   * The IP address ranges for outbound access that are intercepted, corresponding to `global.proxy.includelPRanges`.
   * 
   * @example
   * *
   */
  includeIPRanges?: string;
  /**
   * @remarks
   * The inbound traffic ports that are routed through the sidecar proxy.
   * 
   * @example
   * 83
   */
  includeInboundPorts?: string;
  /**
   * @remarks
   * The outbound traffic ports that are routed through the sidecar proxy.
   * 
   * @example
   * 84
   */
  includeOutboundPorts?: string;
  /**
   * @remarks
   * The interception policy of the sidecar proxy for inbound traffic. Valid values:
   * - `REDIRECT`: the default interception policy. The sidecar proxy intercepts inbound traffic by using redirection.
   * - `TPROXY`: the transparent proxy interception policy. The sidecar proxy intercepts inbound traffic in transparent proxy mode.
   * 
   * @example
   * TPROXY
   */
  interceptionMode?: string;
  /**
   * @remarks
   * Specifies whether to enable the DNS proxy feature. Valid values:
   * 
   * - `true`: enables the DNS proxy feature.
   * 
   * - `false`: disables the DNS proxy feature.
   * 
   * @example
   * true
   */
  istioDNSProxyEnabled?: boolean;
  /**
   * @remarks
   * The lifecycle settings of the sidecar proxy.
   * 
   * @example
   * {"postStart":{"exec":{"command":["pilot-agent","wait"]}},"preStop":{"exec":{"command":["/bin/sh","-c","sleep 15"]}}}
   */
  lifecycle?: string;
  /**
   * @remarks
   * The log level. Valid values: `info`, `debug`, `tracing`, and `error`.
   * 
   * @example
   * info
   */
  logLevel?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The post-start hook parameters for the istio-proxy.
   * 
   * @example
   * {"exec":{"command":["pilot-agent","wait"]}}
   */
  postStart?: string;
  /**
   * @remarks
   * The pre-stop hook parameters for the istio-proxy.
   * 
   * @example
   * {"exec":{"command":["/bin/sh","-c","sleep 15"]}}
   */
  preStop?: string;
  /**
   * @remarks
   * Specifies whether to run the sidecar proxy container in privileged mode in its security context. Valid values:
   * 
   * - `true`: The sidecar proxy container runs in privileged mode.
   * 
   * - `false`: The sidecar proxy container does not run in privileged mode.
   * 
   * @example
   * false
   */
  privileged?: boolean;
  /**
   * @remarks
   * The CPU resource limit for the sidecar proxy init container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the CPU resource limit for the sidecar proxy init container. Unit: millicore.
   * 
   * @example
   * 2000
   */
  proxyInitAckSloCPUResourceLimit?: string;
  /**
   * @remarks
   * The minimum CPU resource request for the sidecar proxy init container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the minimum CPU resource request for the sidecar proxy init container. Unit: millicore.
   * 
   * @example
   * 100
   */
  proxyInitAckSloCPUResourceRequest?: string;
  /**
   * @remarks
   * The memory resource limit for the sidecar proxy init container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the memory resource limit for the sidecar proxy init container.
   * 
   * @example
   * 2048Mi
   */
  proxyInitAckSloMemoryResourceLimit?: string;
  /**
   * @remarks
   * The minimum memory resource request for the sidecar proxy init container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the minimum memory resource request for the sidecar proxy init container.
   * 
   * @example
   * 128Mi
   */
  proxyInitAckSloMemoryResourceRequest?: string;
  /**
   * @remarks
   * The CPU resource limit for the sidecar proxy init container.
   * 
   * @example
   * 2000 m
   */
  proxyInitCPUResourceLimit?: string;
  /**
   * @remarks
   * The minimum CPU resource request for the sidecar proxy init container.
   * 
   * @example
   * 60 m
   */
  proxyInitCPUResourceRequest?: string;
  /**
   * @remarks
   * The memory resource limit for the sidecar proxy init container.
   * 
   * @example
   * 50 Mi
   */
  proxyInitMemoryResourceLimit?: string;
  /**
   * @remarks
   * The minimum memory resource request for the sidecar proxy init container.
   * 
   * @example
   * 30 Mi
   */
  proxyInitMemoryResourceRequest?: string;
  /**
   * @remarks
   * The additional environment variables added to the sidecar proxy, represented as a JSON object. The keys and values in the JSON object represent the keys and values of the environment variables added to the sidecar proxy.
   * 
   * @example
   * {"EXIT_ON_ZERO_ACTIVE_CONNECTIONS":"true"}
   */
  proxyMetadata?: string;
  /**
   * @remarks
   * The metrics used for Envoy monitoring and statistics, represented in JSON format.
   * 
   * @example
   * { "inclusionPrefixes": [ "cluster.outbound", "cluster_manager", "listener_manager", "server", "cluster.xds-grpc" ], "inclusionRegexps": [ "listener.*.downstream_cx_total", "listener.*.downstream_cx_active" ] }
   */
  proxyStatsMatcher?: string;
  /**
   * @remarks
   * The minimum number of consecutive failed readiness probes required to consider the sidecar proxy container not ready.
   * 
   * @example
   * 5
   */
  readinessFailureThreshold?: number;
  /**
   * @remarks
   * The wait time before the readiness probe starts for the sidecar proxy container. Unit: seconds.
   * 
   * @example
   * 1
   */
  readinessInitialDelaySeconds?: number;
  /**
   * @remarks
   * The interval between two consecutive readiness probes for the sidecar proxy container. Unit: seconds.
   * 
   * @example
   * 2
   */
  readinessPeriodSeconds?: number;
  /**
   * @remarks
   * The Envoy runtime parameters in the sidecar proxy. The value is a serialized JSON string of an object, where the keys are the Envoy runtime parameters and the values are the corresponding parameter values.
   * 
   * Currently, the following runtime parameter can be configured:
   * * global_downstream_max_connections: the maximum number of downstream connections allowed by Envoy.
   * 
   * @example
   * {"overload.global_downstream_max_connections":"65536"}
   */
  runtimeValues?: string;
  /**
   * @remarks
   * Specifies whether to enable SMC-R optimization. SMC-R optimization improves cross-node communication performance and relies on Alibaba Cloud Linux 3 and eRDMA network devices on nodes.
   * 
   * @example
   * false
   */
  SMCEnabled?: boolean;
  /**
   * @remarks
   * The dynamic configuration of sidecar resources by proportion.
   */
  scaledSidecarResource?: UpdateNamespaceScopeSidecarConfigRequestScaledSidecarResource;
  /**
   * @remarks
   * The ASM instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ca04bc38979214bf2882be79d39b4****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The CPU resource limit for the sidecar proxy container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the CPU resource limit for the sidecar proxy container. Unit: millicore.
   * 
   * @example
   * 2000
   */
  sidecarProxyAckSloCPUResourceLimit?: string;
  /**
   * @remarks
   * The minimum CPU resource request for the sidecar proxy container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the minimum CPU resource request for the sidecar proxy container. Unit: millicore.
   * 
   * @example
   * 100
   */
  sidecarProxyAckSloCPUResourceRequest?: string;
  /**
   * @remarks
   * The memory resource limit for the sidecar proxy container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the memory resource limit for the sidecar proxy container.
   * 
   * @example
   * 2048Mi
   */
  sidecarProxyAckSloMemoryResourceLimit?: string;
  /**
   * @remarks
   * The minimum memory resource request for the sidecar proxy container in the form of ACK dynamic resource overcommitment. When a pod has the ACK dynamic resource overcommitment label `labelkoordinator.sh/qosClass`, this value is used to set the minimum memory resource request for the sidecar proxy container.
   * 
   * @example
   * 128Mi
   */
  sidecarProxyAckSloMemoryResourceRequest?: string;
  /**
   * @remarks
   * The CPU resource limit for the sidecar proxy container.
   * 
   * @example
   * 2000 m
   */
  sidecarProxyCPUResourceLimit?: string;
  /**
   * @remarks
   * The minimum CPU resource request for the sidecar proxy container.
   * 
   * @example
   * 60 m
   */
  sidecarProxyCPUResourceRequest?: string;
  /**
   * @remarks
   * The memory resource limit for the sidecar proxy container.
   * 
   * @example
   * 50 Mi
   */
  sidecarProxyMemoryResourceLimit?: string;
  /**
   * @remarks
   * The minimum memory resource request for the sidecar proxy container.
   * 
   * @example
   * 30 Mi
   */
  sidecarProxyMemoryResourceRequest?: string;
  /**
   * @remarks
   * The termination drain duration of the sidecar proxy.
   * 
   * @example
   * 6s
   */
  terminationDrainDuration?: string;
  /**
   * @remarks
   * The custom tracing configuration. You must serialize the tracing configuration into a JSON string. The tracing configuration includes the following fields:
   * 
   * - `sampling`: the sampling rate for tracing, of the Double type.
   * 
   * - `custom_tags`: the custom tracing tags, of the Map type. The key is the key of the custom tracing tag, of the String type. The value is the value of the custom tracing tag, of the JSON object type. You can specify one of the following fields:
   * 
   *     - `literal`: the tracing tag value is a fixed value, of the JSON object type. It must contain the `value` field to specify the fixed literal value, such as `{"value":"test"}`.
   *     - `header`: the tracing tag value is obtained from a specified request header, of the JSON object type. It must contain the `name` and `defaultValue` fields to specify the name of the request header and the default value when the header is not found, such as `{"name":"test","defaultValue":"test"}`.
   *     - `environment`: the tracing tag value is obtained from a specified environment variable, of the JSON object type. It must contain the `name` and `defaultValue` fields to specify the name of the environment variable and the default value when the variable is not found, such as `{"name":"test","defaultValue":"test"}`.
   * 
   * @example
   * {"sampling":99.8,"custom_tags":{"test":{"literal":{"value":"testnamespace"}}}}
   */
  tracing?: string;
  static names(): { [key: string]: string } {
    return {
      concurrency: 'Concurrency',
      enableCoreDump: 'EnableCoreDump',
      excludeIPRanges: 'ExcludeIPRanges',
      excludeInboundPorts: 'ExcludeInboundPorts',
      excludeOutboundPorts: 'ExcludeOutboundPorts',
      holdApplicationUntilProxyStarts: 'HoldApplicationUntilProxyStarts',
      includeIPRanges: 'IncludeIPRanges',
      includeInboundPorts: 'IncludeInboundPorts',
      includeOutboundPorts: 'IncludeOutboundPorts',
      interceptionMode: 'InterceptionMode',
      istioDNSProxyEnabled: 'IstioDNSProxyEnabled',
      lifecycle: 'Lifecycle',
      logLevel: 'LogLevel',
      namespace: 'Namespace',
      postStart: 'PostStart',
      preStop: 'PreStop',
      privileged: 'Privileged',
      proxyInitAckSloCPUResourceLimit: 'ProxyInitAckSloCPUResourceLimit',
      proxyInitAckSloCPUResourceRequest: 'ProxyInitAckSloCPUResourceRequest',
      proxyInitAckSloMemoryResourceLimit: 'ProxyInitAckSloMemoryResourceLimit',
      proxyInitAckSloMemoryResourceRequest: 'ProxyInitAckSloMemoryResourceRequest',
      proxyInitCPUResourceLimit: 'ProxyInitCPUResourceLimit',
      proxyInitCPUResourceRequest: 'ProxyInitCPUResourceRequest',
      proxyInitMemoryResourceLimit: 'ProxyInitMemoryResourceLimit',
      proxyInitMemoryResourceRequest: 'ProxyInitMemoryResourceRequest',
      proxyMetadata: 'ProxyMetadata',
      proxyStatsMatcher: 'ProxyStatsMatcher',
      readinessFailureThreshold: 'ReadinessFailureThreshold',
      readinessInitialDelaySeconds: 'ReadinessInitialDelaySeconds',
      readinessPeriodSeconds: 'ReadinessPeriodSeconds',
      runtimeValues: 'RuntimeValues',
      SMCEnabled: 'SMCEnabled',
      scaledSidecarResource: 'ScaledSidecarResource',
      serviceMeshId: 'ServiceMeshId',
      sidecarProxyAckSloCPUResourceLimit: 'SidecarProxyAckSloCPUResourceLimit',
      sidecarProxyAckSloCPUResourceRequest: 'SidecarProxyAckSloCPUResourceRequest',
      sidecarProxyAckSloMemoryResourceLimit: 'SidecarProxyAckSloMemoryResourceLimit',
      sidecarProxyAckSloMemoryResourceRequest: 'SidecarProxyAckSloMemoryResourceRequest',
      sidecarProxyCPUResourceLimit: 'SidecarProxyCPUResourceLimit',
      sidecarProxyCPUResourceRequest: 'SidecarProxyCPUResourceRequest',
      sidecarProxyMemoryResourceLimit: 'SidecarProxyMemoryResourceLimit',
      sidecarProxyMemoryResourceRequest: 'SidecarProxyMemoryResourceRequest',
      terminationDrainDuration: 'TerminationDrainDuration',
      tracing: 'Tracing',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrency: 'number',
      enableCoreDump: 'boolean',
      excludeIPRanges: 'string',
      excludeInboundPorts: 'string',
      excludeOutboundPorts: 'string',
      holdApplicationUntilProxyStarts: 'boolean',
      includeIPRanges: 'string',
      includeInboundPorts: 'string',
      includeOutboundPorts: 'string',
      interceptionMode: 'string',
      istioDNSProxyEnabled: 'boolean',
      lifecycle: 'string',
      logLevel: 'string',
      namespace: 'string',
      postStart: 'string',
      preStop: 'string',
      privileged: 'boolean',
      proxyInitAckSloCPUResourceLimit: 'string',
      proxyInitAckSloCPUResourceRequest: 'string',
      proxyInitAckSloMemoryResourceLimit: 'string',
      proxyInitAckSloMemoryResourceRequest: 'string',
      proxyInitCPUResourceLimit: 'string',
      proxyInitCPUResourceRequest: 'string',
      proxyInitMemoryResourceLimit: 'string',
      proxyInitMemoryResourceRequest: 'string',
      proxyMetadata: 'string',
      proxyStatsMatcher: 'string',
      readinessFailureThreshold: 'number',
      readinessInitialDelaySeconds: 'number',
      readinessPeriodSeconds: 'number',
      runtimeValues: 'string',
      SMCEnabled: 'boolean',
      scaledSidecarResource: UpdateNamespaceScopeSidecarConfigRequestScaledSidecarResource,
      serviceMeshId: 'string',
      sidecarProxyAckSloCPUResourceLimit: 'string',
      sidecarProxyAckSloCPUResourceRequest: 'string',
      sidecarProxyAckSloMemoryResourceLimit: 'string',
      sidecarProxyAckSloMemoryResourceRequest: 'string',
      sidecarProxyCPUResourceLimit: 'string',
      sidecarProxyCPUResourceRequest: 'string',
      sidecarProxyMemoryResourceLimit: 'string',
      sidecarProxyMemoryResourceRequest: 'string',
      terminationDrainDuration: 'string',
      tracing: 'string',
    };
  }

  validate() {
    if(this.scaledSidecarResource && typeof (this.scaledSidecarResource as any).validate === 'function') {
      (this.scaledSidecarResource as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

