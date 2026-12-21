// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateManagedCollectorRequestSpecNetwork extends $dara.Model {
  /**
   * @remarks
   * The set of enabled OTLP receiving protocols. It can include grpc and http, which correspond to ports 4317 and 4318, respectively.
   * 
   * @example
   * ["grpc", "http"]
   */
  protocols?: string[];
  /**
   * @remarks
   * The resource specifications for running the Collector. Currently, standard is supported. If omitted, the platform standard specifications are used.
   * 
   * @example
   * standard
   */
  resourceProfile?: string;
  /**
   * @remarks
   * The ID of the security group in the customer VPC. It must belong to the specified vpcId, and the corresponding network rules must be configured based on the receiving protocols and access sources.
   * 
   * @example
   * sg-uf6abcdefghijklmnopqr
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The reference name of the authorized mutual TLS credentials for the OTLP receiver. Use a reference that can be resolved by the platform. Do not submit the certificate or private key content in this parameter.
   * 
   * @example
   * collector-tls
   */
  tlsSecretRef?: string;
  /**
   * @remarks
   * The ID of the vSwitch in the customer VPC, which is used to allocate the elastic network interface (ENI) address for accessing the customer network. It must belong to the specified vpcId.
   * 
   * @example
   * vsw-uf6abcdefghijklmnopqr
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the customer VPC. It must belong to the same VPC as the vSwitch and security group, and the region must match the instance region.
   * 
   * @example
   * vpc-uf6abcdefghijklmnopqr
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      protocols: 'protocols',
      resourceProfile: 'resourceProfile',
      securityGroupId: 'securityGroupId',
      tlsSecretRef: 'tlsSecretRef',
      vSwitchId: 'vSwitchId',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protocols: { 'type': 'array', 'itemType': 'string' },
      resourceProfile: 'string',
      securityGroupId: 'string',
      tlsSecretRef: 'string',
      vSwitchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.protocols)) {
      $dara.Model.validateArray(this.protocols);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedCollectorRequestSpec extends $dara.Model {
  /**
   * @remarks
   * The open-source version number of the Collector. Valid values are returned by ListManagedCollectorRuntimeVersions in the current region. When switching versions, submit the complete configYaml that matches the target version at the same time.
   * 
   * @example
   * 0.165.0
   */
  collectorVersion?: string;
  /**
   * @remarks
   * The complete native YAML string used by this version of the Collector. The UTF-8 encoded size must not exceed 256 KiB. The OTLP receiver protocol must match the selected protocols. The trace pipeline can reference the platform-injected otlp_grpc or arms exporter.
   * 
   * @example
   * receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\nprocessors:\n  batch: {}\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp_grpc/arms]\n
   */
  configYaml?: string;
  /**
   * @remarks
   * The customer VPC, vSwitch, security group, OTLP receiving protocols, and TLS credential references used by the instance.
   */
  network?: CreateManagedCollectorRequestSpecNetwork;
  static names(): { [key: string]: string } {
    return {
      collectorVersion: 'collectorVersion',
      configYaml: 'configYaml',
      network: 'network',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectorVersion: 'string',
      configYaml: 'string',
      network: CreateManagedCollectorRequestSpecNetwork,
    };
  }

  validate() {
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedCollectorRequestTelemetry extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to deliver Collector self-monitoring logs and metrics to the specified customer SLS project. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the destination SLS project for customer self-monitoring logs and metrics. When delivery is enabled, use an existing and authorized project under the current account.
   * 
   * @example
   * collector-telemetry-example
   */
  project?: string;
  /**
   * @remarks
   * The region ID of the destination SLS project for self-monitoring. It must match the actual region of the specified project.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      project: 'project',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      project: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateManagedCollectorRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token. It is required for create and update requests that are not dry runs. The length must be 1 to 64 visible ASCII characters. Use the original value when retrying the same request, and use a new value for different configuration changes.
   * 
   * @example
   * collector-create-20261210-001
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform only a control plane dry run. Valid values:
   * - true: Returns only the dry run result without creating or updating the instance.
   * - false: Processes the actual changes.
   * Default value: false.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The name of the managed Collector instance.
   * 
   * @example
   * production-otel-collector
   */
  name?: string;
  /**
   * @remarks
   * The initial runtime version, complete native YAML, and customer network configuration of the instance.
   */
  spec?: CreateManagedCollectorRequestSpec;
  /**
   * @remarks
   * The configuration or result of delivering Collector self-monitoring logs and metrics to the customer Simple Log Service (SLS) project.
   */
  telemetry?: CreateManagedCollectorRequestTelemetry;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      dryRun: 'dryRun',
      name: 'name',
      spec: 'spec',
      telemetry: 'telemetry',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      name: 'string',
      spec: CreateManagedCollectorRequestSpec,
      telemetry: CreateManagedCollectorRequestTelemetry,
    };
  }

  validate() {
    if(this.spec && typeof (this.spec as any).validate === 'function') {
      (this.spec as any).validate();
    }
    if(this.telemetry && typeof (this.telemetry as any).validate === 'function') {
      (this.telemetry as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

