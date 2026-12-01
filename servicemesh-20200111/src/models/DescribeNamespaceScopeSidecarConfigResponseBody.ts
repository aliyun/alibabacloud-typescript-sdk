// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesProxyStatsMatcher extends $dara.Model {
  /**
   * @remarks
   * The prefixes for the metrics to be included in Envoy monitoring.
   */
  inclusionPrefixes?: string[];
  /**
   * @remarks
   * The regular expressions for including metrics in Envoy monitoring.
   */
  inclusionRegexps?: string[];
  /**
   * @remarks
   * The suffixes for the metrics to be included in Envoy monitoring.
   */
  inclusionSuffixes?: string[];
  static names(): { [key: string]: string } {
    return {
      inclusionPrefixes: 'InclusionPrefixes',
      inclusionRegexps: 'InclusionRegexps',
      inclusionSuffixes: 'InclusionSuffixes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inclusionPrefixes: { 'type': 'array', 'itemType': 'string' },
      inclusionRegexps: { 'type': 'array', 'itemType': 'string' },
      inclusionSuffixes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.inclusionPrefixes)) {
      $dara.Model.validateArray(this.inclusionPrefixes);
    }
    if(Array.isArray(this.inclusionRegexps)) {
      $dara.Model.validateArray(this.inclusionRegexps);
    }
    if(Array.isArray(this.inclusionSuffixes)) {
      $dara.Model.validateArray(this.inclusionSuffixes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSMCConfiguration extends $dara.Model {
  /**
   * @remarks
   * Enables or disables SMC-R optimization. SMC-R improves cross-node communication performance and requires Alibaba Cloud Linux 3 and an elastic Remote Direct Memory Access (eRDMA) network device on the node.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesScaledSidecarResource extends $dara.Model {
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
   * The calculation strategy for sidecar resources.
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

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyAckSloResource extends $dara.Model {
  /**
   * @remarks
   * The resource limits for the sidecar proxy container, specified as ACK dynamic overcommitment resources. These settings apply when the pod has the ACK dynamic overcommitment label `labelkoordinator.sh/qosClass`. The object can contain keys for the following resource types:
   * 
   * - `kubernetes.io/batch-cpu`: The CPU resources of the ACK overcommitment type. Unit: millicores.
   * 
   * - `kubernetes.io/batch-memory`: The memory resources of the ACK overcommitment type.
   */
  limits?: { [key: string]: string };
  /**
   * @remarks
   * The resource requests for the sidecar proxy container, specified as ACK dynamic overcommitment resources. These settings apply when the pod has the ACK dynamic overcommitment label `labelkoordinator.sh/qosClass`. The object can contain keys for the following resource types:
   * 
   * - `kubernetes.io/batch-cpu`: The CPU resources of the ACK overcommitment type. Unit: millicores.
   * 
   * - `kubernetes.io/batch-memory`: The memory resources of the ACK overcommitment type.
   */
  requests?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      limits: 'Limits',
      requests: 'Requests',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limits: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      requests: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.limits) {
      $dara.Model.validateMap(this.limits);
    }
    if(this.requests) {
      $dara.Model.validateMap(this.requests);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitAckSloResource extends $dara.Model {
  /**
   * @remarks
   * The resource limits for the sidecar proxy init container, specified as ACK dynamic overcommitment resources. These settings apply when the pod has the ACK dynamic overcommitment label `labelkoordinator.sh/qosClass`. The object can contain keys for the following resource types:
   * 
   * - `kubernetes.io/batch-cpu`: The CPU resources of the ACK overcommitment type. Unit: millicores.
   * 
   * - `kubernetes.io/batch-memory`: The memory resources of the ACK overcommitment type.
   */
  limits?: { [key: string]: string };
  /**
   * @remarks
   * The resource requests for the sidecar proxy init container, specified as ACK dynamic overcommitment resources. These settings apply when the pod has the ACK dynamic overcommitment label `labelkoordinator.sh/qosClass`. The object can contain keys for the following resource types:
   * 
   * - `kubernetes.io/batch-cpu`: The CPU resources of the ACK overcommitment type. Unit: millicores.
   * 
   * - `kubernetes.io/batch-memory`: The memory resources of the ACK overcommitment type.
   */
  requests?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      limits: 'Limits',
      requests: 'Requests',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limits: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      requests: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.limits) {
      $dara.Model.validateMap(this.limits);
    }
    if(this.requests) {
      $dara.Model.validateMap(this.requests);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitResourceLimit extends $dara.Model {
  /**
   * @remarks
   * The CPU resource limit.
   * 
   * @example
   * 2000 m
   */
  resourceCPULimit?: string;
  /**
   * @remarks
   * The memory resource limit.
   * 
   * @example
   * 50 Mi
   */
  resourceMemoryLimit?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCPULimit: 'ResourceCPULimit',
      resourceMemoryLimit: 'ResourceMemoryLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCPULimit: 'string',
      resourceMemoryLimit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The CPU resource request.
   * 
   * @example
   * 60 m
   */
  resourceCPURequest?: string;
  /**
   * @remarks
   * The memory resource request.
   * 
   * @example
   * 30 Mi
   */
  resourceMemoryRequest?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCPURequest: 'ResourceCPURequest',
      resourceMemoryRequest: 'ResourceMemoryRequest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCPURequest: 'string',
      resourceMemoryRequest: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyResourceLimit extends $dara.Model {
  /**
   * @remarks
   * The CPU resource limit.
   * 
   * @example
   * 2000 m
   */
  resourceCPULimit?: string;
  /**
   * @remarks
   * The memory resource limit.
   * 
   * @example
   * 50 Mi
   */
  resourceMemoryLimit?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCPULimit: 'ResourceCPULimit',
      resourceMemoryLimit: 'ResourceMemoryLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCPULimit: 'string',
      resourceMemoryLimit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The CPU resource request.
   * 
   * @example
   * 60 m
   */
  resourceCPURequest?: string;
  /**
   * @remarks
   * The Memory Resource Request.
   * 
   * @example
   * 30 Mi
   */
  resourceMemoryRequest?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCPURequest: 'ResourceCPURequest',
      resourceMemoryRequest: 'ResourceMemoryRequest',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCPURequest: 'string',
      resourceMemoryRequest: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesTracing extends $dara.Model {
  /**
   * @remarks
   * The custom tags to add to reported traces. The key is the custom tag name. The value is a JSON object that defines how to obtain the tag\"s value. You can source the value in one of the following ways:
   * 
   * - `literal`: The tag has a static value. The JSON object must contain a `value` field to specify the literal value. For example: `{"value":"test"}`.
   * 
   * - `header`: The tag takes its value from a request header. The JSON object must contain `name` and `defaultValue` fields. The `name` field specifies the name of the request header, and the `defaultValue` field provides a fallback value. For example: `{"name":"test","defaultValue":"test"}`.
   * 
   * - `environment`: The tag takes its value from an environment variable. The JSON object must contain `name` and `defaultValue` fields. The `name` field specifies the name of the environment variable, and the `defaultValue` field provides a fallback value. For example: `{"name":"test","defaultValue":"test"}`.
   * 
   * @example
   * {"test":{"literal":{"value":"test"}}}
   */
  customTags?: { [key: string]: any };
  /**
   * @remarks
   * The maximum length of the tracing tag.
   * 
   * @example
   * 10
   */
  maxPathTagLength?: number;
  /**
   * @remarks
   * The sampling rate for tracing.
   * 
   * @example
   * 99.8
   */
  sampling?: number;
  static names(): { [key: string]: string } {
    return {
      customTags: 'CustomTags',
      maxPathTagLength: 'MaxPathTagLength',
      sampling: 'Sampling',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customTags: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      maxPathTagLength: 'number',
      sampling: 'number',
    };
  }

  validate() {
    if(this.customTags) {
      $dara.Model.validateMap(this.customTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatches extends $dara.Model {
  /**
   * @remarks
   * The number of worker threads for the istio-proxy.
   * 
   * @example
   * 2
   */
  concurrency?: number;
  /**
   * @remarks
   * Specifies whether to enable core dump for the sidecar proxy container. Valid values:
   * 
   * - `true`: Enables core dump.
   * 
   * - `false`: Disables core dump.
   * 
   * @example
   * false
   */
  enableCoreDump?: boolean;
  /**
   * @remarks
   * The inbound traffic ports to exclude from sidecar proxy interception.
   * 
   * @example
   * 82
   */
  excludeInboundPorts?: string;
  /**
   * @remarks
   * The outbound traffic IP ranges to exclude from sidecar proxy interception.
   * 
   * @example
   * 192.168.1.3/31
   */
  excludeOutboundIPRanges?: string;
  /**
   * @remarks
   * The outbound traffic ports to exclude from sidecar proxy interception.
   * 
   * @example
   * 81
   */
  excludeOutboundPorts?: string;
  /**
   * @remarks
   * Specifies whether the application container should wait for the istio-proxy container to be ready before starting. Valid values:
   * 
   * - `true`: Wait for the istio-proxy container to be ready.
   * 
   * - `false`: Do not wait for the istio-proxy container to be ready.
   * 
   * @example
   * true
   */
  holdApplicationUntilProxyStarts?: boolean;
  /**
   * @remarks
   * The inbound traffic ports to include in sidecar proxy interception.
   * 
   * @example
   * 83
   */
  includeInboundPorts?: string;
  /**
   * @remarks
   * The outbound traffic IP ranges to include in sidecar proxy interception.
   * 
   * @example
   * 192.168.1.4/31
   */
  includeOutboundIPRanges?: string;
  /**
   * @remarks
   * The outbound traffic ports to include in sidecar proxy interception.
   * 
   * @example
   * 84
   */
  includeOutboundPorts?: string;
  /**
   * @remarks
   * The traffic interception mode for the sidecar. Valid values:
   * 
   * - `REDIRECT`: The default mode. The sidecar proxy uses iptables redirection to intercept traffic.
   * 
   * - `TPROXY`: The transparent proxy mode. The sidecar proxy uses TPROXY to intercept traffic.
   * 
   * @example
   * TPROXY
   */
  interceptionMode?: string;
  /**
   * @remarks
   * Specifies whether to enable the DNS proxy feature. Valid values:
   * 
   * - `true`: Enables the DNS proxy feature.
   * 
   * - `false`: Disables the DNS proxy feature.
   * 
   * @example
   * true
   */
  istioDNSProxyEnabled?: boolean;
  /**
   * @remarks
   * The lifecycle of the sidecar proxy, defined as a JSON string.
   * 
   * @example
   * {"postStart":{"exec":{"command":["pilot-agent","wait"]}},"preStop":{"exec":{"command":["/bin/sh","-c","sleep 15"]}}}
   */
  lifecycleStr?: string;
  /**
   * @remarks
   * The log level. Valid values: `info`, `debug`, `trace`, and `error`.
   * 
   * @example
   * info
   */
  logLevel?: string;
  /**
   * @remarks
   * Specifies whether to run the sidecar proxy container in privileged mode. Valid values:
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
   * Additional environment variables for the sidecar proxy. The keys are the variable names and the values are their corresponding values.
   */
  proxyMetadata?: { [key: string]: string };
  /**
   * @remarks
   * The metrics for Envoy monitoring.
   */
  proxyStatsMatcher?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesProxyStatsMatcher;
  /**
   * @remarks
   * The number of consecutive failed readiness probes before the sidecar proxy container is marked as not ready.
   * 
   * @example
   * 5
   */
  readinessFailureThreshold?: number;
  /**
   * @remarks
   * The delay in seconds before the first readiness probe is run on the sidecar proxy container.
   * 
   * @example
   * 2
   */
  readinessInitialDelaySeconds?: number;
  /**
   * @remarks
   * The interval in seconds between readiness probes for the sidecar proxy container.
   * 
   * @example
   * 3
   */
  readinessPeriodSeconds?: number;
  /**
   * @remarks
   * The runtime parameters for the Envoy proxy.
   */
  runtimeValues?: { [key: string]: string };
  /**
   * @remarks
   * The configurations for SMC-R optimization.
   */
  SMCConfiguration?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSMCConfiguration;
  /**
   * @remarks
   * The settings for dynamically scaling sidecar resources based on a specified percentage.
   */
  scaledSidecarResource?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesScaledSidecarResource;
  /**
   * @remarks
   * The resource settings for the sidecar proxy container, specified as ACK dynamic overcommitment resources. These settings are used when the pod has the ACK dynamic overcommitment label `labelkoordinator.sh/qosClass`.
   */
  sidecarProxyAckSloResource?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyAckSloResource;
  /**
   * @remarks
   * The resource limit and resource request for the sidecar proxy init container, specified as ACK (Alibaba Cloud Container Service for Kubernetes) dynamic overcommitment resources. These settings apply if the pod has the ACK dynamic overcommitment label `labelkoordinator.sh/qosClass`.
   */
  sidecarProxyInitAckSloResource?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitAckSloResource;
  /**
   * @remarks
   * The resource limits for the sidecar proxy init container.
   */
  sidecarProxyInitResourceLimit?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitResourceLimit;
  /**
   * @remarks
   * The resource requests for the sidecar proxy init container.
   */
  sidecarProxyInitResourceRequest?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitResourceRequest;
  /**
   * @remarks
   * The resource limits for the sidecar proxy container.
   */
  sidecarProxyResourceLimit?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyResourceLimit;
  /**
   * @remarks
   * The resource requests for the sidecar proxy container.
   */
  sidecarProxyResourceRequest?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyResourceRequest;
  /**
   * @remarks
   * The termination drain duration for the sidecar proxy.
   * 
   * @example
   * 6s
   */
  terminationDrainDuration?: string;
  /**
   * @remarks
   * The custom tracing configurations.
   */
  tracing?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesTracing;
  static names(): { [key: string]: string } {
    return {
      concurrency: 'Concurrency',
      enableCoreDump: 'EnableCoreDump',
      excludeInboundPorts: 'ExcludeInboundPorts',
      excludeOutboundIPRanges: 'ExcludeOutboundIPRanges',
      excludeOutboundPorts: 'ExcludeOutboundPorts',
      holdApplicationUntilProxyStarts: 'HoldApplicationUntilProxyStarts',
      includeInboundPorts: 'IncludeInboundPorts',
      includeOutboundIPRanges: 'IncludeOutboundIPRanges',
      includeOutboundPorts: 'IncludeOutboundPorts',
      interceptionMode: 'InterceptionMode',
      istioDNSProxyEnabled: 'IstioDNSProxyEnabled',
      lifecycleStr: 'LifecycleStr',
      logLevel: 'LogLevel',
      privileged: 'Privileged',
      proxyMetadata: 'ProxyMetadata',
      proxyStatsMatcher: 'ProxyStatsMatcher',
      readinessFailureThreshold: 'ReadinessFailureThreshold',
      readinessInitialDelaySeconds: 'ReadinessInitialDelaySeconds',
      readinessPeriodSeconds: 'ReadinessPeriodSeconds',
      runtimeValues: 'RuntimeValues',
      SMCConfiguration: 'SMCConfiguration',
      scaledSidecarResource: 'ScaledSidecarResource',
      sidecarProxyAckSloResource: 'SidecarProxyAckSloResource',
      sidecarProxyInitAckSloResource: 'SidecarProxyInitAckSloResource',
      sidecarProxyInitResourceLimit: 'SidecarProxyInitResourceLimit',
      sidecarProxyInitResourceRequest: 'SidecarProxyInitResourceRequest',
      sidecarProxyResourceLimit: 'SidecarProxyResourceLimit',
      sidecarProxyResourceRequest: 'SidecarProxyResourceRequest',
      terminationDrainDuration: 'TerminationDrainDuration',
      tracing: 'Tracing',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrency: 'number',
      enableCoreDump: 'boolean',
      excludeInboundPorts: 'string',
      excludeOutboundIPRanges: 'string',
      excludeOutboundPorts: 'string',
      holdApplicationUntilProxyStarts: 'boolean',
      includeInboundPorts: 'string',
      includeOutboundIPRanges: 'string',
      includeOutboundPorts: 'string',
      interceptionMode: 'string',
      istioDNSProxyEnabled: 'boolean',
      lifecycleStr: 'string',
      logLevel: 'string',
      privileged: 'boolean',
      proxyMetadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      proxyStatsMatcher: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesProxyStatsMatcher,
      readinessFailureThreshold: 'number',
      readinessInitialDelaySeconds: 'number',
      readinessPeriodSeconds: 'number',
      runtimeValues: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      SMCConfiguration: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSMCConfiguration,
      scaledSidecarResource: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesScaledSidecarResource,
      sidecarProxyAckSloResource: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyAckSloResource,
      sidecarProxyInitAckSloResource: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitAckSloResource,
      sidecarProxyInitResourceLimit: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitResourceLimit,
      sidecarProxyInitResourceRequest: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyInitResourceRequest,
      sidecarProxyResourceLimit: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyResourceLimit,
      sidecarProxyResourceRequest: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesSidecarProxyResourceRequest,
      terminationDrainDuration: 'string',
      tracing: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatchesTracing,
    };
  }

  validate() {
    if(this.proxyMetadata) {
      $dara.Model.validateMap(this.proxyMetadata);
    }
    if(this.proxyStatsMatcher && typeof (this.proxyStatsMatcher as any).validate === 'function') {
      (this.proxyStatsMatcher as any).validate();
    }
    if(this.runtimeValues) {
      $dara.Model.validateMap(this.runtimeValues);
    }
    if(this.SMCConfiguration && typeof (this.SMCConfiguration as any).validate === 'function') {
      (this.SMCConfiguration as any).validate();
    }
    if(this.scaledSidecarResource && typeof (this.scaledSidecarResource as any).validate === 'function') {
      (this.scaledSidecarResource as any).validate();
    }
    if(this.sidecarProxyAckSloResource && typeof (this.sidecarProxyAckSloResource as any).validate === 'function') {
      (this.sidecarProxyAckSloResource as any).validate();
    }
    if(this.sidecarProxyInitAckSloResource && typeof (this.sidecarProxyInitAckSloResource as any).validate === 'function') {
      (this.sidecarProxyInitAckSloResource as any).validate();
    }
    if(this.sidecarProxyInitResourceLimit && typeof (this.sidecarProxyInitResourceLimit as any).validate === 'function') {
      (this.sidecarProxyInitResourceLimit as any).validate();
    }
    if(this.sidecarProxyInitResourceRequest && typeof (this.sidecarProxyInitResourceRequest as any).validate === 'function') {
      (this.sidecarProxyInitResourceRequest as any).validate();
    }
    if(this.sidecarProxyResourceLimit && typeof (this.sidecarProxyResourceLimit as any).validate === 'function') {
      (this.sidecarProxyResourceLimit as any).validate();
    }
    if(this.sidecarProxyResourceRequest && typeof (this.sidecarProxyResourceRequest as any).validate === 'function') {
      (this.sidecarProxyResourceRequest as any).validate();
    }
    if(this.tracing && typeof (this.tracing as any).validate === 'function') {
      (this.tracing as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNamespaceScopeSidecarConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Sidecar Proxy configurations for the namespace.
   */
  configPatches?: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatches;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 31d3a0f0-07ed-4f6e-9004-1804498c****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      configPatches: 'ConfigPatches',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configPatches: DescribeNamespaceScopeSidecarConfigResponseBodyConfigPatches,
      requestId: 'string',
    };
  }

  validate() {
    if(this.configPatches && typeof (this.configPatches as any).validate === 'function') {
      (this.configPatches as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

