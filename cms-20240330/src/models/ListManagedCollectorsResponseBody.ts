// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListManagedCollectorsResponseBodyItemsEndpoint extends $dara.Model {
  /**
   * @remarks
   * The private OTLP access address of the instance, which can be a private IP address or a domain name. The client uses this value and the protocol ports in ports to establish a connection. The actual address is subject to the value returned by the instance.
   * 
   * @example
   * 10.0.1.10
   */
  host?: string;
  /**
   * @remarks
   * The mapping from enabled OTLP protocols to TCP port numbers. The grpc protocol corresponds to port 4317, and the http protocol corresponds to port 4318.
   * 
   * @example
   * {"grpc":4317,"http":4318}
   */
  ports?: { [key: string]: number };
  /**
   * @remarks
   * The server name used by the client to validate the TLS certificate of the receiver. This is used in conjunction with the private access address.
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

export class ListManagedCollectorsResponseBodyItemsLastChange extends $dara.Model {
  /**
   * @remarks
   * The reason for the result or the desensitized diagnostic information. This field can be empty if no diagnostic reason is available.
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
   * The instance revision number, which indicates the revision of instance changes accepted by the control plane. When updating the instance, pass the current value obtained from a query to expectedVersion.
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

export class ListManagedCollectorsResponseBodyItemsNetwork extends $dara.Model {
  /**
   * @remarks
   * The set of enabled OTLP receiving protocols. Valid values include grpc and http, which correspond to ports 4317 and 4318, respectively.
   * 
   * @example
   * ["grpc", "http"]
   */
  protocols?: string[];
  /**
   * @remarks
   * The resource profile for running the Collector. Currently, only standard is supported. If omitted, the platform standard profile is used.
   * 
   * @example
   * standard
   */
  resourceProfile?: string;
  /**
   * @remarks
   * The ID of the security group in the customer VPC. It must belong to the specified vpcId and have appropriate network rules configured based on the receiving protocols and access sources.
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
   * The ID of the vSwitch in the customer VPC. This vSwitch is used to allocate network interface addresses for accessing the customer network. It must belong to the specified vpcId.
   * 
   * @example
   * vsw-uf6abcdefghijklmnopqr
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC). The VPC must be the same as the VPC to which the vSwitch and security group belong, and the region must be the same as the region of the instance.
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

export class ListManagedCollectorsResponseBodyItemsTelemetryLogs extends $dara.Model {
  /**
   * @remarks
   * The self-monitoring delivery status. Valid values: Disabled, Pending, Active, and Failed. The time of the latest successful delivery is separately indicated by lastDeliveredAt.
   * 
   * @example
   * Active
   */
  deliveryStatus?: string;
  /**
   * @remarks
   * The time when data was last successfully delivered, in UTC ISO 8601 format, such as 2026-12-10T02:00:00Z. This field can be empty if no successful delivery has been observed.
   * 
   * @example
   * 2026-12-10T02:00:00Z
   */
  lastDeliveredAt?: string;
  /**
   * @remarks
   * The desensitized reason why self-monitoring delivery has not succeeded or failed. This field can be empty during normal delivery.
   * 
   * @example
   * WaitingForLogSample
   */
  reason?: string;
  /**
   * @remarks
   * The name of the target store maintained by the platform in the specified customer project. The store is a Logstore for logs and a MetricStore for metrics. The actual value returned prevails.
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

export class ListManagedCollectorsResponseBodyItemsTelemetryMetrics extends $dara.Model {
  /**
   * @remarks
   * The self-monitoring delivery status. Valid values: Disabled, Pending, Active, and Failed. The time of the latest successful delivery is separately indicated by lastDeliveredAt.
   * 
   * @example
   * Active
   */
  deliveryStatus?: string;
  /**
   * @remarks
   * The time when data was last successfully delivered, in UTC ISO 8601 format, such as 2026-12-10T02:00:00Z. This field can be empty if no successful delivery has been observed.
   * 
   * @example
   * 2026-12-10T02:00:00Z
   */
  lastDeliveredAt?: string;
  /**
   * @remarks
   * The desensitized reason why self-monitoring delivery has not succeeded or failed. This field can be empty during normal delivery.
   * 
   * @example
   * WaitingForLogSample
   */
  reason?: string;
  /**
   * @remarks
   * The name of the target store maintained by the platform in the specified customer project. The store is a Logstore for logs and a MetricStore for metrics. The actual value returned prevails.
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

export class ListManagedCollectorsResponseBodyItemsTelemetry extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to deliver Collector self-monitoring logs and metrics to the specified customer SLS project. A value of true indicates that the delivery is enabled. A value of false indicates that the delivery is disabled.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * The target storage, status, success time, and diagnostic reason for self-monitoring log delivery.
   */
  logs?: ListManagedCollectorsResponseBodyItemsTelemetryLogs;
  /**
   * @remarks
   * The target storage, status, success time, and diagnostic reason for the delivery of monitoring metrics for self-monitoring.
   */
  metrics?: ListManagedCollectorsResponseBodyItemsTelemetryMetrics;
  /**
   * @remarks
   * The name of the target SLS project for customer self-monitoring logs and metrics. When delivery is enabled, use an existing and authorized project under the current account.
   * 
   * @example
   * collector-telemetry-example
   */
  project?: string;
  /**
   * @remarks
   * The region ID of the target SLS project for self-monitoring. This must match the actual region of the specified project.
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
      logs: ListManagedCollectorsResponseBodyItemsTelemetryLogs,
      metrics: ListManagedCollectorsResponseBodyItemsTelemetryMetrics,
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

export class ListManagedCollectorsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the current active configuration references and enables the platform ARMS trace exporter. A value of true indicates that the exporter is enabled. A value of false indicates that the exporter is disabled. This value does not indicate whether the target workspace has successfully received and stored the data.
   * 
   * @example
   * true
   */
  armsExportEnabled?: boolean;
  /**
   * @remarks
   * The identity of the managed Collector instance. This value is returned by the create operation. Use the same instance identity for query, update, and delete operations.
   * 
   * @example
   * mc-0123456789abcdef0123456789abcdef
   */
  collectorId?: string;
  /**
   * @remarks
   * The open-source version number of the Collector. Valid values are returned by the ListManagedCollectorRuntimeVersions operation in the current region. When switching versions, submit the complete configYaml that matches the target version at the same time.
   * 
   * @example
   * 0.165.0
   */
  collectorVersion?: string;
  /**
   * @remarks
   * The active native YAML configuration provided by the customer. This is returned only by the GetManagedCollector operation when includeConfig is set to true and an active configuration exists. List queries do not return the configuration content.
   * 
   * @example
   * receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\nprocessors:\n  batch: {}\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp_grpc/arms]\n
   */
  configYaml?: string;
  /**
   * @remarks
   * The private access address, protocol ports, and TLS server name provided by the instance to the customer VPC.
   */
  endpoint?: ListManagedCollectorsResponseBodyItemsEndpoint;
  /**
   * @remarks
   * The accepted revision, processing result, and desensitized reason for the latest runtime configuration change.
   */
  lastChange?: ListManagedCollectorsResponseBodyItemsLastChange;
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
   * The customer VPC, vSwitch, security group, OTLP receiving protocols, and TLS credential references used by the instance.
   */
  network?: ListManagedCollectorsResponseBodyItemsNetwork;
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
   * The instance revision number, which indicates the revision of instance changes accepted by the control plane. When updating the instance, pass the current value obtained from a query to expectedVersion.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * Instance status of the instance. Valid values: Creating, Running, Updating, Failed, Deleting, and Deleted. Instance status after an operation is accepted does not indicate that the asynchronous deployment or cleanup is complete.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The configuration or result of delivering Collector self-monitoring logs and metrics to the customer Simple Log Service (SLS) project.
   */
  telemetry?: ListManagedCollectorsResponseBodyItemsTelemetry;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC). The VPC must be the same as the VPC to which the vSwitch and security group belong, and the region must be the same as the region of the instance.
   * 
   * @example
   * vpc-uf6abcdefghijklmnopqr
   */
  vpcId?: string;
  /**
   * @remarks
   * The name of the workspace. The workspace must exist in the current account and the requested region. To use the default workspace, set this parameter to default.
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
      endpoint: ListManagedCollectorsResponseBodyItemsEndpoint,
      lastChange: ListManagedCollectorsResponseBodyItemsLastChange,
      name: 'string',
      network: ListManagedCollectorsResponseBodyItemsNetwork,
      regionId: 'string',
      revision: 'number',
      status: 'string',
      telemetry: ListManagedCollectorsResponseBodyItemsTelemetry,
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

export class ListManagedCollectorsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results on the current page. To query the next page, use the nextToken value in the response.
   */
  items?: ListManagedCollectorsResponseBodyItems[];
  /**
   * @remarks
   * The actual page size used. If omitted or set to 0, the default value 20 is used. The maximum value is 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Do not specify this parameter in the first request. For subsequent requests, use the nextToken value returned from the previous response. Make sure that the account, region, workspace, and filter conditions remain the same. An empty response indicates that no more pages exist. The example only demonstrates the encoding format. Do not manually construct the token for actual requests.
   * 
   * @example
   * MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDptYy0wMTIzNDU2Nzg5YWJjZGVmMDEyMzQ1Njc4OWFiY2RlZg
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request. This ID is used to locate server-side requests and troubleshoot issues.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListManagedCollectorsResponseBodyItems },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

