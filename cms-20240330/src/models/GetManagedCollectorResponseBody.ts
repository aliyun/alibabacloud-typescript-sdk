// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetManagedCollectorResponseBodyCollectorEndpoint extends $dara.Model {
  /**
   * @remarks
   * The private OTLP access address of the instance, which can be a private IP address or a domain name. The client uses this return value and the protocol ports in ports to connect. The actual address is subject to the instance return value.
   * 
   * @example
   * 10.0.1.10
   */
  host?: string;
  /**
   * @remarks
   * The mapping from enabled OTLP protocols to TCP port numbers. grpc corresponds to 4317, and http corresponds to 4318.
   * 
   * @example
   * {"grpc":4317,"http":4318}
   */
  ports?: { [key: string]: number };
  /**
   * @remarks
   * The server name used by the client to validate the receiver TLS certificate. It is used in conjunction with the private access address.
   * 
   * @example
   * collector.example.com
   */
  tlsServerName?: string;
  static names(): { [key: string]: string } {
    return {
      host: 'host',
      ports: 'ports',
      tlsServerName: 'tlsServerName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      host: 'string',
      ports: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      tlsServerName: 'string',
    };
  }

  validate() {
    if(this.ports) {
      $dara.Model.validateMap(this.ports);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetManagedCollectorResponseBodyCollectorLastChange extends $dara.Model {
  /**
   * @remarks
   * The reason for the result or the desensitized diagnostic information. This parameter can be empty if there is no diagnostic reason.
   * 
   * @example
   * ConfigurationRestored
   */
  reason?: string;
  /**
   * @remarks
   * The result of the latest runtime configuration change. Valid values: Pending, Succeeded, and Failed. If the instance has rolled back to the previous version and continues to run, the result of the failed change remains Failed.
   * 
   * @example
   * Succeeded
   */
  result?: string;
  /**
   * @remarks
   * The instance revision number, which indicates the instance change revision accepted by the control plane. Pass the current value obtained from the query to expectedVersion during an update.
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      reason: 'reason',
      result: 'result',
      revision: 'revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reason: 'string',
      result: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetManagedCollectorResponseBodyCollectorNetwork extends $dara.Model {
  /**
   * @remarks
   * The enabled OTLP receiving protocols. The collection can include grpc and http, which correspond to ports 4317 and 4318 respectively.
   * 
   * @example
   * ["grpc", "http"]
   */
  protocols?: string[];
  /**
   * @remarks
   * The resource specifications for running the collector. Currently, standard is supported. If omitted, the platform standard specifications are used.
   * 
   * @example
   * standard
   */
  resourceProfile?: string;
  /**
   * @remarks
   * The ID of the security group in the customer VPC. The security group must belong to the specified VPC and have corresponding network rules configured based on the receiving protocols and access sources.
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
   * The ID of the vSwitch in the customer VPC, which is used to allocate the ENI address for accessing the customer network. The vSwitch must belong to the specified VPC.
   * 
   * @example
   * vsw-uf6abcdefghijklmnopqr
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the customer VPC. The VPC must be the same as the vSwitch and security group, and the region must be the same as the instance region.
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

export class GetManagedCollectorResponseBodyCollectorTelemetryLogs extends $dara.Model {
  /**
   * @remarks
   * The self-monitoring delivery status. Valid values: Disabled, Pending, Active, and Failed. The latest successful delivery time is separately indicated by lastDeliveredAt.
   * 
   * @example
   * Active
   */
  deliveryStatus?: string;
  /**
   * @remarks
   * The time when data was last successfully delivered, in UTC ISO 8601 format, such as 2026-12-10T02:00:00Z. This parameter can be empty if no successful delivery has been observed.
   * 
   * @example
   * 2026-12-10T02:00:00Z
   */
  lastDeliveredAt?: string;
  /**
   * @remarks
   * The desensitized reason why the self-monitoring delivery has not succeeded or failed. This parameter can be empty during normal delivery.
   * 
   * @example
   * WaitingForLogSample
   */
  reason?: string;
  /**
   * @remarks
   * The name of the target storage maintained by the platform in the specified customer project. The storage is a Logstore for logs and a Metricstore for metrics. The actual return value prevails.
   * 
   * @example
   * managed-collector-logs-0123456789abcdef
   */
  store?: string;
  static names(): { [key: string]: string } {
    return {
      deliveryStatus: 'deliveryStatus',
      lastDeliveredAt: 'lastDeliveredAt',
      reason: 'reason',
      store: 'store',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deliveryStatus: 'string',
      lastDeliveredAt: 'string',
      reason: 'string',
      store: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetManagedCollectorResponseBodyCollectorTelemetryMetrics extends $dara.Model {
  /**
   * @remarks
   * The self-monitoring delivery status. Valid values: Disabled, Pending, Active, and Failed. The latest successful delivery time is separately indicated by lastDeliveredAt.
   * 
   * @example
   * Active
   */
  deliveryStatus?: string;
  /**
   * @remarks
   * The time when data was last successfully delivered, in UTC ISO 8601 format, such as 2026-12-10T02:00:00Z. This parameter can be empty if no successful delivery has been observed.
   * 
   * @example
   * 2026-12-10T02:00:00Z
   */
  lastDeliveredAt?: string;
  /**
   * @remarks
   * The desensitized reason why the self-monitoring delivery has not succeeded or failed. This parameter can be empty during normal delivery.
   * 
   * @example
   * WaitingForLogSample
   */
  reason?: string;
  /**
   * @remarks
   * The name of the target storage maintained by the platform in the specified customer project. The storage is a Logstore for logs and a Metricstore for metrics. The actual return value prevails.
   * 
   * @example
   * managed-collector-logs-0123456789abcdef
   */
  store?: string;
  static names(): { [key: string]: string } {
    return {
      deliveryStatus: 'deliveryStatus',
      lastDeliveredAt: 'lastDeliveredAt',
      reason: 'reason',
      store: 'store',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deliveryStatus: 'string',
      lastDeliveredAt: 'string',
      reason: 'string',
      store: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetManagedCollectorResponseBodyCollectorTelemetry extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to deliver collector self-monitoring logs and metrics to the specified customer Simple Log Service project. A value of true indicates that the delivery is enabled. A value of false indicates that the delivery is disabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The target storage, status, success time, and diagnostic reason for self-monitoring log delivery.
   */
  logs?: GetManagedCollectorResponseBodyCollectorTelemetryLogs;
  /**
   * @remarks
   * The target storage, status, success time, and diagnostic reason for self-monitoring metrics delivery.
   */
  metrics?: GetManagedCollectorResponseBodyCollectorTelemetryMetrics;
  /**
   * @remarks
   * The name of the target Simple Log Service project for customer self-monitoring logs and metrics. When delivery is enabled, use an existing and authorized project under the current account.
   * 
   * @example
   * collector-telemetry-example
   */
  project?: string;
  /**
   * @remarks
   * The region ID of the target Simple Log Service project for self-monitoring. The region ID must be the same as the actual region of the specified project.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      logs: 'logs',
      metrics: 'metrics',
      project: 'project',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      logs: GetManagedCollectorResponseBodyCollectorTelemetryLogs,
      metrics: GetManagedCollectorResponseBodyCollectorTelemetryMetrics,
      project: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(this.logs && typeof (this.logs as any).validate === 'function') {
      (this.logs as any).validate();
    }
    if(this.metrics && typeof (this.metrics as any).validate === 'function') {
      (this.metrics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetManagedCollectorResponseBodyCollector extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the current effective configuration references and enables the platform ARMS trace exporter. A value of true indicates that the exporter is enabled. A value of false indicates that the exporter is disabled. This value does not indicate that the target workspace has successfully received and stored the data.
   * 
   * @example
   * true
   */
  armsExportEnabled?: boolean;
  /**
   * @remarks
   * The instance identity of the managed collector. This value is returned by the create operation. Use the same instance identity for query, update, and delete operations.
   * 
   * @example
   * mc-0123456789abcdef0123456789abcdef
   */
  collectorId?: string;
  /**
   * @remarks
   * The open-source version number of the collector. Valid values are returned by ListManagedCollectorRuntimeVersions in the current region. When switching versions, submit the complete configYaml that matches the target version at the same time.
   * 
   * @example
   * 0.165.0
   */
  collectorVersion?: string;
  /**
   * @remarks
   * The effective native YAML of the customer. This is returned only by GetManagedCollector when includeConfig is set to true and an effective configuration exists. List queries do not return the configuration content.
   * 
   * @example
   * receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\nprocessors:\n  batch: {}\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp_grpc/arms]\n
   */
  configYaml?: string;
  /**
   * @remarks
   * The private access address, protocol ports, and TLS server name provided by the instance to the customer VPC.
   */
  endpoint?: GetManagedCollectorResponseBodyCollectorEndpoint;
  /**
   * @remarks
   * The accepted revision, processing result, and desensitized reason of the latest runtime configuration change.
   */
  lastChange?: GetManagedCollectorResponseBodyCollectorLastChange;
  /**
   * @remarks
   * The name of the managed collector instance.
   * 
   * @example
   * production-otel-collector
   */
  name?: string;
  /**
   * @remarks
   * The customer VPC, vSwitch, security group, OTLP receiving protocols, and TLS credential references used by the instance.
   */
  network?: GetManagedCollectorResponseBodyCollectorNetwork;
  /**
   * @remarks
   * The Alibaba Cloud region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The instance revision number, which indicates the instance change revision accepted by the control plane. Pass the current value obtained from the query to expectedVersion during an update.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * The instance status. Valid values: Creating, Running, Updating, Failed, Deleting, and Deleted. The status after an operation is accepted does not indicate that the asynchronous deployment or cleanup is complete.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The configuration or result of delivering collector self-monitoring logs and metrics to the customer Simple Log Service project.
   */
  telemetry?: GetManagedCollectorResponseBodyCollectorTelemetry;
  /**
   * @remarks
   * The ID of the customer VPC. The VPC must be the same as the vSwitch and security group, and the region must be the same as the instance region.
   * 
   * @example
   * vpc-uf6abcdefghijklmnopqr
   */
  vpcId?: string;
  /**
   * @remarks
   * The name of the workspace. The workspace must exist in the current account and the requested region. Set this parameter to default to use the default workspace.
   * 
   * @example
   * default
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      armsExportEnabled: 'armsExportEnabled',
      collectorId: 'collectorId',
      collectorVersion: 'collectorVersion',
      configYaml: 'configYaml',
      endpoint: 'endpoint',
      lastChange: 'lastChange',
      name: 'name',
      network: 'network',
      regionId: 'regionId',
      revision: 'revision',
      status: 'status',
      telemetry: 'telemetry',
      vpcId: 'vpcId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      armsExportEnabled: 'boolean',
      collectorId: 'string',
      collectorVersion: 'string',
      configYaml: 'string',
      endpoint: GetManagedCollectorResponseBodyCollectorEndpoint,
      lastChange: GetManagedCollectorResponseBodyCollectorLastChange,
      name: 'string',
      network: GetManagedCollectorResponseBodyCollectorNetwork,
      regionId: 'string',
      revision: 'number',
      status: 'string',
      telemetry: GetManagedCollectorResponseBodyCollectorTelemetry,
      vpcId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.endpoint && typeof (this.endpoint as any).validate === 'function') {
      (this.endpoint as any).validate();
    }
    if(this.lastChange && typeof (this.lastChange as any).validate === 'function') {
      (this.lastChange as any).validate();
    }
    if(this.network && typeof (this.network as any).validate === 'function') {
      (this.network as any).validate();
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

export class GetManagedCollectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * The running status, effective configuration, and private network access information of the specified instance.
   */
  collector?: GetManagedCollectorResponseBodyCollector;
  /**
   * @remarks
   * The unique identifier of the request, which is used to locate server-side requests and troubleshoot issues.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      collector: 'collector',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collector: GetManagedCollectorResponseBodyCollector,
      requestId: 'string',
    };
  }

  validate() {
    if(this.collector && typeof (this.collector as any).validate === 'function') {
      (this.collector as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

