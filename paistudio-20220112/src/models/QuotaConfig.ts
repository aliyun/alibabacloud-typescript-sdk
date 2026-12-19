// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ACS } from "./Acs";
import { EniCacheConfig } from "./EniCacheConfig";
import { NonBlockingScheduleConfig } from "./NonBlockingScheduleConfig";
import { OversoldUsageConfig } from "./OversoldUsageConfig";
import { WorkspaceSpecs } from "./WorkspaceSpecs";
import { SandboxCacheConfig } from "./SandboxCacheConfig";
import { SelfQuotaPreemptionConfig } from "./SelfQuotaPreemptionConfig";
import { SubQuotaPreemptionConfig } from "./SubQuotaPreemptionConfig";
import { UserVpc } from "./UserVpc";


export class QuotaConfig extends $dara.Model {
  /**
   * @remarks
   * The ACS-related configuration.
   */
  ACS?: ACS;
  /**
   * @remarks
   * The cluster ID of the quota.
   * 
   * @example
   * ceeb3724255364***
   */
  clusterId?: string;
  /**
   * @remarks
   * The control plane cluster ID.
   * 
   * @example
   * ceeb3724255364***
   */
  controlPlaneClusterId?: string;
  /**
   * @remarks
   * The default GPU driver version of the resource quota.
   * 
   * @example
   * 470.199.02
   */
  defaultGPUDriver?: string;
  /**
   * @remarks
   * Specifies whether GPU sharing is enabled.
   */
  enableGPUShare?: boolean;
  /**
   * @remarks
   * Specifies whether sub-quota resources can be preempted.
   * 
   * @example
   * false
   */
  enablePreemptSubquotaWorkloads?: boolean;
  /**
   * @remarks
   * Specifies whether self-quota guaranteed resource preemption is enabled.
   */
  enableSelfQuotaPreemption?: boolean;
  /**
   * @remarks
   * Specifies whether sub-quota resources can be preempted.
   */
  enableSubQuotaPreemption?: boolean;
  /**
   * @remarks
   * The elastic network interface controller (NIC) cache configuration.
   */
  eniCacheConfig?: EniCacheConfig;
  /**
   * @remarks
   * Specifies whether the resource is encrypted.
   * 
   * @example
   * False
   */
  isEncryptedResource?: boolean;
  nodeBindingModes?: string[];
  nonBlockingScheduleConfig?: NonBlockingScheduleConfig;
  /**
   * @remarks
   * The oversold resource usage configuration.
   */
  oversoldUsageConfig?: OversoldUsageConfig;
  /**
   * @remarks
   * The resource specification templates.
   */
  resourceSpecs?: WorkspaceSpecs[];
  /**
   * @remarks
   * The sandbox cache configuration.
   */
  sandboxCacheConfig?: SandboxCacheConfig;
  /**
   * @remarks
   * The self-quota preemption configuration.
   */
  selfQuotaPreemptionConfig?: SelfQuotaPreemptionConfig;
  /**
   * @remarks
   * The sub-quota task preemption configuration.
   */
  subQuotaPreemptionConfig?: SubQuotaPreemptionConfig;
  /**
   * @remarks
   * The GPU driver versions supported by the resource quota.
   */
  supportGPUDrivers?: string[];
  /**
   * @remarks
   * Specifies whether RDMA is supported.
   * 
   * @example
   * false
   */
  supportRDMA?: boolean;
  /**
   * @remarks
   * The usage scenarios of the resource quota.
   * 
   * @example
   * Normal
   */
  useCase?: string;
  /**
   * @remarks
   * The user VPC information.
   */
  userVpc?: UserVpc;
  /**
   * @remarks
   * The workload types supported by the quota.
   */
  workloadTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      ACS: 'ACS',
      clusterId: 'ClusterId',
      controlPlaneClusterId: 'ControlPlaneClusterId',
      defaultGPUDriver: 'DefaultGPUDriver',
      enableGPUShare: 'EnableGPUShare',
      enablePreemptSubquotaWorkloads: 'EnablePreemptSubquotaWorkloads',
      enableSelfQuotaPreemption: 'EnableSelfQuotaPreemption',
      enableSubQuotaPreemption: 'EnableSubQuotaPreemption',
      eniCacheConfig: 'EniCacheConfig',
      isEncryptedResource: 'IsEncryptedResource',
      nodeBindingModes: 'NodeBindingModes',
      nonBlockingScheduleConfig: 'NonBlockingScheduleConfig',
      oversoldUsageConfig: 'OversoldUsageConfig',
      resourceSpecs: 'ResourceSpecs',
      sandboxCacheConfig: 'SandboxCacheConfig',
      selfQuotaPreemptionConfig: 'SelfQuotaPreemptionConfig',
      subQuotaPreemptionConfig: 'SubQuotaPreemptionConfig',
      supportGPUDrivers: 'SupportGPUDrivers',
      supportRDMA: 'SupportRDMA',
      useCase: 'UseCase',
      userVpc: 'UserVpc',
      workloadTypes: 'WorkloadTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ACS: ACS,
      clusterId: 'string',
      controlPlaneClusterId: 'string',
      defaultGPUDriver: 'string',
      enableGPUShare: 'boolean',
      enablePreemptSubquotaWorkloads: 'boolean',
      enableSelfQuotaPreemption: 'boolean',
      enableSubQuotaPreemption: 'boolean',
      eniCacheConfig: EniCacheConfig,
      isEncryptedResource: 'boolean',
      nodeBindingModes: { 'type': 'array', 'itemType': 'string' },
      nonBlockingScheduleConfig: NonBlockingScheduleConfig,
      oversoldUsageConfig: OversoldUsageConfig,
      resourceSpecs: { 'type': 'array', 'itemType': WorkspaceSpecs },
      sandboxCacheConfig: SandboxCacheConfig,
      selfQuotaPreemptionConfig: SelfQuotaPreemptionConfig,
      subQuotaPreemptionConfig: SubQuotaPreemptionConfig,
      supportGPUDrivers: { 'type': 'array', 'itemType': 'string' },
      supportRDMA: 'boolean',
      useCase: 'string',
      userVpc: UserVpc,
      workloadTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.ACS && typeof (this.ACS as any).validate === 'function') {
      (this.ACS as any).validate();
    }
    if(this.eniCacheConfig && typeof (this.eniCacheConfig as any).validate === 'function') {
      (this.eniCacheConfig as any).validate();
    }
    if(Array.isArray(this.nodeBindingModes)) {
      $dara.Model.validateArray(this.nodeBindingModes);
    }
    if(this.nonBlockingScheduleConfig && typeof (this.nonBlockingScheduleConfig as any).validate === 'function') {
      (this.nonBlockingScheduleConfig as any).validate();
    }
    if(this.oversoldUsageConfig && typeof (this.oversoldUsageConfig as any).validate === 'function') {
      (this.oversoldUsageConfig as any).validate();
    }
    if(Array.isArray(this.resourceSpecs)) {
      $dara.Model.validateArray(this.resourceSpecs);
    }
    if(this.sandboxCacheConfig && typeof (this.sandboxCacheConfig as any).validate === 'function') {
      (this.sandboxCacheConfig as any).validate();
    }
    if(this.selfQuotaPreemptionConfig && typeof (this.selfQuotaPreemptionConfig as any).validate === 'function') {
      (this.selfQuotaPreemptionConfig as any).validate();
    }
    if(this.subQuotaPreemptionConfig && typeof (this.subQuotaPreemptionConfig as any).validate === 'function') {
      (this.subQuotaPreemptionConfig as any).validate();
    }
    if(Array.isArray(this.supportGPUDrivers)) {
      $dara.Model.validateArray(this.supportGPUDrivers);
    }
    if(this.userVpc && typeof (this.userVpc as any).validate === 'function') {
      (this.userVpc as any).validate();
    }
    if(Array.isArray(this.workloadTypes)) {
      $dara.Model.validateArray(this.workloadTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

