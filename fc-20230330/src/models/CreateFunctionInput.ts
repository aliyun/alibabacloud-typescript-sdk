// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { InputCodeLocation } from "./InputCodeLocation";
import { CustomContainerConfig } from "./CustomContainerConfig";
import { CustomDNS } from "./CustomDns";
import { CustomRuntimeConfig } from "./CustomRuntimeConfig";
import { GPUConfig } from "./Gpuconfig";
import { InstanceLifecycleConfig } from "./InstanceLifecycleConfig";
import { JuiceFsConfig } from "./JuiceFsConfig";
import { LogConfig } from "./LogConfig";
import { MicroSandboxConfig } from "./MicroSandboxConfig";
import { NASConfig } from "./Nasconfig";
import { OSSMountConfig } from "./OssmountConfig";
import { PolarFsConfig } from "./PolarFsConfig";
import { SecurityGuardConfig } from "./SecurityGuardConfig";
import { Tag } from "./Tag";
import { TracingConfig } from "./TracingConfig";
import { VPCConfig } from "./Vpcconfig";


export class CreateFunctionInput extends $dara.Model {
  /**
   * @remarks
   * The function code ZIP package. Specify either code or customContainerConfig.
   */
  code?: InputCodeLocation;
  /**
   * @remarks
   * The CPU specification of the function, in vCPUs. The value must be a multiple of 0.05 vCPU. Minimum value: 0.05. Maximum value: 16. The ratio of CPU to memorySize (in GB) must be between 1:1 and 1:4.
   * 
   * @example
   * 1
   */
  cpu?: number;
  /**
   * @remarks
   * The configuration for the custom container runtime. After successful configuration, the function can use a custom container image for execution. Specify either code or customContainerConfig.
   */
  customContainerConfig?: CustomContainerConfig;
  /**
   * @remarks
   * The custom DNS configuration.
   */
  customDNS?: CustomDNS;
  /**
   * @remarks
   * The custom runtime configuration.
   */
  customRuntimeConfig?: CustomRuntimeConfig;
  /**
   * @remarks
   * The description of the function.
   * 
   * @example
   * my function
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to disable STS token injection. Valid values:
   * - None: Injects tokens into both environment variables and requests.
   * - Env: Does not inject tokens into environment variables.
   * - Request: Does not inject tokens into requests, including context and headers.
   * - All: Does not inject tokens into either environment variables or requests.
   * 
   * @example
   * Env
   */
  disableInjectCredentials?: string;
  /**
   * @remarks
   * Specifies whether to disable the creation of on-demand instances. After this feature is enabled, on-demand instances are not created, and only provisioned instances can be used.
   * 
   * @deprecated
   */
  disableOndemand?: boolean;
  /**
   * @remarks
   * The disk specification of the function, in MB. Valid values: 512 and 10240.
   * 
   * @example
   * 512
   */
  diskSize?: number;
  /**
   * @remarks
   * Specifies whether to allow provisioned instances of GPU functions to remain long-running. When this feature is enabled, STS tokens are not injected into the created function instances.
   * 
   * @deprecated
   */
  enableLongLiving?: boolean;
  /**
   * @remarks
   * The environment variables of the function. You can access the configured environment variables in the runtime environment.
   */
  environmentVariables?: { [key: string]: string };
  /**
   * @remarks
   * The name of the function. The name can contain only letters, digits, underscores (_), and hyphens (-). It cannot start with a digit or a hyphen (-). The name must be 1 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * my-function-1
   */
  functionName?: string;
  /**
   * @remarks
   * The GPU configuration of the function.
   */
  gpuConfig?: GPUConfig;
  /**
   * @remarks
   * The function entry point. The specific format depends on the runtime.
   * 
   * This parameter is required.
   * 
   * @example
   * index.handler
   */
  handler?: string;
  /**
   * @remarks
   * The idle timeout before an instance is released.
   * 
   * @example
   * 100
   */
  idleTimeout?: number;
  /**
   * @remarks
   * The maximum concurrency of the instance.
   * 
   * @example
   * 1
   */
  instanceConcurrency?: number;
  /**
   * @remarks
   * The instance isolation mode.
   * 
   * @example
   * SHARE
   */
  instanceIsolationMode?: string;
  /**
   * @remarks
   * The instance lifecycle hook configuration.
   */
  instanceLifecycleConfig?: InstanceLifecycleConfig;
  /**
   * @remarks
   * Specifies whether to allow the function to access the Internet. Default value: true.
   * 
   * @example
   * true
   */
  internetAccess?: boolean;
  /**
   * @remarks
   * The JuiceFS mount configuration.
   */
  juiceFsConfig?: JuiceFsConfig;
  /**
   * @remarks
   * The list of layers. Multiple layers are merged in descending order of array index. The content of a layer with a smaller index overwrites files with the same name in layers with larger indexes.
   */
  layers?: string[];
  /**
   * @remarks
   * The log configuration. Logs generated by the function are written to the configured Logstore.
   */
  logConfig?: LogConfig;
  /**
   * @remarks
   * The memory specification of the function, in MB. The value must be a multiple of 64 MB. Minimum value: 128 MB. Maximum value: 32 GB. The ratio of CPU to memorySize (in GB) must be between 1:1 and 1:4. Memory specifications vary based on the function instance type.
   * 
   * @example
   * 512
   */
  memorySize?: number;
  /**
   * @remarks
   * The MicroSandbox configuration.
   */
  microSandboxConfig?: MicroSandboxConfig;
  /**
   * @remarks
   * The NAS configuration. After this parameter is configured, the function can access the specified NAS resources.
   */
  nasConfig?: NASConfig;
  /**
   * @remarks
   * The OSS mount configuration.
   */
  ossMountConfig?: OSSMountConfig;
  /**
   * @remarks
   * The PolarFS configuration. After this parameter is configured, the function can access the specified PolarFS resources.
   */
  polarFsConfig?: PolarFsConfig;
  /**
   * @remarks
   * The ID of the resource group to which the function belongs.
   * 
   * @example
   * rg-a1b2c3d4e5f6g7h
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The RAM role authorized by the user for Function Compute. After this role is configured, Function Compute assumes the role to generate temporary access credentials. The function can use the temporary access credentials of this role to access specified Alibaba Cloud services, such as OSS and Tablestore.
   * 
   * @example
   * acs:ram::188077086902****:role/fc-test
   */
  role?: string;
  /**
   * @remarks
   * The runtime environment of the function. Supported runtime environments include nodejs12, nodejs14, nodejs16, nodejs18, nodejs20, go1, python3, python3.9, python3.10, python3.12, java8, java11, php7.2, dotnetcore3.1, custom, custom.debian10, custom.debian11, custom.debian12, and custom-container.
   * 
   * This parameter is required.
   * 
   * @example
   * python3.10
   */
  runtime?: string;
  /**
   * @remarks
   * The function Server Guard configuration.
   */
  securityGuardConfig?: SecurityGuardConfig;
  /**
   * @remarks
   * The session affinity policy for Function Compute invocation requests. To implement request affinity for the MCP SSE protocol, set this parameter to MCP_SSE. To use cookie affinity, set this parameter to GENERATED_COOKIE. To use header affinity, set this parameter to HEADER_FIELD. If this parameter is not set or is set to NONE, no affinity is applied, and requests are routed based on the default scheduling policy of Function Compute.
   * 
   * @example
   * MCP_SSE
   */
  sessionAffinity?: string;
  /**
   * @remarks
   * The session affinity configuration. When a sessionAffinity type is set, you must configure the corresponding affinity settings. For MCP_SSE affinity, specify the MCPSSESessionAffinityConfig configuration. For cookie affinity, specify the CookieSessionAffinityConfig configuration. For header field affinity, specify the HeaderFieldSessionAffinityConfig configuration.
   * 
   * @example
   * {\"sseEndpointPath\":\"/sse\", \"sessionConcurrencyPerInstance\":20}
   */
  sessionAffinityConfig?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: Tag[];
  /**
   * @remarks
   * The timeout period for function execution, in seconds. Minimum value: 1. Maximum value: 86400. Default value: 3. If the execution exceeds this period, the function is terminated.
   * 
   * @example
   * 60
   */
  timeout?: number;
  /**
   * @remarks
   * The Tracing Analysis configuration. After Function Compute is integrated with Tracing Analysis, you can record the time consumed by requests in Function Compute, view the cold start time of functions, and record the time consumed within functions.
   */
  tracingConfig?: TracingConfig;
  /**
   * @remarks
   * The VPC configuration. After this parameter is configured, the function can access the specified VPC resources.
   */
  vpcConfig?: VPCConfig;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      cpu: 'cpu',
      customContainerConfig: 'customContainerConfig',
      customDNS: 'customDNS',
      customRuntimeConfig: 'customRuntimeConfig',
      description: 'description',
      disableInjectCredentials: 'disableInjectCredentials',
      disableOndemand: 'disableOndemand',
      diskSize: 'diskSize',
      enableLongLiving: 'enableLongLiving',
      environmentVariables: 'environmentVariables',
      functionName: 'functionName',
      gpuConfig: 'gpuConfig',
      handler: 'handler',
      idleTimeout: 'idleTimeout',
      instanceConcurrency: 'instanceConcurrency',
      instanceIsolationMode: 'instanceIsolationMode',
      instanceLifecycleConfig: 'instanceLifecycleConfig',
      internetAccess: 'internetAccess',
      juiceFsConfig: 'juiceFsConfig',
      layers: 'layers',
      logConfig: 'logConfig',
      memorySize: 'memorySize',
      microSandboxConfig: 'microSandboxConfig',
      nasConfig: 'nasConfig',
      ossMountConfig: 'ossMountConfig',
      polarFsConfig: 'polarFsConfig',
      resourceGroupId: 'resourceGroupId',
      role: 'role',
      runtime: 'runtime',
      securityGuardConfig: 'securityGuardConfig',
      sessionAffinity: 'sessionAffinity',
      sessionAffinityConfig: 'sessionAffinityConfig',
      tags: 'tags',
      timeout: 'timeout',
      tracingConfig: 'tracingConfig',
      vpcConfig: 'vpcConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: InputCodeLocation,
      cpu: 'number',
      customContainerConfig: CustomContainerConfig,
      customDNS: CustomDNS,
      customRuntimeConfig: CustomRuntimeConfig,
      description: 'string',
      disableInjectCredentials: 'string',
      disableOndemand: 'boolean',
      diskSize: 'number',
      enableLongLiving: 'boolean',
      environmentVariables: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      functionName: 'string',
      gpuConfig: GPUConfig,
      handler: 'string',
      idleTimeout: 'number',
      instanceConcurrency: 'number',
      instanceIsolationMode: 'string',
      instanceLifecycleConfig: InstanceLifecycleConfig,
      internetAccess: 'boolean',
      juiceFsConfig: JuiceFsConfig,
      layers: { 'type': 'array', 'itemType': 'string' },
      logConfig: LogConfig,
      memorySize: 'number',
      microSandboxConfig: MicroSandboxConfig,
      nasConfig: NASConfig,
      ossMountConfig: OSSMountConfig,
      polarFsConfig: PolarFsConfig,
      resourceGroupId: 'string',
      role: 'string',
      runtime: 'string',
      securityGuardConfig: SecurityGuardConfig,
      sessionAffinity: 'string',
      sessionAffinityConfig: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
      timeout: 'number',
      tracingConfig: TracingConfig,
      vpcConfig: VPCConfig,
    };
  }

  validate() {
    if(this.code && typeof (this.code as any).validate === 'function') {
      (this.code as any).validate();
    }
    if(this.customContainerConfig && typeof (this.customContainerConfig as any).validate === 'function') {
      (this.customContainerConfig as any).validate();
    }
    if(this.customDNS && typeof (this.customDNS as any).validate === 'function') {
      (this.customDNS as any).validate();
    }
    if(this.customRuntimeConfig && typeof (this.customRuntimeConfig as any).validate === 'function') {
      (this.customRuntimeConfig as any).validate();
    }
    if(this.environmentVariables) {
      $dara.Model.validateMap(this.environmentVariables);
    }
    if(this.gpuConfig && typeof (this.gpuConfig as any).validate === 'function') {
      (this.gpuConfig as any).validate();
    }
    if(this.instanceLifecycleConfig && typeof (this.instanceLifecycleConfig as any).validate === 'function') {
      (this.instanceLifecycleConfig as any).validate();
    }
    if(this.juiceFsConfig && typeof (this.juiceFsConfig as any).validate === 'function') {
      (this.juiceFsConfig as any).validate();
    }
    if(Array.isArray(this.layers)) {
      $dara.Model.validateArray(this.layers);
    }
    if(this.logConfig && typeof (this.logConfig as any).validate === 'function') {
      (this.logConfig as any).validate();
    }
    if(this.microSandboxConfig && typeof (this.microSandboxConfig as any).validate === 'function') {
      (this.microSandboxConfig as any).validate();
    }
    if(this.nasConfig && typeof (this.nasConfig as any).validate === 'function') {
      (this.nasConfig as any).validate();
    }
    if(this.ossMountConfig && typeof (this.ossMountConfig as any).validate === 'function') {
      (this.ossMountConfig as any).validate();
    }
    if(this.polarFsConfig && typeof (this.polarFsConfig as any).validate === 'function') {
      (this.polarFsConfig as any).validate();
    }
    if(this.securityGuardConfig && typeof (this.securityGuardConfig as any).validate === 'function') {
      (this.securityGuardConfig as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(this.tracingConfig && typeof (this.tracingConfig as any).validate === 'function') {
      (this.tracingConfig as any).validate();
    }
    if(this.vpcConfig && typeof (this.vpcConfig as any).validate === 'function') {
      (this.vpcConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

