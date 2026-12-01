// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServiceMeshDetailResponseBodyServiceMeshEndpoints extends $dara.Model {
  /**
   * @remarks
   * The internal endpoint of the API server.
   * 
   * @example
   * https://`192.168.**.**`:6443
   */
  intranetApiServerEndpoint?: string;
  /**
   * @remarks
   * The internal endpoint of the canary version of Istio Pilot.
   * 
   * @example
   * `192.168.**.**`:15011
   */
  intranetCanaryPilotEndpoint?: string;
  /**
   * @remarks
   * The internal endpoint of Istio Pilot.
   * 
   * @example
   * `192.168.**.**`:15011
   */
  intranetPilotEndpoint?: string;
  /**
   * @remarks
   * The public endpoint of the API server.
   * 
   * @example
   * https://`123.56.**.**`:6443
   */
  publicApiServerEndpoint?: string;
  /**
   * @remarks
   * The public endpoint of the canary version of Istio Pilot.
   * 
   * @example
   * `182.92.**.**`:15011
   */
  publicCanaryPilotEndpoint?: string;
  /**
   * @remarks
   * The public endpoint of Istio Pilot.
   * 
   * @example
   * `182.92.**.**`:15011
   */
  publicPilotEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      intranetApiServerEndpoint: 'IntranetApiServerEndpoint',
      intranetCanaryPilotEndpoint: 'IntranetCanaryPilotEndpoint',
      intranetPilotEndpoint: 'IntranetPilotEndpoint',
      publicApiServerEndpoint: 'PublicApiServerEndpoint',
      publicCanaryPilotEndpoint: 'PublicCanaryPilotEndpoint',
      publicPilotEndpoint: 'PublicPilotEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      intranetApiServerEndpoint: 'string',
      intranetCanaryPilotEndpoint: 'string',
      intranetPilotEndpoint: 'string',
      publicApiServerEndpoint: 'string',
      publicCanaryPilotEndpoint: 'string',
      publicPilotEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshServiceMeshInfo extends $dara.Model {
  /**
   * @remarks
   * The time when the service mesh was created.
   * 
   * @example
   * 2020-04-21T09:42:20+08:00
   */
  creationTime?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * error
   */
  errorMessage?: string;
  /**
   * @remarks
   * The name of the service mesh.
   * 
   * @example
   * mesh1
   */
  name?: string;
  /**
   * @remarks
   * The edition of the mesh. Valid values:
   * 
   * - `Default`: Standard Edition.
   * 
   * - `Pro`: ASM Commercial Edition (Professional Edition).
   * 
   * @example
   * Default
   */
  profile?: string;
  /**
   * @remarks
   * The ID of the region where the service mesh resides.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The status of the service mesh.
   * 
   * @example
   * running
   */
  state?: string;
  /**
   * @remarks
   * The time when the service mesh was last modified.
   * 
   * @example
   * 2020-06-03T14:48:54+08:00
   */
  updateTime?: string;
  /**
   * @remarks
   * The version number of the service mesh.
   * 
   * @example
   * v1.7.4.0-gfb34ba99-aliyun
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      creationTime: 'CreationTime',
      errorMessage: 'ErrorMessage',
      name: 'Name',
      profile: 'Profile',
      regionId: 'RegionId',
      serviceMeshId: 'ServiceMeshId',
      state: 'State',
      updateTime: 'UpdateTime',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creationTime: 'string',
      errorMessage: 'string',
      name: 'string',
      profile: 'string',
      regionId: 'string',
      serviceMeshId: 'string',
      state: 'string',
      updateTime: 'string',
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecLoadBalancer extends $dara.Model {
  /**
   * @remarks
   * The ID of the SLB instance that is used to expose the API server to the Internet.
   * 
   * @example
   * lb-2zekaak10uxds44vx****
   */
  apiServerLoadbalancerId?: string;
  /**
   * @remarks
   * Indicates whether the API server is exposed to the Internet. Valid values:
   * 
   * - `true`: The API server is exposed to the Internet.
   * 
   * - `false`: The API server is not exposed to the Internet.
   * 
   * @example
   * true
   */
  apiServerPublicEip?: boolean;
  /**
   * @remarks
   * The public IP address ID of the API server.
   * 
   * @example
   * eip-wz9gtwau6b2aklgjk****
   */
  apiServerPublicEipId?: string;
  /**
   * @remarks
   * The ID of the SLB instance for the canary version of Istio Pilot.
   * 
   * @example
   * lb-2zesa8qs8kbkj9jkl****
   */
  canaryPilotLoadBalancerId?: string;
  /**
   * @remarks
   * The public IP address ID of the canary version of Istio Pilot.
   * 
   * @example
   * eip-wz9gtwau6b2aklgjk****
   */
  canaryPilotPublicEipId?: string;
  /**
   * @remarks
   * Indicates whether Istio Pilot is exposed to the Internet. Valid values:
   * 
   * - `true`: Istio Pilot is exposed to the Internet.
   * 
   * - `false`: Istio Pilot is not exposed to the Internet.
   * 
   * @example
   * true
   */
  pilotPublicEip?: boolean;
  /**
   * @remarks
   * The public IP address ID of Istio Pilot.
   * 
   * @example
   * eip-wz9gtwau6b2aklgjk****
   */
  pilotPublicEipId?: string;
  /**
   * @remarks
   * The ID of the Server Load Balancer (SLB) instance that is used to expose Istio Pilot to the Internet.
   * 
   * @example
   * lb-2zesa8qs8kbkj9jkl****
   */
  pilotPublicLoadbalancerId?: string;
  static names(): { [key: string]: string } {
    return {
      apiServerLoadbalancerId: 'ApiServerLoadbalancerId',
      apiServerPublicEip: 'ApiServerPublicEip',
      apiServerPublicEipId: 'ApiServerPublicEipId',
      canaryPilotLoadBalancerId: 'CanaryPilotLoadBalancerId',
      canaryPilotPublicEipId: 'CanaryPilotPublicEipId',
      pilotPublicEip: 'PilotPublicEip',
      pilotPublicEipId: 'PilotPublicEipId',
      pilotPublicLoadbalancerId: 'PilotPublicLoadbalancerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiServerLoadbalancerId: 'string',
      apiServerPublicEip: 'boolean',
      apiServerPublicEipId: 'string',
      canaryPilotLoadBalancerId: 'string',
      canaryPilotPublicEipId: 'string',
      pilotPublicEip: 'boolean',
      pilotPublicEipId: 'string',
      pilotPublicLoadbalancerId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigAccessLog extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable access log. Valid values:
   * 
   * - `true`: Enable access log.
   * 
   * - `false`: Disable access log.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the access log project.
   * 
   * @example
   * k8s-log-b7b05d08670e41ca8c8fc0b7718f*****
   */
  project?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      project: 'Project',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      project: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigAudit extends $dara.Model {
  /**
   * @remarks
   * The status of the Service Mesh audit project. Valid values:
   * 
   * - `audit_project_exist`: The audit project exists.
   * 
   * - `audit_project_not_exist`: The audit project does not exist.
   * 
   * @example
   * audit_project_not_exist
   */
  auditProjectStatus?: string;
  /**
   * @remarks
   * Indicates whether mesh audit is enabled. Valid values:
   * 
   * - `true`: Mesh audit is enabled.
   * 
   * - `false`: Mesh audit is disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The log project for the mesh audit.
   * 
   * @example
   * audit-project
   */
  project?: string;
  static names(): { [key: string]: string } {
    return {
      auditProjectStatus: 'AuditProjectStatus',
      enabled: 'Enabled',
      project: 'Project',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditProjectStatus: 'string',
      enabled: 'boolean',
      project: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigControlPlaneLogInfo extends $dara.Model {
  /**
   * @remarks
   * Indicates whether log collection for the control plane is enabled. Valid values:
   * 
   * - `true`: Enabled.
   * 
   * - `false`: Disabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The retention period for control plane logs, in days.
   * 
   * @example
   * 30
   */
  logTTL?: number;
  /**
   * @remarks
   * The name of the SLS Project for control plane log collection.
   * 
   * @example
   * mesh-log-cbeb85a09161b4a26ab73e0ac****
   */
  project?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      logTTL: 'LogTTL',
      project: 'Project',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      logTTL: 'number',
      project: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigEdition extends $dara.Model {
  /**
   * @remarks
   * The image version of Istiod.
   * 
   * @example
   * v1.9.7.1-3-gb3f1ab3c9c-pro-aliyun
   */
  istiodImageTag?: string;
  /**
   * @remarks
   * The version name.
   * 
   * @example
   * Pro
   */
  name?: string;
  /**
   * @remarks
   * The image version of Istio Proxy.
   * 
   * @example
   * v1.9.7.1-3-gb3f1ab3c9c-pro-aliyun
   */
  proxyImageTag?: string;
  static names(): { [key: string]: string } {
    return {
      istiodImageTag: 'IstiodImageTag',
      name: 'Name',
      proxyImageTag: 'ProxyImageTag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      istiodImageTag: 'string',
      name: 'string',
      proxyImageTag: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAccessLogExtraConf extends $dara.Model {
  /**
   * @remarks
   * Indicates whether gateway log collection is enabled.
   * 
   * @example
   * true
   */
  gatewayEnabled?: boolean;
  /**
   * @remarks
   * The retention period, in days, for the access logs of the ingress gateway that are collected to SLS. For example, a value of 30 specifies a 30-day retention period.
   * 
   * @example
   * 30
   */
  gatewayLifecycle?: number;
  /**
   * @remarks
   * Indicates whether Sidecar log collection is enabled.
   * 
   * @example
   * true
   */
  sidecarEnabled?: boolean;
  /**
   * @remarks
   * The number of days to retain Sidecar access logs in SLS. For example, a value of 30 means the logs are kept for 30 days.
   * 
   * @example
   * 30
   */
  sidecarLifecycle?: number;
  static names(): { [key: string]: string } {
    return {
      gatewayEnabled: 'GatewayEnabled',
      gatewayLifecycle: 'GatewayLifecycle',
      sidecarEnabled: 'SidecarEnabled',
      sidecarLifecycle: 'SidecarLifecycle',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayEnabled: 'boolean',
      gatewayLifecycle: 'number',
      sidecarEnabled: 'boolean',
      sidecarLifecycle: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressHpaCpu extends $dara.Model {
  /**
   * @remarks
   * The target CPU utilization for the egress gateway when you use Horizontal Pod Autoscaler (HPA) with adaptive configuration push optimization. The value must be an integer from 1 to 100. If utilization exceeds this value, the number of replicas increases. If utilization is below this value, the number of replicas decreases.
   * 
   * @example
   * 80
   */
  targetAverageUtilization?: number;
  static names(): { [key: string]: string } {
    return {
      targetAverageUtilization: 'TargetAverageUtilization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetAverageUtilization: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressHpaMemory extends $dara.Model {
  /**
   * @remarks
   * The target memory utilization for the egress gateway\"s Horizontal Pod Autoscaler (HPA) when adaptive configuration push is enabled. The value must be an integer from 1 to 100. If memory usage exceeds this value, the number of replicas increases. If memory usage is below this value, the number of replicas decreases.
   * 
   * @example
   * 80
   */
  targetAverageUtilization?: number;
  static names(): { [key: string]: string } {
    return {
      targetAverageUtilization: 'TargetAverageUtilization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetAverageUtilization: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressResources extends $dara.Model {
  /**
   * @remarks
   * The resource limits for the egress gateway that are optimized by adaptive configuration push.
   * 
   * @example
   * {"cpu":"200m", "memory": "512Mi"}
   */
  limits?: { [key: string]: any };
  /**
   * @remarks
   * The resource requests for the egress gateway. The adaptive configuration push feature optimizes these requests.
   * 
   * @example
   * {"cpu":"100m", "memory": "256Mi"}
   */
  requests?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      limits: 'Limits',
      requests: 'Requests',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limits: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      requests: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfiguration extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable auto scaling (HPA) for the egress gateway to optimize adaptive configuration push.
   * 
   * @example
   * true
   */
  egressAutoscaleEnabled?: boolean;
  /**
   * @remarks
   * Adaptive configuration push optimizes the CPU metric configuration for the egress gateway HPA.
   */
  egressHpaCpu?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressHpaCpu;
  /**
   * @remarks
   * The memory metric configuration for the egress gateway HPA, which is used for adaptive configuration push optimization.
   */
  egressHpaMemory?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressHpaMemory;
  /**
   * @remarks
   * The maximum number of replicas for the egress gateway when Horizontal Pod Autoscaler (HPA) is enabled to optimize adaptive configuration pushes.
   * 
   * @example
   * 2
   */
  egressMaxReplica?: number;
  /**
   * @remarks
   * The minimum number of replicas for the egress gateway when Horizontal Pod Autoscaler (HPA) is enabled for adaptive configuration push optimization.
   * 
   * @example
   * 1
   */
  egressMinReplica?: number;
  /**
   * @remarks
   * The number of egress gateway replicas for adaptive configuration push optimization.
   * 
   * @example
   * 2
   */
  egressReplicaCount?: number;
  /**
   * @remarks
   * Adaptive configuration push optimizes the resource configuration of the egress gateway.
   */
  egressResources?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressResources;
  /**
   * @remarks
   * Indicates whether the adaptive configuration push optimization feature is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      egressAutoscaleEnabled: 'EgressAutoscaleEnabled',
      egressHpaCpu: 'EgressHpaCpu',
      egressHpaMemory: 'EgressHpaMemory',
      egressMaxReplica: 'EgressMaxReplica',
      egressMinReplica: 'EgressMinReplica',
      egressReplicaCount: 'EgressReplicaCount',
      egressResources: 'EgressResources',
      enabled: 'Enabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      egressAutoscaleEnabled: 'boolean',
      egressHpaCpu: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressHpaCpu,
      egressHpaMemory: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressHpaMemory,
      egressMaxReplica: 'number',
      egressMinReplica: 'number',
      egressReplicaCount: 'number',
      egressResources: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfigurationEgressResources,
      enabled: 'boolean',
    };
  }

  validate() {
    if(this.egressHpaCpu && typeof (this.egressHpaCpu as any).validate === 'function') {
      (this.egressHpaCpu as any).validate();
    }
    if(this.egressHpaMemory && typeof (this.egressHpaMemory as any).validate === 'function') {
      (this.egressHpaMemory as any).validate();
    }
    if(this.egressResources && typeof (this.egressResources as any).validate === 'function') {
      (this.egressResources as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAutoDiagnosis extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to automatically diagnose the service mesh after an Istio resource is modified. If enabled, modifying any Istio resource triggers an automatic diagnosis of the service mesh after five minutes.
   * 
   * @example
   * true
   */
  autoDiagnosisEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      autoDiagnosisEnabled: 'AutoDiagnosisEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoDiagnosisEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationCRAggregationConfiguration extends $dara.Model {
  /**
   * @remarks
   * Whether KubeAPI access for the data plane is enabled.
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationIstioCRHistory extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the version history feature for Istio resources in ASM. Valid values:
   * 
   * - `true`: The feature is enabled.
   * 
   * - `false`: The feature is not enabled.
   * 
   * @example
   * false
   */
  enableHistory?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableHistory: 'EnableHistory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableHistory: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationIstiodExtraConfiguration extends $dara.Model {
  /**
   * @remarks
   * The labels for isolated workloads.
   * 
   * @example
   * name=xx,region=xx
   */
  labelsForOffloadedWorkloads?: string;
  /**
   * @remarks
   * Specifies whether to enable QUIC protocol listeners.
   * 
   * @example
   * false
   */
  pilotEnableQuicListeners?: boolean;
  static names(): { [key: string]: string } {
    return {
      labelsForOffloadedWorkloads: 'LabelsForOffloadedWorkloads',
      pilotEnableQuicListeners: 'PilotEnableQuicListeners',
    };
  }

  static types(): { [key: string]: any } {
    return {
      labelsForOffloadedWorkloads: 'string',
      pilotEnableQuicListeners: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartExec extends $dara.Model {
  /**
   * @remarks
   * An array of strings that specifies the command to execute.
   */
  command?: string[];
  static names(): { [key: string]: string } {
    return {
      command: 'command',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.command)) {
      $dara.Model.validateArray(this.command);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartHttpGetHttpHeaders extends $dara.Model {
  /**
   * @remarks
   * The key in the header.
   * 
   * @example
   * key
   */
  name?: string;
  /**
   * @remarks
   * The value of the header key.
   * 
   * @example
   * value
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartHttpGet extends $dara.Model {
  /**
   * @remarks
   * The endpoint to call.
   * 
   * @example
   * 127.xx.xx.1
   */
  host?: string;
  /**
   * @remarks
   * The headers to send with the network request.
   */
  httpHeaders?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartHttpGetHttpHeaders[];
  /**
   * @remarks
   * The port.
   * 
   * @example
   * 80
   */
  port?: string;
  /**
   * @remarks
   * The request scheme. Valid values are `http` and `https`.
   * 
   * @example
   * http
   */
  scheme?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'host',
      httpHeaders: 'httpHeaders',
      port: 'port',
      scheme: 'scheme',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      httpHeaders: { 'type': 'array', 'itemType': DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartHttpGetHttpHeaders },
      port: 'string',
      scheme: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.httpHeaders)) {
      $dara.Model.validateArray(this.httpHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartTcpSocket extends $dara.Model {
  /**
   * @remarks
   * The remote TCP socket address.
   * 
   * @example
   * 127.xx.xx.1
   */
  host?: string;
  /**
   * @remarks
   * The TCP socket port.
   * 
   * @example
   * 888
   */
  port?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'host',
      port: 'port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      port: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStart extends $dara.Model {
  /**
   * @remarks
   * The command to execute.
   */
  exec?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartExec;
  /**
   * @remarks
   * Executes an HTTP GET request.
   */
  httpGet?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartHttpGet;
  /**
   * @remarks
   * Sends a request using a TCP socket.
   */
  tcpSocket?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartTcpSocket;
  static names(): { [key: string]: string } {
    return {
      exec: 'exec',
      httpGet: 'httpGet',
      tcpSocket: 'tcpSocket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exec: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartExec,
      httpGet: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartHttpGet,
      tcpSocket: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStartTcpSocket,
    };
  }

  validate() {
    if(this.exec && typeof (this.exec as any).validate === 'function') {
      (this.exec as any).validate();
    }
    if(this.httpGet && typeof (this.httpGet as any).validate === 'function') {
      (this.httpGet as any).validate();
    }
    if(this.tcpSocket && typeof (this.tcpSocket as any).validate === 'function') {
      (this.tcpSocket as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopExec extends $dara.Model {
  /**
   * @remarks
   * The command to execute. The command is an array of strings.
   */
  command?: string[];
  static names(): { [key: string]: string } {
    return {
      command: 'command',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.command)) {
      $dara.Model.validateArray(this.command);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopHttpGetHttpHeaders extends $dara.Model {
  /**
   * @remarks
   * The key in the header.
   * 
   * @example
   * key
   */
  name?: string;
  /**
   * @remarks
   * The value of the header.
   * 
   * @example
   * value
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopHttpGet extends $dara.Model {
  /**
   * @remarks
   * The endpoint to call.
   * 
   * @example
   * 127.xx.xx.1
   */
  host?: string;
  /**
   * @remarks
   * The headers to send with the network request.
   */
  httpHeaders?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopHttpGetHttpHeaders[];
  /**
   * @remarks
   * The port.
   * 
   * @example
   * 80
   */
  port?: string;
  /**
   * @remarks
   * The scheme for the call. Valid values are `http` and `https`.
   * 
   * @example
   * http
   */
  scheme?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'host',
      httpHeaders: 'httpHeaders',
      port: 'port',
      scheme: 'scheme',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      httpHeaders: { 'type': 'array', 'itemType': DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopHttpGetHttpHeaders },
      port: 'string',
      scheme: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.httpHeaders)) {
      $dara.Model.validateArray(this.httpHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopTcpSocket extends $dara.Model {
  /**
   * @remarks
   * The address.
   * 
   * @example
   * 127.xx.xx.1
   */
  host?: string;
  /**
   * @remarks
   * The port.
   * 
   * @example
   * 888
   */
  port?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'host',
      port: 'port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      port: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStop extends $dara.Model {
  /**
   * @remarks
   * The command to execute.
   */
  exec?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopExec;
  /**
   * @remarks
   * Executes an HTTP GET request.
   */
  httpGet?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopHttpGet;
  /**
   * @remarks
   * Sends a request using a TCP socket.
   */
  tcpSocket?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopTcpSocket;
  static names(): { [key: string]: string } {
    return {
      exec: 'exec',
      httpGet: 'httpGet',
      tcpSocket: 'tcpSocket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exec: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopExec,
      httpGet: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopHttpGet,
      tcpSocket: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStopTcpSocket,
    };
  }

  validate() {
    if(this.exec && typeof (this.exec as any).validate === 'function') {
      (this.exec as any).validate();
    }
    if(this.httpGet && typeof (this.httpGet as any).validate === 'function') {
      (this.httpGet as any).validate();
    }
    if(this.tcpSocket && typeof (this.tcpSocket as any).validate === 'function') {
      (this.tcpSocket as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecycle extends $dara.Model {
  /**
   * @remarks
   * The script to execute after the Istio Proxy starts.
   */
  postStart?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStart;
  /**
   * @remarks
   * The script to execute before the Istio Proxy stops.
   */
  preStop?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStop;
  static names(): { [key: string]: string } {
    return {
      postStart: 'postStart',
      preStop: 'preStop',
    };
  }

  static types(): { [key: string]: any } {
    return {
      postStart: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePostStart,
      preStop: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecyclePreStop,
    };
  }

  validate() {
    if(this.postStart && typeof (this.postStart as any).validate === 'function') {
      (this.postStart as any).validate();
    }
    if(this.preStop && typeof (this.preStop as any).validate === 'function') {
      (this.preStop as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationMultiBuffer extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable MultiBuffer-based TLS performance optimization. Valid values:
   * 
   * - `true`: Enables MultiBuffer-based TLS performance optimization.
   * 
   * - `false`: Does not enable MultiBuffer-based TLS performance optimization.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The pull latency.
   * 
   * @example
   * 0.02s
   */
  pollDelay?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      pollDelay: 'PollDelay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      pollDelay: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationNFDConfiguration extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the automatic discovery of node features is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * Indicates whether the feature-related labels on the nodes are purged when automatic node feature discovery is disabled.
   * 
   * @example
   * true
   */
  NFDLabelPruned?: boolean;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      NFDLabelPruned: 'NFDLabelPruned',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      NFDLabelPruned: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationOPAScopeInjection extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable scope control for OPA injection.
   * 
   * - `true`: Enables scope control for OPA injection.
   * 
   * - `false`: Disables scope control for OPA injection.
   * 
   * @example
   * false
   */
  OPAScopeInjected?: boolean;
  static names(): { [key: string]: string } {
    return {
      OPAScopeInjected: 'OPAScopeInjected',
    };
  }

  static types(): { [key: string]: any } {
    return {
      OPAScopeInjected: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationPlayground extends $dara.Model {
  /**
   * @remarks
   * The ASM Lab scenario.
   * 
   * @example
   * ewmaLb
   */
  scene?: string;
  static names(): { [key: string]: string } {
    return {
      scene: 'Scene',
    };
  }

  static types(): { [key: string]: any } {
    return {
      scene: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationSidecarProxyInitResourceLimit extends $dara.Model {
  /**
   * @remarks
   * The CPU resource limit for the istio-init container.
   * 
   * @example
   * 2000m
   */
  resourceCPULimit?: string;
  /**
   * @remarks
   * The memory resource limit for the istio-init container.
   * 
   * @example
   * 1024Mi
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationSidecarProxyInitResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The CPU resource request for the istio-init init container.
   * 
   * @example
   * 10m
   */
  resourceCPURequest?: string;
  /**
   * @remarks
   * The memory resource required for the istio-init init container.
   * 
   * @example
   * 10Mi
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfiguration extends $dara.Model {
  /**
   * @remarks
   * The advanced configurations for the access log feature.
   */
  accessLogExtraConf?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAccessLogExtraConf;
  /**
   * @remarks
   * The configuration for the adaptive configuration push optimization feature.
   */
  adaptiveXdsConfiguration?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfiguration;
  /**
   * @remarks
   * The configuration of the automatic diagnosis feature for the mesh.
   */
  autoDiagnosis?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAutoDiagnosis;
  /**
   * @remarks
   * The ability of the data plane to access the KubeAPI.
   */
  CRAggregationConfiguration?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationCRAggregationConfiguration;
  /**
   * @remarks
   * Indicates whether to enable access to Istio resources from the Kubernetes API of a data plane cluster. Valid values:
   * 
   * - `true`: Enables this access.
   * 
   * - `false`: Disables this access.
   * 
   * @example
   * false
   */
  CRAggregationEnabled?: boolean;
  /**
   * @remarks
   * A list of label selectors for data plane namespaces used for selective service discovery.
   * 
   * @example
   * [{"matchExpressions":[{"key":"asm-discovery","operator":"Exists"}]}]
   */
  discoverySelectors?: { [key: string]: any }[];
  /**
   * @remarks
   * The settings for the Istio resource version history feature.
   */
  istioCRHistory?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationIstioCRHistory;
  /**
   * @remarks
   * Additional Istiod configuration.
   */
  istiodExtraConfiguration?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationIstiodExtraConfiguration;
  /**
   * @remarks
   * The lifecycle of the Istio proxy.
   */
  lifecycle?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecycle;
  /**
   * @remarks
   * MultiBuffer-based TLS performance optimization.
   */
  multiBuffer?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationMultiBuffer;
  /**
   * @remarks
   * The configuration for automatic node feature discovery.
   */
  NFDConfiguration?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationNFDConfiguration;
  /**
   * @remarks
   * Controls the scope of OPA injection.
   */
  OPAScopeInjection?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationOPAScopeInjection;
  /**
   * @remarks
   * The ASM Lab configuration.
   */
  playground?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationPlayground;
  /**
   * @remarks
   * The resource limit for the istio-init init container.
   */
  sidecarProxyInitResourceLimit?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationSidecarProxyInitResourceLimit;
  /**
   * @remarks
   * The resources required by the istio-init init container.
   */
  sidecarProxyInitResourceRequest?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationSidecarProxyInitResourceRequest;
  /**
   * @remarks
   * The wait time before the Istio proxy is terminated.
   * 
   * @example
   * 5s
   */
  terminationDrainDuration?: string;
  static names(): { [key: string]: string } {
    return {
      accessLogExtraConf: 'AccessLogExtraConf',
      adaptiveXdsConfiguration: 'AdaptiveXdsConfiguration',
      autoDiagnosis: 'AutoDiagnosis',
      CRAggregationConfiguration: 'CRAggregationConfiguration',
      CRAggregationEnabled: 'CRAggregationEnabled',
      discoverySelectors: 'DiscoverySelectors',
      istioCRHistory: 'IstioCRHistory',
      istiodExtraConfiguration: 'IstiodExtraConfiguration',
      lifecycle: 'Lifecycle',
      multiBuffer: 'MultiBuffer',
      NFDConfiguration: 'NFDConfiguration',
      OPAScopeInjection: 'OPAScopeInjection',
      playground: 'Playground',
      sidecarProxyInitResourceLimit: 'SidecarProxyInitResourceLimit',
      sidecarProxyInitResourceRequest: 'SidecarProxyInitResourceRequest',
      terminationDrainDuration: 'TerminationDrainDuration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLogExtraConf: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAccessLogExtraConf,
      adaptiveXdsConfiguration: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAdaptiveXdsConfiguration,
      autoDiagnosis: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationAutoDiagnosis,
      CRAggregationConfiguration: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationCRAggregationConfiguration,
      CRAggregationEnabled: 'boolean',
      discoverySelectors: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      istioCRHistory: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationIstioCRHistory,
      istiodExtraConfiguration: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationIstiodExtraConfiguration,
      lifecycle: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationLifecycle,
      multiBuffer: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationMultiBuffer,
      NFDConfiguration: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationNFDConfiguration,
      OPAScopeInjection: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationOPAScopeInjection,
      playground: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationPlayground,
      sidecarProxyInitResourceLimit: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationSidecarProxyInitResourceLimit,
      sidecarProxyInitResourceRequest: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfigurationSidecarProxyInitResourceRequest,
      terminationDrainDuration: 'string',
    };
  }

  validate() {
    if(this.accessLogExtraConf && typeof (this.accessLogExtraConf as any).validate === 'function') {
      (this.accessLogExtraConf as any).validate();
    }
    if(this.adaptiveXdsConfiguration && typeof (this.adaptiveXdsConfiguration as any).validate === 'function') {
      (this.adaptiveXdsConfiguration as any).validate();
    }
    if(this.autoDiagnosis && typeof (this.autoDiagnosis as any).validate === 'function') {
      (this.autoDiagnosis as any).validate();
    }
    if(this.CRAggregationConfiguration && typeof (this.CRAggregationConfiguration as any).validate === 'function') {
      (this.CRAggregationConfiguration as any).validate();
    }
    if(Array.isArray(this.discoverySelectors)) {
      $dara.Model.validateArray(this.discoverySelectors);
    }
    if(this.istioCRHistory && typeof (this.istioCRHistory as any).validate === 'function') {
      (this.istioCRHistory as any).validate();
    }
    if(this.istiodExtraConfiguration && typeof (this.istiodExtraConfiguration as any).validate === 'function') {
      (this.istiodExtraConfiguration as any).validate();
    }
    if(this.lifecycle && typeof (this.lifecycle as any).validate === 'function') {
      (this.lifecycle as any).validate();
    }
    if(this.multiBuffer && typeof (this.multiBuffer as any).validate === 'function') {
      (this.multiBuffer as any).validate();
    }
    if(this.NFDConfiguration && typeof (this.NFDConfiguration as any).validate === 'function') {
      (this.NFDConfiguration as any).validate();
    }
    if(this.OPAScopeInjection && typeof (this.OPAScopeInjection as any).validate === 'function') {
      (this.OPAScopeInjection as any).validate();
    }
    if(this.playground && typeof (this.playground as any).validate === 'function') {
      (this.playground as any).validate();
    }
    if(this.sidecarProxyInitResourceLimit && typeof (this.sidecarProxyInitResourceLimit as any).validate === 'function') {
      (this.sidecarProxyInitResourceLimit as any).validate();
    }
    if(this.sidecarProxyInitResourceRequest && typeof (this.sidecarProxyInitResourceRequest as any).validate === 'function') {
      (this.sidecarProxyInitResourceRequest as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigK8sNewAPIsSupport extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable Gateway API. Valid values:
   * 
   * - `true`: Gateway API is enabled.
   * 
   * - `false`: Gateway API is disabled.
   * 
   * @example
   * false
   */
  gatewayAPIEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      gatewayAPIEnabled: 'GatewayAPIEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayAPIEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigKiali extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable the mesh topology. You must first enable the collection of Prometheus monitoring metrics. If this parameter is set to `false`, the value of this parameter is automatically set to `false`. Valid values:
   * 
   * - `true`: Enable the mesh topology.
   * 
   * - `false`: Disable the mesh topology.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The endpoint of the mesh topology service.
   * 
   * @example
   * http://`1.2.**.**`:20001
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigLocalityLB extends $dara.Model {
  /**
   * @remarks
   * The configuration for distributing traffic across regions.
   * 
   * > You can configure either `Distribute` or `Failover`, but not both.
   * 
   * @example
   * [{"from":"cn-shanghai","to":{"cn-hangzhou/*":50,"cn-shanghai/*":25,"cn-zhangjiakou/*":25}},{"from":"cn-hangzhou","to":{"cn-hangzhou/*":50,"cn-shanghai/*":25,"cn-zhangjiakou/*":25}}]
   */
  distribute?: { [key: string]: any };
  /**
   * @remarks
   * Specifies whether to enable cross-region load balancing.
   * 
   * - `true`: Enables cross-region load balancing.
   * 
   * - `false`: Disables cross-region load balancing.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The cross-region failover configuration.
   * 
   * > This parameter is mutually exclusive with `Distribute`. For example, if you configure `Failover`, you cannot configure `Distribute`.
   * 
   * @example
   * {"failover":[{"from":"cn-hangzhou","to":"cn-shanghai"}]}
   */
  failover?: { [key: string]: any };
  /**
   * @remarks
   * The list of failover priorities for locality load balancing.
   * 
   * @example
   * ["topology.istio.io/network","topology.kubernetes.io/region","topology.kubernetes.io/zone","topology.istio.io/subzone"]
   */
  failoverPriority?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      distribute: 'Distribute',
      enabled: 'Enabled',
      failover: 'Failover',
      failoverPriority: 'FailoverPriority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      distribute: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      enabled: 'boolean',
      failover: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      failoverPriority: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.distribute) {
      $dara.Model.validateMap(this.distribute);
    }
    if(this.failover) {
      $dara.Model.validateMap(this.failover);
    }
    if(this.failoverPriority) {
      $dara.Model.validateMap(this.failoverPriority);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigMSE extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable MSE. Valid values:
   * 
   * - `true`: Enable MSE.
   * 
   * - `false`: Disable MSE.
   * 
   * @example
   * false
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigOPA extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the OPA plug-in is integrated. Valid values:
   * 
   * - `true`: The OPA plug-in is integrated.
   * 
   * - `false`: The OPA plug-in is not integrated.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The CPU resource limit for the OPA proxy container.
   * 
   * @example
   * 1
   */
  limitCPU?: string;
  /**
   * @remarks
   * The memory resource limit for the OPA proxy container.
   * 
   * @example
   * 512Mi
   */
  limitMemory?: string;
  /**
   * @remarks
   * The log level of the OPA proxy container.
   * 
   * @example
   * info
   */
  logLevel?: string;
  /**
   * @remarks
   * The CPU resource requested by the OPA proxy container.
   * 
   * @example
   * 2
   */
  requestCPU?: string;
  /**
   * @remarks
   * The memory resource requested by the OPA proxy container.
   * 
   * @example
   * 1024Mi
   */
  requestMemory?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      limitCPU: 'LimitCPU',
      limitMemory: 'LimitMemory',
      logLevel: 'LogLevel',
      requestCPU: 'RequestCPU',
      requestMemory: 'RequestMemory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      limitCPU: 'string',
      limitMemory: 'string',
      logLevel: 'string',
      requestCPU: 'string',
      requestMemory: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilotConfigSource extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to access external services. Valid values:
   * 
   * - `true`: Access external services.
   * 
   * - `false`: Do not access external services.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The ID of the Nacos instance that provides external service information.
   * 
   * @example
   * mse-cn-tl326******
   */
  nacosID?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      nacosID: 'NacosID',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      nacosID: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilotFeature extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable the Secret Discovery Service (SDS). Valid values:
   * 
   * - `true`: Enable SDS.
   * 
   * - `false`: Disable SDS.
   * 
   * @example
   * false
   */
  enableSDSServer?: boolean;
  /**
   * @remarks
   * Indicates whether to filter gateway configurations. Valid values:
   * 
   * - `true`: Filter gateway configurations.
   * 
   * - `false`: Do not filter gateway configurations.
   * 
   * @example
   * false
   */
  filterGatewayClusterConfig?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableSDSServer: 'EnableSDSServer',
      filterGatewayClusterConfig: 'FilterGatewayClusterConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableSDSServer: 'boolean',
      filterGatewayClusterConfig: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilot extends $dara.Model {
  /**
   * @remarks
   * The configurations for accessing external services.
   */
  configSource?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilotConfigSource;
  /**
   * @remarks
   * The Pilot feature configurations.
   */
  feature?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilotFeature;
  /**
   * @remarks
   * Indicates whether HTTP 1.0 is supported. Valid values:
   * 
   * - `true`: HTTP 1.0 is supported.
   * 
   * - `false`: HTTP 1.0 is not supported.
   * 
   * @example
   * false
   */
  http10Enabled?: boolean;
  /**
   * @remarks
   * The sampling percentage of Tracing Analysis.
   * 
   * @example
   * 100
   */
  traceSampling?: number;
  static names(): { [key: string]: string } {
    return {
      configSource: 'ConfigSource',
      feature: 'Feature',
      http10Enabled: 'Http10Enabled',
      traceSampling: 'TraceSampling',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configSource: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilotConfigSource,
      feature: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilotFeature,
      http10Enabled: 'boolean',
      traceSampling: 'number',
    };
  }

  validate() {
    if(this.configSource && typeof (this.configSource as any).validate === 'function') {
      (this.configSource as any).validate();
    }
    if(this.feature && typeof (this.feature as any).validate === 'function') {
      (this.feature as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPrometheus extends $dara.Model {
  /**
   * @remarks
   * The endpoint of the Prometheus service. This parameter is automatically populated when you use an external Prometheus instance.
   * 
   * @example
   * http://prometheus:9090
   */
  externalUrl?: string;
  /**
   * @remarks
   * Indicates whether to use an external Prometheus instance. Valid values:
   * 
   * - `true`: Use an external Prometheus instance.
   * 
   * - `false`: Do not use an external Prometheus instance.
   * 
   * @example
   * false
   */
  useExternal?: boolean;
  static names(): { [key: string]: string } {
    return {
      externalUrl: 'ExternalUrl',
      useExternal: 'UseExternal',
    };
  }

  static types(): { [key: string]: any } {
    return {
      externalUrl: 'string',
      useExternal: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigProtocolSupport extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable DubboFilter. Valid values:
   * 
   * - `true`: Enable DubboFilter.
   * 
   * - `false`: Disable DubboFilter.
   * 
   * @example
   * false
   */
  dubboFilterEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether to enable MysqlFilter. Valid values:
   * 
   * - `true`: Enable MysqlFilter.
   * 
   * - `false`: Disable MysqlFilter.
   * 
   * @example
   * false
   */
  mysqlFilterEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether to enable RedisFilter. Valid values:
   * 
   * - `true`: Enable RedisFilter.
   * 
   * - `false`: Disable RedisFilter.
   * 
   * @example
   * false
   */
  redisFilterEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether to enable ThriftFilter. Valid values:
   * 
   * - `true`: Enable ThriftFilter.
   * 
   * - `false`: Disable ThriftFilter.
   * 
   * @example
   * false
   */
  thriftFilterEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      dubboFilterEnabled: 'DubboFilterEnabled',
      mysqlFilterEnabled: 'MysqlFilterEnabled',
      redisFilterEnabled: 'RedisFilterEnabled',
      thriftFilterEnabled: 'ThriftFilterEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dubboFilterEnabled: 'boolean',
      mysqlFilterEnabled: 'boolean',
      redisFilterEnabled: 'boolean',
      thriftFilterEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigProxy extends $dara.Model {
  /**
   * @remarks
   * The path to the sidecar access log file.
   * 
   * @example
   * /dev/stdout
   */
  accessLogFile?: string;
  /**
   * @remarks
   * The format of the sidecar access log.
   * 
   * @example
   * {"authority_for":"%REQ(:AUTHORITY)%","bytes_received":"%BYTES_RECEIVED%","bytes_sent":"%BYTES_SENT%","downstream_local_address":"%DOWNSTREAM_LOCAL_ADDRESS%","downstream_remote_address":"%DOWNSTREAM_REMOTE_ADDRESS%","duration":"%DURATION%","istio_policy_status":"%DYNAMIC_METADATA(istio.mixer:status)%","method":"%REQ(:METHOD)%","path":"%REQ(X-ENVOY-ORIGINAL-PATH?:PATH)%","protocol":"%PROTOCOL%","request_id":"%REQ(X-REQUEST-ID)%","requested_server_name":"%REQUESTED_SERVER_NAME%","response_code":"%RESPONSE_CODE%","response_flags":"%RESPONSE_FLAGS%","route_name":"%ROUTE_NAME%","start_time":"%START_TIME%","trace_id":"%REQ(X-B3-TRACEID)%","upstream_cluster":"%UPSTREAM_CLUSTER%","upstream_host":"%UPSTREAM_HOST%","upstream_local_address":"%UPSTREAM_LOCAL_ADDRESS%","upstream_service_time":"%RESP(X-ENVOY-UPSTREAM-SERVICE-TIME)%","upstream_transport_failure_reason":"%UPSTREAM_TRANSPORT_FAILURE_REASON%","user_agent":"%REQ(USER-AGENT)%","x_forwarded_for":"%REQ(X-FORWARDED-FOR)%"}
   */
  accessLogFormat?: string;
  /**
   * @remarks
   * Specifies whether to enable the gRPC Access Log Service (ALS) for Envoy. Valid values:
   * 
   * - `true`: Enables the service.
   * 
   * - `false`: Disables the service.
   * 
   * @example
   * false
   */
  accessLogServiceEnabled?: boolean;
  /**
   * @remarks
   * The address of the gRPC Access Log Service (ALS) for Envoy.
   * 
   * @example
   * 0.0.0.0
   */
  accessLogServiceHost?: string;
  /**
   * @remarks
   * The port for the Envoy gRPC Access Log Service (ALS).
   * 
   * @example
   * 9999
   */
  accessLogServicePort?: number;
  /**
   * @remarks
   * The trust domain.
   * 
   * @example
   * cluster.domain
   */
  clusterDomain?: string;
  /**
   * @remarks
   * Specifies whether DNS Proxying is enabled. Valid values:
   * 
   * - `true`: DNS Proxying is enabled.
   * 
   * - `false`: DNS Proxying is disabled.
   * 
   * @example
   * false
   */
  enableDNSProxying?: boolean;
  /**
   * @remarks
   * The CPU resource limit.
   * 
   * @example
   * 2000m
   */
  limitCPU?: string;
  /**
   * @remarks
   * The memory limit.
   * 
   * @example
   * 1024Mi
   */
  limitMemory?: string;
  /**
   * @remarks
   * The requested CPU resource.
   * 
   * @example
   * 100m
   */
  requestCPU?: string;
  /**
   * @remarks
   * The requested memory resource.
   * 
   * @example
   * 128Mi
   */
  requestMemory?: string;
  static names(): { [key: string]: string } {
    return {
      accessLogFile: 'AccessLogFile',
      accessLogFormat: 'AccessLogFormat',
      accessLogServiceEnabled: 'AccessLogServiceEnabled',
      accessLogServiceHost: 'AccessLogServiceHost',
      accessLogServicePort: 'AccessLogServicePort',
      clusterDomain: 'ClusterDomain',
      enableDNSProxying: 'EnableDNSProxying',
      limitCPU: 'LimitCPU',
      limitMemory: 'LimitMemory',
      requestCPU: 'RequestCPU',
      requestMemory: 'RequestMemory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLogFile: 'string',
      accessLogFormat: 'string',
      accessLogServiceEnabled: 'boolean',
      accessLogServiceHost: 'string',
      accessLogServicePort: 'number',
      clusterDomain: 'string',
      enableDNSProxying: 'boolean',
      limitCPU: 'string',
      limitMemory: 'string',
      requestCPU: 'string',
      requestMemory: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigSidecarInjectorInitCNIConfiguration extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable CNI. Valid values:
   * 
   * - `true`: Enable CNI.
   * 
   * - `false`: Disable CNI.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The excluded namespaces.
   * 
   * @example
   * kube-system,istio-system
   */
  excludeNamespaces?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      excludeNamespaces: 'ExcludeNamespaces',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      excludeNamespaces: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigSidecarInjector extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable automatic sidecar injection using pod annotations. Valid values:
   * 
   * - `true`: Enable automatic sidecar injection using pod annotations.
   * 
   * - `false`: Disable automatic sidecar injection using pod annotations.
   * 
   * @example
   * true
   */
  autoInjectionPolicyEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether to enable automatic sidecar injection for all namespaces. Valid values:
   * 
   * - `true`: Enable automatic sidecar injection for all namespaces.
   * 
   * - `false`: Disable automatic sidecar injection for all namespaces.
   * 
   * @example
   * false
   */
  enableNamespacesByDefault?: boolean;
  /**
   * @remarks
   * The CNI configurations.
   */
  initCNIConfiguration?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigSidecarInjectorInitCNIConfiguration;
  /**
   * @remarks
   * The CPU resource limit for the sidecar injector pod.
   * 
   * @example
   * 4000m
   */
  limitCPU?: string;
  /**
   * @remarks
   * The memory resource limit for the sidecar injector pod.
   * 
   * @example
   * 2048Mi
   */
  limitMemory?: string;
  /**
   * @remarks
   * The CPU resource requested by the sidecar injector pod.
   * 
   * @example
   * 1000m
   */
  requestCPU?: string;
  /**
   * @remarks
   * The memory resource requested by the sidecar injector pod.
   * 
   * @example
   * 512Mi
   */
  requestMemory?: string;
  /**
   * @remarks
   * The number of replicas of the component that is responsible for sidecar injection. Default value: `1`.
   * 
   * @example
   * 1
   */
  sidecarInjectorNum?: number;
  /**
   * @remarks
   * Other configurations for automatic sidecar injection, in YAML format. For more information, see [Enable automatic sidecar injection using flexible methods](https://help.aliyun.com/document_detail/186136.html).
   * 
   * @example
   * {"injectedAnnotations":{"test/istio-init":"runtime/default2","test/istio-proxy":"runtime/default"},"replicaCount":2,"nodeSelector":{"beta.kubernetes.io/os":"linux"}}
   */
  sidecarInjectorWebhookAsYaml?: string;
  static names(): { [key: string]: string } {
    return {
      autoInjectionPolicyEnabled: 'AutoInjectionPolicyEnabled',
      enableNamespacesByDefault: 'EnableNamespacesByDefault',
      initCNIConfiguration: 'InitCNIConfiguration',
      limitCPU: 'LimitCPU',
      limitMemory: 'LimitMemory',
      requestCPU: 'RequestCPU',
      requestMemory: 'RequestMemory',
      sidecarInjectorNum: 'SidecarInjectorNum',
      sidecarInjectorWebhookAsYaml: 'SidecarInjectorWebhookAsYaml',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoInjectionPolicyEnabled: 'boolean',
      enableNamespacesByDefault: 'boolean',
      initCNIConfiguration: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigSidecarInjectorInitCNIConfiguration,
      limitCPU: 'string',
      limitMemory: 'string',
      requestCPU: 'string',
      requestMemory: 'string',
      sidecarInjectorNum: 'number',
      sidecarInjectorWebhookAsYaml: 'string',
    };
  }

  validate() {
    if(this.initCNIConfiguration && typeof (this.initCNIConfiguration as any).validate === 'function') {
      (this.initCNIConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigWebAssemblyFilterDeployment extends $dara.Model {
  /**
   * @remarks
   * Indicates whether WebAssemblyFilter is enabled. Valid values:
   * 
   * - `true`: WebAssemblyFilter is enabled.
   * 
   * - `false`: WebAssemblyFilter is not enabled.
   * 
   * @example
   * false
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

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfig extends $dara.Model {
  /**
   * @remarks
   * The access log configurations.
   */
  accessLog?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigAccessLog;
  /**
   * @remarks
   * The audit information for the Service Mesh.
   */
  audit?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigAudit;
  /**
   * @remarks
   * The collection configuration for control plane logs.
   */
  controlPlaneLogInfo?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigControlPlaneLogInfo;
  /**
   * @remarks
   * Indicates whether to enable custom Zipkin. Valid values:
   * 
   * - `true`: Enable custom Zipkin.
   * 
   * - `false`: Disable custom Zipkin.
   * 
   * @example
   * false
   */
  customizedZipkin?: boolean;
  /**
   * @remarks
   * The version information.
   */
  edition?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigEdition;
  /**
   * @remarks
   * Specifies whether to enable locality-based load balancing. Valid values:
   * 
   * - `true`: Locality-based load balancing is enabled.
   * 
   * - `false`: Locality-based load balancing is disabled.
   * 
   * @example
   * true
   */
  enableLocalityLB?: boolean;
  /**
   * @remarks
   * The IP address ranges that are not intercepted.
   * 
   * @example
   * 172.16.0.0
   */
  excludeIPRanges?: string;
  /**
   * @remarks
   * The inbound ports that are not intercepted.
   * 
   * @example
   * 80,81
   */
  excludeInboundPorts?: string;
  /**
   * @remarks
   * The outbound ports that are not intercepted.
   * 
   * @example
   * 80,81
   */
  excludeOutboundPorts?: string;
  /**
   * @remarks
   * The feature enhancement configuration for the Service Mesh.
   */
  extraConfiguration?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfiguration;
  /**
   * @remarks
   * The IP address ranges that are included.
   * 
   * @example
   * 192.168.0.0/16
   */
  includeIPRanges?: string;
  /**
   * @remarks
   * Kubernetes API support.
   */
  k8sNewAPIsSupport?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigK8sNewAPIsSupport;
  /**
   * @remarks
   * The mesh topology configurations.
   */
  kiali?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigKiali;
  /**
   * @remarks
   * The configuration for cross-region load balancing.
   */
  localityLB?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigLocalityLB;
  /**
   * @remarks
   * The MSE configurations.
   */
  MSE?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigMSE;
  /**
   * @remarks
   * The information about the Open Policy Agent (OPA) plug-in.
   */
  OPA?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigOPA;
  /**
   * @remarks
   * The outbound traffic policy. Valid values:
   * 
   * - `ALLOW_ANY`: Allow access to all external services.
   * 
   * - `REGISTRY_ONLY`: Only allow access to services that are registered in the mesh.
   * 
   * @example
   * ALLOW_ANY
   */
  outboundTrafficPolicy?: string;
  /**
   * @remarks
   * The Pilot configurations.
   */
  pilot?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilot;
  /**
   * @remarks
   * The Prometheus configurations.
   */
  prometheus?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPrometheus;
  /**
   * @remarks
   * The protocol support configurations.
   */
  protocolSupport?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigProtocolSupport;
  /**
   * @remarks
   * The proxy configuration.
   */
  proxy?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigProxy;
  /**
   * @remarks
   * The configurations of the sidecar injector.
   */
  sidecarInjector?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigSidecarInjector;
  /**
   * @remarks
   * Indicates whether to collect Prometheus monitoring metrics. We recommend that you use [Managed Service for Prometheus](https://arms.console.aliyun.com/). Valid values:
   * 
   * - `true`: Collect Prometheus monitoring metrics.
   * 
   * - `false`: Do not collect Prometheus monitoring metrics.
   * 
   * @example
   * true
   */
  telemetry?: boolean;
  /**
   * @remarks
   * Indicates whether to enable Tracing Analysis. You must activate [Managed Service for OpenTelemetry](https://tracing-analysis.console.aliyun.com/). Valid values:
   * 
   * - `true`: Enable Tracing Analysis.
   * 
   * - `false`: Disable Tracing Analysis.
   * 
   * @example
   * true
   */
  tracing?: boolean;
  /**
   * @remarks
   * The WebAssemblyFilter configuration.
   */
  webAssemblyFilterDeployment?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigWebAssemblyFilterDeployment;
  static names(): { [key: string]: string } {
    return {
      accessLog: 'AccessLog',
      audit: 'Audit',
      controlPlaneLogInfo: 'ControlPlaneLogInfo',
      customizedZipkin: 'CustomizedZipkin',
      edition: 'Edition',
      enableLocalityLB: 'EnableLocalityLB',
      excludeIPRanges: 'ExcludeIPRanges',
      excludeInboundPorts: 'ExcludeInboundPorts',
      excludeOutboundPorts: 'ExcludeOutboundPorts',
      extraConfiguration: 'ExtraConfiguration',
      includeIPRanges: 'IncludeIPRanges',
      k8sNewAPIsSupport: 'K8sNewAPIsSupport',
      kiali: 'Kiali',
      localityLB: 'LocalityLB',
      MSE: 'MSE',
      OPA: 'OPA',
      outboundTrafficPolicy: 'OutboundTrafficPolicy',
      pilot: 'Pilot',
      prometheus: 'Prometheus',
      protocolSupport: 'ProtocolSupport',
      proxy: 'Proxy',
      sidecarInjector: 'SidecarInjector',
      telemetry: 'Telemetry',
      tracing: 'Tracing',
      webAssemblyFilterDeployment: 'WebAssemblyFilterDeployment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessLog: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigAccessLog,
      audit: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigAudit,
      controlPlaneLogInfo: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigControlPlaneLogInfo,
      customizedZipkin: 'boolean',
      edition: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigEdition,
      enableLocalityLB: 'boolean',
      excludeIPRanges: 'string',
      excludeInboundPorts: 'string',
      excludeOutboundPorts: 'string',
      extraConfiguration: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigExtraConfiguration,
      includeIPRanges: 'string',
      k8sNewAPIsSupport: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigK8sNewAPIsSupport,
      kiali: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigKiali,
      localityLB: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigLocalityLB,
      MSE: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigMSE,
      OPA: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigOPA,
      outboundTrafficPolicy: 'string',
      pilot: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPilot,
      prometheus: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigPrometheus,
      protocolSupport: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigProtocolSupport,
      proxy: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigProxy,
      sidecarInjector: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigSidecarInjector,
      telemetry: 'boolean',
      tracing: 'boolean',
      webAssemblyFilterDeployment: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfigWebAssemblyFilterDeployment,
    };
  }

  validate() {
    if(this.accessLog && typeof (this.accessLog as any).validate === 'function') {
      (this.accessLog as any).validate();
    }
    if(this.audit && typeof (this.audit as any).validate === 'function') {
      (this.audit as any).validate();
    }
    if(this.controlPlaneLogInfo && typeof (this.controlPlaneLogInfo as any).validate === 'function') {
      (this.controlPlaneLogInfo as any).validate();
    }
    if(this.edition && typeof (this.edition as any).validate === 'function') {
      (this.edition as any).validate();
    }
    if(this.extraConfiguration && typeof (this.extraConfiguration as any).validate === 'function') {
      (this.extraConfiguration as any).validate();
    }
    if(this.k8sNewAPIsSupport && typeof (this.k8sNewAPIsSupport as any).validate === 'function') {
      (this.k8sNewAPIsSupport as any).validate();
    }
    if(this.kiali && typeof (this.kiali as any).validate === 'function') {
      (this.kiali as any).validate();
    }
    if(this.localityLB && typeof (this.localityLB as any).validate === 'function') {
      (this.localityLB as any).validate();
    }
    if(this.MSE && typeof (this.MSE as any).validate === 'function') {
      (this.MSE as any).validate();
    }
    if(this.OPA && typeof (this.OPA as any).validate === 'function') {
      (this.OPA as any).validate();
    }
    if(this.pilot && typeof (this.pilot as any).validate === 'function') {
      (this.pilot as any).validate();
    }
    if(this.prometheus && typeof (this.prometheus as any).validate === 'function') {
      (this.prometheus as any).validate();
    }
    if(this.protocolSupport && typeof (this.protocolSupport as any).validate === 'function') {
      (this.protocolSupport as any).validate();
    }
    if(this.proxy && typeof (this.proxy as any).validate === 'function') {
      (this.proxy as any).validate();
    }
    if(this.sidecarInjector && typeof (this.sidecarInjector as any).validate === 'function') {
      (this.sidecarInjector as any).validate();
    }
    if(this.webAssemblyFilterDeployment && typeof (this.webAssemblyFilterDeployment as any).validate === 'function') {
      (this.webAssemblyFilterDeployment as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpecNetwork extends $dara.Model {
  /**
   * @remarks
   * The security group ID.
   * 
   * @example
   * sg-2ze384sxttxbctnj****
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The virtual switches.
   */
  vSwitches?: string[];
  /**
   * @remarks
   * The virtual private cloud (VPC) ID.
   * 
   * @example
   * vpc-2zew0rajjkmxy2369****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      securityGroupId: 'SecurityGroupId',
      vSwitches: 'VSwitches',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupId: 'string',
      vSwitches: { 'type': 'array', 'itemType': 'string' },
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.vSwitches)) {
      $dara.Model.validateArray(this.vSwitches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMeshSpec extends $dara.Model {
  /**
   * @remarks
   * The load balancing information.
   */
  loadBalancer?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecLoadBalancer;
  /**
   * @remarks
   * The configurations of the service mesh.
   */
  meshConfig?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfig;
  /**
   * @remarks
   * The network configurations of the service mesh.
   */
  network?: DescribeServiceMeshDetailResponseBodyServiceMeshSpecNetwork;
  static names(): { [key: string]: string } {
    return {
      loadBalancer: 'LoadBalancer',
      meshConfig: 'MeshConfig',
      network: 'Network',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loadBalancer: DescribeServiceMeshDetailResponseBodyServiceMeshSpecLoadBalancer,
      meshConfig: DescribeServiceMeshDetailResponseBodyServiceMeshSpecMeshConfig,
      network: DescribeServiceMeshDetailResponseBodyServiceMeshSpecNetwork,
    };
  }

  validate() {
    if(this.loadBalancer && typeof (this.loadBalancer as any).validate === 'function') {
      (this.loadBalancer as any).validate();
    }
    if(this.meshConfig && typeof (this.meshConfig as any).validate === 'function') {
      (this.meshConfig as any).validate();
    }
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBodyServiceMesh extends $dara.Model {
  /**
   * @remarks
   * The instance type of the Service Mesh instance. The value can be one of the following:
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
   * The list of clusters.
   */
  clusters?: string[];
  /**
   * @remarks
   * The endpoint details.
   */
  endpoints?: DescribeServiceMeshDetailResponseBodyServiceMeshEndpoints;
  /**
   * @remarks
   * The ID of the cloud product instance that created the mesh.
   * 
   * @example
   * cc3e96f249d124eb38b72718ec5*****
   */
  ownerId?: string;
  /**
   * @remarks
   * The type of cloud product that created the mesh. Valid values:
   * 
   * - `ackone`: The mesh was created by ACK One.
   * 
   * - If this parameter is empty, the mesh was created by a user.
   * 
   * @example
   * ackone
   */
  ownerType?: string;
  /**
   * @remarks
   * The basic information about the service mesh.
   */
  serviceMeshInfo?: DescribeServiceMeshDetailResponseBodyServiceMeshServiceMeshInfo;
  /**
   * @remarks
   * The specifications of the service mesh.
   */
  spec?: DescribeServiceMeshDetailResponseBodyServiceMeshSpec;
  static names(): { [key: string]: string } {
    return {
      clusterSpec: 'ClusterSpec',
      clusters: 'Clusters',
      endpoints: 'Endpoints',
      ownerId: 'OwnerId',
      ownerType: 'OwnerType',
      serviceMeshInfo: 'ServiceMeshInfo',
      spec: 'Spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterSpec: 'string',
      clusters: { 'type': 'array', 'itemType': 'string' },
      endpoints: DescribeServiceMeshDetailResponseBodyServiceMeshEndpoints,
      ownerId: 'string',
      ownerType: 'string',
      serviceMeshInfo: DescribeServiceMeshDetailResponseBodyServiceMeshServiceMeshInfo,
      spec: DescribeServiceMeshDetailResponseBodyServiceMeshSpec,
    };
  }

  validate() {
    if(Array.isArray(this.clusters)) {
      $dara.Model.validateArray(this.clusters);
    }
    if(this.endpoints && typeof (this.endpoints as any).validate === 'function') {
      (this.endpoints as any).validate();
    }
    if(this.serviceMeshInfo && typeof (this.serviceMeshInfo as any).validate === 'function') {
      (this.serviceMeshInfo as any).validate();
    }
    if(this.spec && typeof (this.spec as any).validate === 'function') {
      (this.spec as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 11fd0027-c27e-41bb-a565-75583054****
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the service mesh.
   */
  serviceMesh?: DescribeServiceMeshDetailResponseBodyServiceMesh;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      serviceMesh: 'ServiceMesh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      serviceMesh: DescribeServiceMeshDetailResponseBodyServiceMesh,
    };
  }

  validate() {
    if(this.serviceMesh && typeof (this.serviceMesh as any).validate === 'function') {
      (this.serviceMesh as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

