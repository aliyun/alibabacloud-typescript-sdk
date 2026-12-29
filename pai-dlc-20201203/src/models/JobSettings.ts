// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { UserVpc } from "./UserVpc";
import { DataJuicerConfig } from "./DataJuicerConfig";
import { ModelConfig } from "./ModelConfig";


export class JobSettingsPerfTracker extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable PerfTracker performance collection. A value of true indicates that the collection is enabled, and a value of false indicates that the collection is disabled. Default value: false. If the collection is enabled but no collection policy is configured, you can manually trigger the collection during job execution.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The training step at which performance collection ends, excluding this step. The value must be greater than the actual start step of the collection. This parameter is not required in continuous collection mode.
   * 
   * @example
   * 13
   */
  endStep?: number;
  /**
   * @remarks
   * The additional startup parameters for PerfTracker. Separate multiple parameters with spaces. You can use this parameter to specify the rank for collection, continuous collection mode, and more. You cannot use this parameter to repeatedly specify the start and end steps for collection.
   * 
   * @example
   * --rank=0
   */
  params?: string;
  /**
   * @remarks
   * The training step at which performance collection starts, including this step. The value must be an integer greater than or equal to 1. If this parameter is set to 1, the collection actually starts from step 2.
   * 
   * @example
   * 8
   */
  startStep?: number;
  static names(): { [key: string]: string } {
    return {
      enabled: 'Enabled',
      endStep: 'EndStep',
      params: 'Params',
      startStep: 'StartStep',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      endStep: 'number',
      params: 'string',
      startStep: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class JobSettings extends $dara.Model {
  /**
   * @remarks
   * The additional advanced parameter settings.
   * 
   * @example
   * {"vm.max_map_count":"262144"}
   */
  advancedSettings?: { [key: string]: any };
  /**
   * @remarks
   * Specifies whether to mount all RDMA network interface controllers (NICs).
   * 
   * @example
   * false
   */
  allocateAllRDMADevices?: boolean;
  /**
   * @remarks
   * Specifies whether to allow the job to be scheduled to nodes that are marked as unschedulable or included in the workspace blacklist. When enabled, node status checks are skipped and the corresponding bypass configurations are applied.
   * 
   * @example
   * false
   */
  allowUnschedulableNodes?: boolean;
  /**
   * @remarks
   * The ID of the business user associated with the job.
   * 
   * @example
   * 16****
   */
  businessUserId?: string;
  /**
   * @remarks
   * The caller.
   * 
   * @example
   * SilkFlow
   */
  caller?: string;
  /**
   * @remarks
   * The cross-account VPC configuration. Currently, only one VPC is allowed.
   * 
   * @example
   * [
   *   {
   *     "VpcId": "vpc-xxx",
   *     "SwitchId": "vsw-xxx",
   *     "SecurityGroupId": "sg-xxx",
   *     "RoleChain": "[{\"roleType\":\"service\",\"roleArn\":\"acs:ram::Bailian resource account UID:role/bailiantodlcrole\",\"assumeRoleFor\":\"Bailian resource account UID\"},{\"roleType\":\"user\",\"roleArn\":\"acs:ram::Bailian service account UID:role/roletoassumecustomerrole\"},{\"roleType\":\"service\",\"roleArn\":\"acs:ram::End user UID:role/user-role\",\"assumeRoleFor\":\"End user UID\"}]",
   *     "ExtendedCIDRs": [
   *       "192.168.0.0/24",
   *       "192.168.1.0/24"
   *     ]
   *   }
   * ]
   */
  crossAccountVpcs?: UserVpc[];
  /**
   * @remarks
   * The DataJuicer job configuration.
   */
  dataJuicerConfig?: DataJuicerConfig;
  /**
   * @remarks
   * Specifies whether to skip the ECS inventory check. Valid values:
   * - true
   * - false
   * 
   * @example
   * false
   */
  disableEcsStockCheck?: boolean;
  /**
   * @remarks
   * The NVIDIA driver configuration.
   * 
   * @example
   * 535.54.03
   */
  driver?: string;
  /**
   * @remarks
   * The maximum number of restarts for an elastic spot job.
   * 
   * @example
   * 5
   */
  elasticSpotJobMaxRestartTimes?: number;
  /**
   * @remarks
   * The CPU affinity settings. This setting takes effect only when general-purpose computing subscription resources are used.
   * 
   * @example
   * true
   */
  enableCPUAffinity?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the DSW development mode for the job. When enabled, a sidecar container is injected into the pod.
   * 
   * @example
   * false
   */
  enableDSWDev?: boolean;
  /**
   * @remarks
   * Specifies whether to enable fault tolerance monitoring for the job. Valid values:
   * - true
   * - false
   * 
   * @example
   * false
   */
  enableErrorMonitoringInAIMaster?: boolean;
  /**
   * @remarks
   * Specifies whether to allow job nodes to communicate with each other over SSH. The image must have SSHD built in. This parameter takes effect only for PyTorch jobs that use self-managed computing resources. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  enableIntraJobSSH?: boolean;
  /**
   * @remarks
   * Specifies whether to allow OSS append writes. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  enableOssAppend?: boolean;
  /**
   * @remarks
   * Specifies whether to allow the job to use RDMA. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  enableRDMA?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the computing power health check for the job. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  enableSanityCheck?: boolean;
  /**
   * @remarks
   * Specifies whether to allow the job to use tide resources. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  enableTideResource?: boolean;
  /**
   * @remarks
   * The configuration parameters for fault tolerance monitoring after it is enabled, such as specifying whether to enable log hang-based detection.
   * 
   * @example
   * --enable-log-hang-detection true
   */
  errorMonitoringArgs?: string;
  /**
   * @remarks
   * The retention duration after the job is completed, in minutes.
   * 
   * @example
   * 30
   */
  jobReservedMinutes?: number;
  /**
   * @remarks
   * The retention policy after the job is completed.
   * 
   * @example
   * Always
   */
  jobReservedPolicy?: string;
  /**
   * @remarks
   * The output model configuration. This parameter takes effect only in joint training scenarios.
   */
  modelConfig?: ModelConfig;
  /**
   * @remarks
   * The oversold resource usage mode for the job (not accepted, accepted, or only accepted).
   * 
   * @example
   * AcceptQuotaOverSold
   */
  oversoldType?: string;
  /**
   * @remarks
   * The performance collection configuration for training jobs, which is used to control whether to enable PerfTracker and configure the collection step range and other collection parameters. Only PyTorchJob-type jobs are supported.
   */
  perfTracker?: JobSettingsPerfTracker;
  /**
   * @remarks
   * The pipeline ID.
   * 
   * @example
   * pid-12****
   */
  pipelineId?: string;
  /**
   * @remarks
   * The configuration parameters for the computing power health check.
   * 
   * @example
   * --sanity-check-timing=AfterJobFaultTolerant --sanity-check-timeout-ops=MarkJobFail
   */
  sanityCheckArgs?: string;
  /**
   * @remarks
   * The shell used to execute job commands, which can be /bin/sh or /bin/bash.
   * 
   * @example
   * /bin/bash
   */
  shell?: string;
  /**
   * @remarks
   * The custom tags.
   * 
   * @example
   * {"app":"training"}
   */
  tags?: { [key: string]: string };
  /**
   * @remarks
   * The grace period to wait for the pod to exit when the job is terminated, in seconds.
   * 
   * @example
   * 60
   */
  terminationGracePeriodSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      advancedSettings: 'AdvancedSettings',
      allocateAllRDMADevices: 'AllocateAllRDMADevices',
      allowUnschedulableNodes: 'AllowUnschedulableNodes',
      businessUserId: 'BusinessUserId',
      caller: 'Caller',
      crossAccountVpcs: 'CrossAccountVpcs',
      dataJuicerConfig: 'DataJuicerConfig',
      disableEcsStockCheck: 'DisableEcsStockCheck',
      driver: 'Driver',
      elasticSpotJobMaxRestartTimes: 'ElasticSpotJobMaxRestartTimes',
      enableCPUAffinity: 'EnableCPUAffinity',
      enableDSWDev: 'EnableDSWDev',
      enableErrorMonitoringInAIMaster: 'EnableErrorMonitoringInAIMaster',
      enableIntraJobSSH: 'EnableIntraJobSSH',
      enableOssAppend: 'EnableOssAppend',
      enableRDMA: 'EnableRDMA',
      enableSanityCheck: 'EnableSanityCheck',
      enableTideResource: 'EnableTideResource',
      errorMonitoringArgs: 'ErrorMonitoringArgs',
      jobReservedMinutes: 'JobReservedMinutes',
      jobReservedPolicy: 'JobReservedPolicy',
      modelConfig: 'ModelConfig',
      oversoldType: 'OversoldType',
      perfTracker: 'PerfTracker',
      pipelineId: 'PipelineId',
      sanityCheckArgs: 'SanityCheckArgs',
      shell: 'Shell',
      tags: 'Tags',
      terminationGracePeriodSeconds: 'TerminationGracePeriodSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedSettings: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      allocateAllRDMADevices: 'boolean',
      allowUnschedulableNodes: 'boolean',
      businessUserId: 'string',
      caller: 'string',
      crossAccountVpcs: { 'type': 'array', 'itemType': UserVpc },
      dataJuicerConfig: DataJuicerConfig,
      disableEcsStockCheck: 'boolean',
      driver: 'string',
      elasticSpotJobMaxRestartTimes: 'number',
      enableCPUAffinity: 'boolean',
      enableDSWDev: 'boolean',
      enableErrorMonitoringInAIMaster: 'boolean',
      enableIntraJobSSH: 'boolean',
      enableOssAppend: 'boolean',
      enableRDMA: 'boolean',
      enableSanityCheck: 'boolean',
      enableTideResource: 'boolean',
      errorMonitoringArgs: 'string',
      jobReservedMinutes: 'number',
      jobReservedPolicy: 'string',
      modelConfig: ModelConfig,
      oversoldType: 'string',
      perfTracker: JobSettingsPerfTracker,
      pipelineId: 'string',
      sanityCheckArgs: 'string',
      shell: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      terminationGracePeriodSeconds: 'number',
    };
  }

  validate() {
    if(this.advancedSettings) {
      $dara.Model.validateMap(this.advancedSettings);
    }
    if(Array.isArray(this.crossAccountVpcs)) {
      $dara.Model.validateArray(this.crossAccountVpcs);
    }
    if(this.dataJuicerConfig && typeof (this.dataJuicerConfig as any).validate === 'function') {
      (this.dataJuicerConfig as any).validate();
    }
    if(this.modelConfig && typeof (this.modelConfig as any).validate === 'function') {
      (this.modelConfig as any).validate();
    }
    if(this.perfTracker && typeof (this.perfTracker as any).validate === 'function') {
      (this.perfTracker as any).validate();
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

