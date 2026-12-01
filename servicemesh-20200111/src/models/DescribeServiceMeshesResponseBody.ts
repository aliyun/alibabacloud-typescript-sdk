// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServiceMeshesResponseBodyServiceMeshesEndpoints extends $dara.Model {
  /**
   * @remarks
   * The internal endpoint of the API server.
   * 
   * @example
   * https://192.168.xx.xx:6443
   */
  intranetApiServerEndpoint?: string;
  /**
   * @remarks
   * The internal endpoint of Istio Pilot.
   * 
   * @example
   * 192.168.xx.xx:15011
   */
  intranetPilotEndpoint?: string;
  /**
   * @remarks
   * The public endpoint of the API server.
   * 
   * @example
   * https://123.56.xx.xx:6443
   */
  publicApiServerEndpoint?: string;
  /**
   * @remarks
   * The public endpoint of the Istio Pilot for the mesh instance.
   * 
   * @example
   * xx.xx.xx.xx
   */
  publicPilotEndpoint?: string;
  /**
   * @remarks
   * The endpoint of the reverse tunnel. This parameter is deprecated.
   * 
   * @example
   * none
   */
  reverseTunnelEndpoint?: string;
  static names(): { [key: string]: string } {
    return {
      intranetApiServerEndpoint: 'IntranetApiServerEndpoint',
      intranetPilotEndpoint: 'IntranetPilotEndpoint',
      publicApiServerEndpoint: 'PublicApiServerEndpoint',
      publicPilotEndpoint: 'PublicPilotEndpoint',
      reverseTunnelEndpoint: 'ReverseTunnelEndpoint',
    };
  }

  static types(): { [key: string]: any } {
    return {
      intranetApiServerEndpoint: 'string',
      intranetPilotEndpoint: 'string',
      publicApiServerEndpoint: 'string',
      publicPilotEndpoint: 'string',
      reverseTunnelEndpoint: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshesResponseBodyServiceMeshesServiceMeshInfo extends $dara.Model {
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
   * test
   */
  name?: string;
  /**
   * @remarks
   * The edition of the service mesh instance before commercialization. Valid values:
   * 
   * - `Pro`: Professional Edition.
   * 
   * - `Default`: Standard Edition.
   * 
   * @example
   * Pro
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
   * The service mesh ID.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The status of the service mesh.
   * 
   * @example
   * success
   */
  state?: string;
  /**
   * @remarks
   * The time when the service mesh was last modified.
   * 
   * @example
   * 2020-04-21T09:42:20+08:00
   */
  updateTime?: string;
  /**
   * @remarks
   * The version of the service mesh.
   * 
   * @example
   * 1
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

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecLoadBalancer extends $dara.Model {
  /**
   * @remarks
   * The ID of the Server Load Balancer instance that is used to expose the API server.
   * 
   * @example
   * lb-2zekaak10uxds44vx****
   */
  apiServerLoadbalancerId?: string;
  /**
   * @remarks
   * Indicates whether to expose the API server to the internet. Valid values:
   * 
   * - `true`: The API server is exposed to the internet.
   * 
   * - `false`: The API server is not exposed to the internet.
   * 
   * @example
   * true
   */
  apiServerPublicEip?: boolean;
  /**
   * @remarks
   * Indicates whether to expose Istio Pilot to the internet. Valid values:
   * 
   * - `true`: Istio Pilot is exposed to the internet.
   * 
   * - `false`: Istio Pilot is not exposed to the internet.
   * 
   * @example
   * true
   */
  pilotPublicEip?: boolean;
  /**
   * @remarks
   * The ID of the Server Load Balancer instance that is used to expose Istio Pilot.
   * 
   * @example
   * lb-2zesa8qs8kbkj9jkl****
   */
  pilotPublicLoadbalancerId?: string;
  static names(): { [key: string]: string } {
    return {
      apiServerLoadbalancerId: 'ApiServerLoadbalancerId',
      apiServerPublicEip: 'ApiServerPublicEip',
      pilotPublicEip: 'PilotPublicEip',
      pilotPublicLoadbalancerId: 'PilotPublicLoadbalancerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiServerLoadbalancerId: 'string',
      apiServerPublicEip: 'boolean',
      pilotPublicEip: 'boolean',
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

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigExtraConfigurationPlayground extends $dara.Model {
  /**
   * @remarks
   * The ID of the ASM lab scenario.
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

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigExtraConfiguration extends $dara.Model {
  /**
   * @remarks
   * The configurations of the ASM lab. This parameter is valid only for ASM lab instances.
   */
  playground?: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigExtraConfigurationPlayground;
  static names(): { [key: string]: string } {
    return {
      playground: 'Playground',
    };
  }

  static types(): { [key: string]: any } {
    return {
      playground: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigExtraConfigurationPlayground,
    };
  }

  validate() {
    if(this.playground && typeof (this.playground as any).validate === 'function') {
      (this.playground as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigPilot extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable HTTP 1.0. Valid values:
   * 
   * - `true`: HTTP 1.0 is supported.
   * 
   * - `false`: HTTP 1.0 is not supported.
   * 
   * @example
   * true
   */
  http10Enabled?: boolean;
  /**
   * @remarks
   * The sample rate for Tracing Analysis.
   * 
   * @example
   * 0.2
   */
  traceSampling?: number;
  static names(): { [key: string]: string } {
    return {
      http10Enabled: 'Http10Enabled',
      traceSampling: 'TraceSampling',
    };
  }

  static types(): { [key: string]: any } {
    return {
      http10Enabled: 'boolean',
      traceSampling: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigSidecarInjectorInitCNIConfiguration extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the istio-init container has privileged permissions for traffic redirection to istio-proxy. Valid values:
   * 
   * - `true`: The istio-init container does not have privileged permissions.
   * 
   * - `false`: The istio-init container has privileged permissions.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The namespaces that are excluded from the Istio pod check.
   * 
   * @example
   * default,foo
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

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigSidecarInjector extends $dara.Model {
  /**
   * @remarks
   * Indicates whether to enable automatic sidecar injection using pod annotations.
   * 
   * @example
   * true
   */
  autoInjectionPolicyEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether to enable automatic sidecar injection for all namespaces.
   * 
   * - `true`: Automatic sidecar injection is enabled for all namespaces.
   * 
   * - `false`: Automatic sidecar injection is not enabled for all namespaces.
   * 
   * @example
   * false
   */
  enableNamespacesByDefault?: boolean;
  /**
   * @remarks
   * The configurations of Container Network Interface (CNI) initialization.
   */
  initCNIConfiguration?: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigSidecarInjectorInitCNIConfiguration;
  static names(): { [key: string]: string } {
    return {
      autoInjectionPolicyEnabled: 'AutoInjectionPolicyEnabled',
      enableNamespacesByDefault: 'EnableNamespacesByDefault',
      initCNIConfiguration: 'InitCNIConfiguration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoInjectionPolicyEnabled: 'boolean',
      enableNamespacesByDefault: 'boolean',
      initCNIConfiguration: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigSidecarInjectorInitCNIConfiguration,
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

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfig extends $dara.Model {
  /**
   * @remarks
   * The extended configurations of the Service Mesh instance.
   */
  extraConfiguration?: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigExtraConfiguration;
  /**
   * @remarks
   * Indicates whether to enable locality load balancing. Valid values:
   * 
   * - `true`: Locality load balancing is enabled.
   * 
   * - `false`: Locality load balancing is not enabled.
   * 
   * @example
   * true
   */
  mtls?: boolean;
  /**
   * @remarks
   * The outbound traffic policy. Valid values:
   * 
   * - `ALLOW_ANY`: allows access to services outside the mesh.
   * 
   * - `REGISTRY_ONLY`: allows access to only services that are registered in the mesh.
   * 
   * @example
   * ALLOW_ANY
   */
  outboundTrafficPolicy?: string;
  /**
   * @remarks
   * The control plane configurations.
   */
  pilot?: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigPilot;
  /**
   * @remarks
   * The configurations of the sidecar injector.
   */
  sidecarInjector?: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigSidecarInjector;
  /**
   * @remarks
   * The mode.
   * 
   * @example
   * true
   */
  strictMtls?: boolean;
  /**
   * @remarks
   * Indicates whether to enable Prometheus to collect metrics. (Managed Service for Prometheus is recommended.) Valid values:
   * 
   * - `true`: Prometheus is enabled to collect metrics.
   * 
   * - `false`: Prometheus is not enabled to collect metrics.
   * 
   * @example
   * true
   */
  telemetry?: boolean;
  /**
   * @remarks
   * Indicates whether to enable Tracing Analysis. To enable this feature, activate Managed Service for OpenTelemetry. Valid values:
   * 
   * - `true`: Tracing Analysis is enabled.
   * 
   * - `false`: Tracing Analysis is not enabled.
   * 
   * @example
   * true
   */
  tracing?: boolean;
  static names(): { [key: string]: string } {
    return {
      extraConfiguration: 'ExtraConfiguration',
      mtls: 'Mtls',
      outboundTrafficPolicy: 'OutboundTrafficPolicy',
      pilot: 'Pilot',
      sidecarInjector: 'SidecarInjector',
      strictMtls: 'StrictMtls',
      telemetry: 'Telemetry',
      tracing: 'Tracing',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extraConfiguration: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigExtraConfiguration,
      mtls: 'boolean',
      outboundTrafficPolicy: 'string',
      pilot: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigPilot,
      sidecarInjector: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfigSidecarInjector,
      strictMtls: 'boolean',
      telemetry: 'boolean',
      tracing: 'boolean',
    };
  }

  validate() {
    if(this.extraConfiguration && typeof (this.extraConfiguration as any).validate === 'function') {
      (this.extraConfiguration as any).validate();
    }
    if(this.pilot && typeof (this.pilot as any).validate === 'function') {
      (this.pilot as any).validate();
    }
    if(this.sidecarInjector && typeof (this.sidecarInjector as any).validate === 'function') {
      (this.sidecarInjector as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshesResponseBodyServiceMeshesSpecNetwork extends $dara.Model {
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
   * The list of virtual switch IDs.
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

export class DescribeServiceMeshesResponseBodyServiceMeshesSpec extends $dara.Model {
  /**
   * @remarks
   * The Server Load Balancer information.
   */
  loadBalancer?: DescribeServiceMeshesResponseBodyServiceMeshesSpecLoadBalancer;
  /**
   * @remarks
   * The configurations of the service mesh.
   */
  meshConfig?: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfig;
  /**
   * @remarks
   * The network configurations of the service mesh.
   */
  network?: DescribeServiceMeshesResponseBodyServiceMeshesSpecNetwork;
  static names(): { [key: string]: string } {
    return {
      loadBalancer: 'LoadBalancer',
      meshConfig: 'MeshConfig',
      network: 'Network',
    };
  }

  static types(): { [key: string]: any } {
    return {
      loadBalancer: DescribeServiceMeshesResponseBodyServiceMeshesSpecLoadBalancer,
      meshConfig: DescribeServiceMeshesResponseBodyServiceMeshesSpecMeshConfig,
      network: DescribeServiceMeshesResponseBodyServiceMeshesSpecNetwork,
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

export class DescribeServiceMeshesResponseBodyServiceMeshesTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * test
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * yahaha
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

export class DescribeServiceMeshesResponseBodyServiceMeshes extends $dara.Model {
  /**
   * @remarks
   * The instance type of the Service Mesh instance. Valid values:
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
  endpoints?: DescribeServiceMeshesResponseBodyServiceMeshesEndpoints;
  /**
   * @remarks
   * The ID of the cloud service instance that created the mesh.
   * 
   * @example
   * cc3e96f249d124eb38b72718ec5*****
   */
  ownerId?: string;
  /**
   * @remarks
   * The type of the cloud service that created the mesh. Valid values:
   * 
   * - `ackone`: The mesh is created by ACK One.
   * 
   * - If this parameter is empty, the mesh is created by a user.
   * 
   * @example
   * ackone
   */
  ownerType?: string;
  /**
   * @remarks
   * The basic information about the service mesh.
   */
  serviceMeshInfo?: DescribeServiceMeshesResponseBodyServiceMeshesServiceMeshInfo;
  /**
   * @remarks
   * The specifications.
   */
  spec?: DescribeServiceMeshesResponseBodyServiceMeshesSpec;
  /**
   * @remarks
   * The collection of tags.
   */
  tag?: DescribeServiceMeshesResponseBodyServiceMeshesTag[];
  /**
   * @remarks
   * Indicates whether the mesh can be upgraded.
   * 
   * @example
   * false
   */
  upgradable?: boolean;
  static names(): { [key: string]: string } {
    return {
      clusterSpec: 'ClusterSpec',
      clusters: 'Clusters',
      endpoints: 'Endpoints',
      ownerId: 'OwnerId',
      ownerType: 'OwnerType',
      serviceMeshInfo: 'ServiceMeshInfo',
      spec: 'Spec',
      tag: 'Tag',
      upgradable: 'Upgradable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterSpec: 'string',
      clusters: { 'type': 'array', 'itemType': 'string' },
      endpoints: DescribeServiceMeshesResponseBodyServiceMeshesEndpoints,
      ownerId: 'string',
      ownerType: 'string',
      serviceMeshInfo: DescribeServiceMeshesResponseBodyServiceMeshesServiceMeshInfo,
      spec: DescribeServiceMeshesResponseBodyServiceMeshesSpec,
      tag: { 'type': 'array', 'itemType': DescribeServiceMeshesResponseBodyServiceMeshesTag },
      upgradable: 'boolean',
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
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServiceMeshesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * BD65C0AD-D3C6-48D3-8D93-38D2015C****
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the service meshes.
   */
  serviceMeshes?: DescribeServiceMeshesResponseBodyServiceMeshes[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      serviceMeshes: 'ServiceMeshes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      serviceMeshes: { 'type': 'array', 'itemType': DescribeServiceMeshesResponseBodyServiceMeshes },
    };
  }

  validate() {
    if(Array.isArray(this.serviceMeshes)) {
      $dara.Model.validateArray(this.serviceMeshes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

