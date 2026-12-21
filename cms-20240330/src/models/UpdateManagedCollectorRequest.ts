// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateManagedCollectorRequestTelemetry extends $dara.Model {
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
   * The region ID of the destination SLS project for self-monitoring. It must be consistent with the actual region of the specified project.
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

export class UpdateManagedCollectorRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token. It is required for create and update requests that are not dry runs. The length is 1 to 64 printable ASCII characters. Use the original value when retrying the same request, and use a new value for different configuration changes.
   * 
   * @example
   * collector-create-20261210-001
   */
  clientToken?: string;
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
   * The complete native YAML string used by this version of the Collector. The UTF-8 encoded size must not exceed 256 KiB. The OTLP receiver protocols must be consistent with the selected protocols. The trace pipeline can reference the platform-injected otlp_grpc or arms exporter.
   * 
   * @example
   * receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\nprocessors:\n  batch: {}\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp_grpc/arms]\n
   */
  configYaml?: string;
  /**
   * @remarks
   * Specifies whether to perform a control plane dry run only. A value of true returns only the dry run results without creating or updating the instance. A value of false accepts the actual changes. Default value: false.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The instance revision number for concurrency validation. Call GetManagedCollector to obtain the collector.revision value and pass it as is. If the revision does not match, the current update is not accepted.
   * 
   * @example
   * 1
   */
  expectedVersion?: number;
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
   * Specifies whether to restore the previous running configuration. If set to true, do not submit it together with new values for collectorVersion, configYaml, protocols, or tlsSecretRef. Default value: false.
   * 
   * @example
   * false
   */
  restorePrevious?: boolean;
  /**
   * @remarks
   * The configurations or results of delivering Collector self-monitoring logs and metrics to the customer\"s Simple Log Service (SLS) project.
   */
  telemetry?: UpdateManagedCollectorRequestTelemetry;
  /**
   * @remarks
   * The reference name of the authorized mutual TLS credentials for the OTLP receiver. Use a reference that can be resolved by the platform. Do not submit the certificate or private key content in this parameter.
   * 
   * @example
   * collector-tls
   */
  tlsSecretRef?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      collectorVersion: 'collectorVersion',
      configYaml: 'configYaml',
      dryRun: 'dryRun',
      expectedVersion: 'expectedVersion',
      protocols: 'protocols',
      restorePrevious: 'restorePrevious',
      telemetry: 'telemetry',
      tlsSecretRef: 'tlsSecretRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      collectorVersion: 'string',
      configYaml: 'string',
      dryRun: 'boolean',
      expectedVersion: 'number',
      protocols: { 'type': 'array', 'itemType': 'string' },
      restorePrevious: 'boolean',
      telemetry: UpdateManagedCollectorRequestTelemetry,
      tlsSecretRef: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.protocols)) {
      $dara.Model.validateArray(this.protocols);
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

