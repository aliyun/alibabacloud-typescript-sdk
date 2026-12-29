// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CredentialConfig } from "./CredentialConfig";
import { JobElasticSpec } from "./JobElasticSpec";
import { JobReplicaStatus } from "./JobReplicaStatus";
import { JobSpec } from "./JobSpec";
import { JobSettings } from "./JobSettings";
import { StatusTransitionItem } from "./StatusTransitionItem";
import { UpdateJobContext } from "./UpdateJobContext";
import { PodNetworkInterface } from "./PodNetworkInterface";


export class GetJobResponseBodyCodeSource extends $dara.Model {
  /**
   * @remarks
   * The code branch.
   * 
   * @example
   * master
   */
  branch?: string;
  /**
   * @remarks
   * The ID of the code source.
   * 
   * @example
   * code******
   */
  codeSourceId?: string;
  /**
   * @remarks
   * The commit ID of the code.
   * 
   * @example
   * 44da109b59f8596152987eaa8f3b2487xxxxxx
   */
  commit?: string;
  /**
   * @remarks
   * The local mount path.
   * 
   * @example
   * /mnt/data
   */
  mountPath?: string;
  static names(): { [key: string]: string } {
    return {
      branch: 'Branch',
      codeSourceId: 'CodeSourceId',
      commit: 'Commit',
      mountPath: 'MountPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      branch: 'string',
      codeSourceId: 'string',
      commit: 'string',
      mountPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyCustomEnvs extends $dara.Model {
  /**
   * @remarks
   * The name of the environment variable.
   * 
   * @example
   * PUB
   */
  key?: string;
  /**
   * @remarks
   * The value of the environment variable.
   * 
   * @example
   * keep
   */
  value?: string;
  /**
   * @remarks
   * The visibility of the environment variable. Valid values: public and private.
   * 
   * @example
   * public
   */
  visible?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
      visible: 'Visible',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
      visible: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyDataSources extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source.
   * 
   * @example
   * d*******
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The local mount path. This parameter is optional. Default value: empty (indicating that the mount path in the data source is used).
   * 
   * @example
   * /mnt/data/
   */
  mountPath?: string;
  /**
   * @remarks
   * The path of the data source.
   * 
   * @example
   * oss://bucket.oss-cn-hangzhou-internal.aliyuncs.com/path/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      mountPath: 'MountPath',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      mountPath: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyPodsHistoryPods extends $dara.Model {
  /**
   * @remarks
   * The runtime of the pod.
   * 
   * @example
   * 0
   */
  duration?: number;
  /**
   * @remarks
   * The time when the pod was created (UTC).
   * 
   * @example
   * 2021-01-12T14:36:01Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The time when the pod completed (UTC).
   * 
   * @example
   * 2021-01-12T14:36:01Z
   */
  gmtFinishTime?: string;
  /**
   * @remarks
   * The time when the pod was started (UTC).
   * 
   * @example
   * 2021-01-12T14:36:01Z
   */
  gmtStartTime?: string;
  /**
   * @remarks
   * The Pod IP address.
   * 
   * @example
   * 10.0.1.3
   */
  ip?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * i-a
   */
  nodeName?: string;
  /**
   * @remarks
   * The Pod ID.
   * 
   * @example
   * Worker
   */
  podId?: string;
  /**
   * @remarks
   * The IP addresses of the pod.
   */
  podIps?: PodNetworkInterface[];
  /**
   * @remarks
   * The Pod UID.
   * 
   * @example
   * fe846462-af2c-4521-bd6f-96787a57591d
   */
  podUid?: string;
  /**
   * @remarks
   * The resource usage type of the pod.
   * 
   * @example
   * Normal
   */
  resourceType?: string;
  /**
   * @remarks
   * The pod status.
   * 
   * @example
   * Failed
   */
  status?: string;
  /**
   * @remarks
   * The pod substatus, such as the preemption status. Valid values:
   * - Normal
   * - Evicted
   * 
   * @example
   * Normal
   */
  subStatus?: string;
  /**
   * @remarks
   * The pod type.
   * 
   * @example
   * Worker
   */
  type?: string;
  /**
   * @remarks
   * The list of supported profiling types, separated by commas, such as sysom. An empty string indicates that profiling is not supported.
   * 
   * @example
   * sysom
   * 
   * @deprecated
   */
  supportedProfilingTypes?: string;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      gmtCreateTime: 'GmtCreateTime',
      gmtFinishTime: 'GmtFinishTime',
      gmtStartTime: 'GmtStartTime',
      ip: 'Ip',
      nodeName: 'NodeName',
      podId: 'PodId',
      podIps: 'PodIps',
      podUid: 'PodUid',
      resourceType: 'ResourceType',
      status: 'Status',
      subStatus: 'SubStatus',
      type: 'Type',
      supportedProfilingTypes: 'supportedProfilingTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      gmtCreateTime: 'string',
      gmtFinishTime: 'string',
      gmtStartTime: 'string',
      ip: 'string',
      nodeName: 'string',
      podId: 'string',
      podIps: { 'type': 'array', 'itemType': PodNetworkInterface },
      podUid: 'string',
      resourceType: 'string',
      status: 'string',
      subStatus: 'string',
      type: 'string',
      supportedProfilingTypes: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.podIps)) {
      $dara.Model.validateArray(this.podIps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyPods extends $dara.Model {
  /**
   * @remarks
   * The runtime of the pod.
   * 
   * @example
   * 0
   */
  duration?: number;
  /**
   * @remarks
   * The time when the pod was created (UTC).
   * 
   * @example
   * 2021-01-12T14:36:01Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The time when the node completed (UTC).
   * 
   * @example
   * 2021-01-12T15:36:05Z
   */
  gmtFinishTime?: string;
  /**
   * @remarks
   * The time when the node was started (UTC).
   * 
   * @example
   * 2021-01-12T14:36:01Z
   */
  gmtStartTime?: string;
  /**
   * @remarks
   * The historical pods.
   */
  historyPods?: GetJobResponseBodyPodsHistoryPods[];
  /**
   * @remarks
   * The network IP address of the node.
   * 
   * @example
   * 10.0.1.2
   */
  ip?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * i-a
   */
  nodeName?: string;
  /**
   * @remarks
   * The node ID. You can use this ID to call the GetPodLogs and GetPodEvents operations to obtain detailed logs and events of the node.
   * 
   * @example
   * Worker
   */
  podId?: string;
  /**
   * @remarks
   * The IP addresses of the pod.
   */
  podIps?: PodNetworkInterface[];
  /**
   * @remarks
   * The Pod UID.
   * 
   * @example
   * fe846462-af2c-4521-bd6f-96787a57591d
   */
  podUid?: string;
  /**
   * @remarks
   * The resource usage type of the pod.
   * 
   * @example
   * Normal
   */
  resourceType?: string;
  /**
   * @remarks
   * The node status. Valid values:
   * 
   * - Pending
   * - Running
   * - Succeeded
   * - Failed
   * - Unknown
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The pod substatus, such as the preemption status. Valid values:
   * - Normal
   * - Evicted
   * 
   * @example
   * Normal
   */
  subStatus?: string;
  /**
   * @remarks
   * The node type, which corresponds to a JobSpec in the JobSpecs parameter of the CreateJob operation.
   * 
   * @example
   * Worker
   */
  type?: string;
  /**
   * @remarks
   * The list of supported profiling types, separated by commas, such as sysom. An empty string indicates that profiling is not supported.
   * 
   * @example
   * sysom
   * 
   * @deprecated
   */
  supportedProfilingTypes?: string;
  static names(): { [key: string]: string } {
    return {
      duration: 'Duration',
      gmtCreateTime: 'GmtCreateTime',
      gmtFinishTime: 'GmtFinishTime',
      gmtStartTime: 'GmtStartTime',
      historyPods: 'HistoryPods',
      ip: 'Ip',
      nodeName: 'NodeName',
      podId: 'PodId',
      podIps: 'PodIps',
      podUid: 'PodUid',
      resourceType: 'ResourceType',
      status: 'Status',
      subStatus: 'SubStatus',
      type: 'Type',
      supportedProfilingTypes: 'supportedProfilingTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duration: 'number',
      gmtCreateTime: 'string',
      gmtFinishTime: 'string',
      gmtStartTime: 'string',
      historyPods: { 'type': 'array', 'itemType': GetJobResponseBodyPodsHistoryPods },
      ip: 'string',
      nodeName: 'string',
      podId: 'string',
      podIps: { 'type': 'array', 'itemType': PodNetworkInterface },
      podUid: 'string',
      resourceType: 'string',
      status: 'string',
      subStatus: 'string',
      type: 'string',
      supportedProfilingTypes: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.historyPods)) {
      $dara.Model.validateArray(this.historyPods);
    }
    if(Array.isArray(this.podIps)) {
      $dara.Model.validateArray(this.podIps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyProfileSpecModulesParams extends $dara.Model {
  /**
   * @remarks
   * The name of the module parameter. The name must be unique within the same module.
   * 
   * @example
   * backend
   */
  key?: string;
  /**
   * @remarks
   * The value of the module parameter corresponding to the key. The value constraints of the collection configuration are verified by DLC Service.
   * 
   * @example
   * NonCupti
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

export class GetJobResponseBodyProfileSpecModules extends $dara.Model {
  /**
   * @remarks
   * The name of the collection module. Valid values: gpucuda-metric, cpu-stack, and gpu-kernel. GpuKernel is an alias for gpu-kernel.
   * 
   * @example
   * gpu-kernel
   */
  name?: string;
  /**
   * @remarks
   * The gpu-kernel module supports parameter configuration.
   */
  params?: GetJobResponseBodyProfileSpecModulesParams[];
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      params: { 'type': 'array', 'itemType': GetJobResponseBodyProfileSpecModulesParams },
    };
  }

  validate() {
    if(Array.isArray(this.params)) {
      $dara.Model.validateArray(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyProfileSpec extends $dara.Model {
  /**
   * @remarks
   * If this parameter is not specified, cpu-stack and gpu-kernel are used. When you specify a module, you must provide the Name parameter. When you specify a parameter item, you must provide both the Key and Value parameters.
   */
  modules?: GetJobResponseBodyProfileSpecModules[];
  /**
   * @remarks
   * The capture window for continuous profiling, in seconds. Valid values: 5 to 300. If this parameter is not specified, the default value 30 is used.
   * 
   * @example
   * 30
   */
  windowSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      modules: 'Modules',
      windowSeconds: 'WindowSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modules: { 'type': 'array', 'itemType': GetJobResponseBodyProfileSpecModules },
      windowSeconds: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.modules)) {
      $dara.Model.validateArray(this.modules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyRestartRecordDetailErrorInfoList extends $dara.Model {
  /**
   * @remarks
   * The job blacklist.
   */
  addJobLevelBlacklist?: boolean;
  /**
   * @remarks
   * The node blacklist.
   */
  addNodeToBlacklist?: boolean;
  /**
   * @remarks
   * The detailed error message.
   * 
   * @example
   * The training process exited with a non-zero status.
   */
  detailErrorMsg?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 499
   */
  errorCode?: string;
  /**
   * @remarks
   * The fault message.
   * 
   * @example
   * Training process exited unexpectedly.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The error source.
   * 
   * @example
   * AIMaster
   */
  errorSource?: string;
  /**
   * @remarks
   * The node.
   * 
   * @example
   * i-a
   */
  node?: string;
  /**
   * @remarks
   * The instance.
   * 
   * @example
   * dlc-example-master-0
   */
  pod?: string;
  /**
   * @remarks
   * Indicates whether a restart is triggered.
   */
  triggerRestart?: boolean;
  static names(): { [key: string]: string } {
    return {
      addJobLevelBlacklist: 'AddJobLevelBlacklist',
      addNodeToBlacklist: 'AddNodeToBlacklist',
      detailErrorMsg: 'DetailErrorMsg',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      errorSource: 'ErrorSource',
      node: 'Node',
      pod: 'Pod',
      triggerRestart: 'TriggerRestart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addJobLevelBlacklist: 'boolean',
      addNodeToBlacklist: 'boolean',
      detailErrorMsg: 'string',
      errorCode: 'string',
      errorMsg: 'string',
      errorSource: 'string',
      node: 'string',
      pod: 'string',
      triggerRestart: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyRestartRecord extends $dara.Model {
  /**
   * @remarks
   * The fault message list.
   */
  detailErrorInfoList?: GetJobResponseBodyRestartRecordDetailErrorInfoList[];
  /**
   * @remarks
   * The number of job restarts.
   * 
   * @example
   * 0
   */
  jobRestartCount?: number;
  /**
   * @remarks
   * The phase in which the event occurred.
   * 
   * @example
   * Running
   */
  occurPhase?: string;
  /**
   * @remarks
   * The time when the event occurred.
   * 
   * @example
   * 2026-11-01T00:00:00Z
   */
  occurTime?: string;
  /**
   * @remarks
   * The reason.
   * 
   * @example
   * Training process exited unexpectedly.
   */
  reason?: string;
  /**
   * @remarks
   * The restart duration in seconds.
   * 
   * @example
   * 0
   */
  restartDurationInSec?: number;
  /**
   * @remarks
   * The reason for the restart failure.
   * 
   * @example
   * Timed out waiting for the replacement pod.
   */
  restartFailReason?: string;
  /**
   * @remarks
   * The restart level, such as pod-level restart or job-level restart.
   * 
   * @example
   * JobLevel
   */
  restartLevelType?: string;
  /**
   * @remarks
   * The list of instance names that are individually rebuilt by pod in the same recovery batch.
   * 
   * @example
   * ["dlc1234567890abc-rollout-0"]
   */
  restartPods?: string[];
  /**
   * @remarks
   * The list of role names that are rebuilt as a whole group by role in the current recovery batch.
   * 
   * @example
   * ["trainer"]
   */
  restartRoles?: string[];
  /**
   * @remarks
   * The restart status.
   * 
   * @example
   * Succeeded
   */
  restartStatus?: string;
  /**
   * @remarks
   * TriggerID
   * 
   * @example
   * trigger-example-001
   */
  triggerID?: string;
  static names(): { [key: string]: string } {
    return {
      detailErrorInfoList: 'DetailErrorInfoList',
      jobRestartCount: 'JobRestartCount',
      occurPhase: 'OccurPhase',
      occurTime: 'OccurTime',
      reason: 'Reason',
      restartDurationInSec: 'RestartDurationInSec',
      restartFailReason: 'RestartFailReason',
      restartLevelType: 'RestartLevelType',
      restartPods: 'RestartPods',
      restartRoles: 'RestartRoles',
      restartStatus: 'RestartStatus',
      triggerID: 'TriggerID',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detailErrorInfoList: { 'type': 'array', 'itemType': GetJobResponseBodyRestartRecordDetailErrorInfoList },
      jobRestartCount: 'number',
      occurPhase: 'string',
      occurTime: 'string',
      reason: 'string',
      restartDurationInSec: 'number',
      restartFailReason: 'string',
      restartLevelType: 'string',
      restartPods: { 'type': 'array', 'itemType': 'string' },
      restartRoles: { 'type': 'array', 'itemType': 'string' },
      restartStatus: 'string',
      triggerID: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.detailErrorInfoList)) {
      $dara.Model.validateArray(this.detailErrorInfoList);
    }
    if(Array.isArray(this.restartPods)) {
      $dara.Model.validateArray(this.restartPods);
    }
    if(Array.isArray(this.restartRoles)) {
      $dara.Model.validateArray(this.restartRoles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBodyUserVpc extends $dara.Model {
  /**
   * @remarks
   * The default route. This parameter is valid only for general-purpose compute resources. Valid values:
   * 
   * eth0: Uses the default network interface controller (NIC) to access external networks through the public gateway.
   * eth1: Uses the user elastic network interfaces (ENIs) to access external networks through the private gateway.
   * 
   * @example
   * eth0
   */
  defaultRoute?: string;
  /**
   * @remarks
   * The extended CIDR block. Example: 192.168.0.1/24.
   */
  extendedCidrs?: string[];
  /**
   * @remarks
   * The ID of the user security group.
   * 
   * @example
   * sg-abcdef****
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The ID of the user vSwitch.
   * 
   * @example
   * vs-abcdef****
   */
  switchId?: string;
  /**
   * @remarks
   * The ID of the user VPC.
   * 
   * @example
   * vpc-abcdef****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      defaultRoute: 'DefaultRoute',
      extendedCidrs: 'ExtendedCidrs',
      securityGroupId: 'SecurityGroupId',
      switchId: 'SwitchId',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultRoute: 'string',
      extendedCidrs: { 'type': 'array', 'itemType': 'string' },
      securityGroupId: 'string',
      switchId: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.extendedCidrs)) {
      $dara.Model.validateArray(this.extendedCidrs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The visibility of the job. Valid values:
   * - PUBLIC: Visible to all users in the workspace.
   * - PRIVATE (default): Visible only to you and administrators in the workspace.
   * 
   * @example
   * PRIVATE
   */
  accessibility?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * a*****
   */
  clusterId?: string;
  /**
   * @remarks
   * The code source.
   */
  codeSource?: GetJobResponseBodyCodeSource;
  /**
   * @remarks
   * The access credential configuration.
   */
  credentialConfig?: CredentialConfig;
  /**
   * @remarks
   * The list of custom environment variables.
   */
  customEnvs?: GetJobResponseBodyCustomEnvs[];
  /**
   * @remarks
   * The list of data sources.
   */
  dataSources?: GetJobResponseBodyDataSources[];
  /**
   * @remarks
   * The description of the job.
   * 
   * @example
   * This is a training job
   */
  description?: string;
  /**
   * @remarks
   * The job name.
   * 
   * @example
   * tf-mnist-test
   */
  displayName?: string;
  /**
   * @remarks
   * The job runtime, in seconds.
   * 
   * @example
   * 3602
   */
  duration?: number;
  /**
   * @remarks
   * The elastic job parameters.
   */
  elasticSpec?: JobElasticSpec;
  /**
   * @remarks
   * Indicates whether the debugger job is enabled.
   * 
   * @example
   * false
   */
  enabledDebugger?: boolean;
  /**
   * @remarks
   * The environment variable configurations.
   * 
   * @example
   * {"ENABLE_DEBUG_MODE":"true"}
   */
  envs?: { [key: string]: string };
  /**
   * @remarks
   * Indicates whether the GPU profiling collector was successfully injected into at least one training pod in the job. A value of true indicates that a successful injection record exists. A value of false indicates that no successful injection record exists. This field is not returned if the injection history cannot be queried. This field does not reflect the current collection status.
   * 
   * @example
   * true
   */
  GPUProfilingInjected?: boolean;
  /**
   * @remarks
   * The time when the job was created (UTC).
   * 
   * @example
   * 2021-01-12T14:35:01Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The time when the job failed (UTC).
   * 
   * @example
   * 2021-01-12T15:36:08Z
   */
  gmtFailedTime?: string;
  /**
   * @remarks
   * The end time of the job in UTC.
   * 
   * @example
   * 2021-01-12T15:36:08Z
   */
  gmtFinishTime?: string;
  /**
   * @remarks
   * The time when the job started running (UTC).
   * 
   * @example
   * 2021-01-12T14:36:21Z
   */
  gmtRunningTime?: string;
  /**
   * @remarks
   * The time when the job was stopped (UTC).
   * 
   * @example
   * 2021-01-12T15:36:08Z
   */
  gmtStoppedTime?: string;
  /**
   * @remarks
   * The time when the job was submitted to the cluster (UTC).
   * 
   * @example
   * 2021-01-12T14:36:01Z
   */
  gmtSubmittedTime?: string;
  /**
   * @remarks
   * The time when the job completed successfully (UTC).
   * 
   * @example
   * 2021-01-12T15:36:08Z
   */
  gmtSuccessedTime?: string;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * dlc*******
   */
  jobId?: string;
  /**
   * @remarks
   * The job replica statuses.
   */
  jobReplicaStatuses?: JobReplicaStatus[];
  /**
   * @remarks
   * The node configurations in the job. For more information, see **JobSpecs** in the CreateJob API.
   */
  jobSpecs?: JobSpec[];
  /**
   * @remarks
   * The job type. It is specified by the JobType parameter in the [CreateJob](https://help.aliyun.com/document_detail/459672.html) API.
   * 
   * @example
   * TFJob
   */
  jobType?: string;
  /**
   * @remarks
   * All nodes running the job.
   */
  pods?: GetJobResponseBodyPods[];
  /**
   * @remarks
   * The priority of the job. Valid values: 1 to 9.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The GPU profiling collection configuration submitted when the job was created.
   */
  profileSpec?: GetJobResponseBodyProfileSpec;
  /**
   * @remarks
   * The reason code, which categorizes the sub-status under the current status.
   * 
   * @example
   * JobStoppedByUser
   */
  reasonCode?: string;
  /**
   * @remarks
   * The detailed description of the status.
   * 
   * @example
   * Job is stopped by user.
   */
  reasonMessage?: string;
  /**
   * @remarks
   * The amount of CPU resources requested by the job.
   * 
   * @example
   * 10
   */
  requestCPU?: number;
  /**
   * @remarks
   * The amount of GPU resources requested by the job.
   * 
   * @example
   * 10
   */
  requestGPU?: number;
  /**
   * @remarks
   * The request ID, which is used for troubleshooting and diagnostics.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-xxxxxxxx
   */
  requestId?: string;
  /**
   * @remarks
   * The amount of memory resources requested by the job.
   * 
   * @example
   * 10
   */
  requestMemory?: number;
  /**
   * @remarks
   * The ID of the resource group where the job runs.
   * 
   * @example
   * r******
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource level used when the job runs.
   * 
   * @example
   * L0
   */
  resourceLevel?: string;
  /**
   * @remarks
   * The resource type. Valid values: ECS, Lingjun, and ACS.
   * 
   * @example
   * ECS
   */
  resourceType?: string;
  /**
   * @remarks
   * The job restart records.
   */
  restartRecord?: GetJobResponseBodyRestartRecord[];
  /**
   * @remarks
   * The number of retries used and the maximum number of retries for the job.
   * 
   * @example
   * 0/10
   */
  restartTimes?: string;
  /**
   * @remarks
   * The system environment variables grouped by job role.
   * 
   * @example
   * {"Worker":{"OMP_NUM_THREADS":"4"}}
   */
  roleSystemEnvs?: { [key: string]: {[key: string]: any} };
  /**
   * @remarks
   * The cumulative running and scaling duration of the job based on its status history, in seconds. Decimals are supported. Queuing and environment preparation time are not included. A value of 0 indicates that the cumulative duration is zero. A value of -1 indicates that the duration cannot be calculated or the calculation is disabled.
   * 
   * @example
   * 473.5
   */
  runningDuration?: number;
  /**
   * @remarks
   * The scheduling strategy configuration.
   * 
   * @example
   * Auto
   */
  schedulingStrategy?: string;
  /**
   * @remarks
   * The additional parameter settings for the job.
   */
  settings?: JobSettings;
  /**
   * @remarks
   * The running status of the job. Valid values:
   * - Creating
   * - Queuing
   * - Bidding (currently only applicable to Lingjun spot jobs)
   * - EnvPreparing
   * - SanityChecking
   * - Running
   * - Restarting
   * - Stopping
   * - SucceededReserving
   * - FailedReserving
   * - Succeeded
   * - Failed
   * - Stopped
   * 
   * @example
   * Stopped
   */
  status?: string;
  /**
   * @remarks
   * The status history.
   */
  statusHistory?: StatusTransitionItem[];
  /**
   * @remarks
   * The substatus of the job, such as the preemption retry status.
   * 
   * @example
   * Restarting
   */
  subStatus?: string;
  /**
   * @remarks
   * The job success policy.
   * 
   * @example
   * AllWorkers
   */
  successPolicy?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * GAR***W134
   */
  tenantId?: string;
  /**
   * @remarks
   * The folder where the third-party library file (requirements.txt) is located.
   * 
   * @example
   * /root/code/
   */
  thirdpartyLibDir?: string;
  /**
   * @remarks
   * The list of third-party Python libraries to be installed.
   */
  thirdpartyLibs?: string[];
  /**
   * @remarks
   * The UpdateJob asynchronous operation record.
   */
  updateJobContext?: UpdateJobContext;
  /**
   * @remarks
   * The startup command for each node.
   * 
   * @example
   * python /root/code/mnist.py
   */
  userCommand?: string;
  /**
   * @remarks
   * The Alibaba Cloud UID of the user who submitted the job.
   * 
   * @example
   * 12*********
   */
  userId?: string;
  /**
   * @remarks
   * The user VPC.
   */
  userVpc?: GetJobResponseBodyUserVpc;
  /**
   * @remarks
   * The ID of the workspace to which the job belongs.
   * 
   * @example
   * 268
   */
  workspaceId?: string;
  /**
   * @remarks
   * The name of the workspace to which the job belongs.
   * 
   * @example
   * dlc-workspace
   */
  workspaceName?: string;
  /**
   * @remarks
   * The list of supported profiling types, separated by commas, such as sysom. An empty string indicates that profiling is not supported.
   * 
   * @example
   * sysom
   * 
   * @deprecated
   */
  supportedProfilingTypes?: string;
  static names(): { [key: string]: string } {
    return {
      accessibility: 'Accessibility',
      clusterId: 'ClusterId',
      codeSource: 'CodeSource',
      credentialConfig: 'CredentialConfig',
      customEnvs: 'CustomEnvs',
      dataSources: 'DataSources',
      description: 'Description',
      displayName: 'DisplayName',
      duration: 'Duration',
      elasticSpec: 'ElasticSpec',
      enabledDebugger: 'EnabledDebugger',
      envs: 'Envs',
      GPUProfilingInjected: 'GPUProfilingInjected',
      gmtCreateTime: 'GmtCreateTime',
      gmtFailedTime: 'GmtFailedTime',
      gmtFinishTime: 'GmtFinishTime',
      gmtRunningTime: 'GmtRunningTime',
      gmtStoppedTime: 'GmtStoppedTime',
      gmtSubmittedTime: 'GmtSubmittedTime',
      gmtSuccessedTime: 'GmtSuccessedTime',
      jobId: 'JobId',
      jobReplicaStatuses: 'JobReplicaStatuses',
      jobSpecs: 'JobSpecs',
      jobType: 'JobType',
      pods: 'Pods',
      priority: 'Priority',
      profileSpec: 'ProfileSpec',
      reasonCode: 'ReasonCode',
      reasonMessage: 'ReasonMessage',
      requestCPU: 'RequestCPU',
      requestGPU: 'RequestGPU',
      requestId: 'RequestId',
      requestMemory: 'RequestMemory',
      resourceId: 'ResourceId',
      resourceLevel: 'ResourceLevel',
      resourceType: 'ResourceType',
      restartRecord: 'RestartRecord',
      restartTimes: 'RestartTimes',
      roleSystemEnvs: 'RoleSystemEnvs',
      runningDuration: 'RunningDuration',
      schedulingStrategy: 'SchedulingStrategy',
      settings: 'Settings',
      status: 'Status',
      statusHistory: 'StatusHistory',
      subStatus: 'SubStatus',
      successPolicy: 'SuccessPolicy',
      tenantId: 'TenantId',
      thirdpartyLibDir: 'ThirdpartyLibDir',
      thirdpartyLibs: 'ThirdpartyLibs',
      updateJobContext: 'UpdateJobContext',
      userCommand: 'UserCommand',
      userId: 'UserId',
      userVpc: 'UserVpc',
      workspaceId: 'WorkspaceId',
      workspaceName: 'WorkspaceName',
      supportedProfilingTypes: 'supportedProfilingTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessibility: 'string',
      clusterId: 'string',
      codeSource: GetJobResponseBodyCodeSource,
      credentialConfig: CredentialConfig,
      customEnvs: { 'type': 'array', 'itemType': GetJobResponseBodyCustomEnvs },
      dataSources: { 'type': 'array', 'itemType': GetJobResponseBodyDataSources },
      description: 'string',
      displayName: 'string',
      duration: 'number',
      elasticSpec: JobElasticSpec,
      enabledDebugger: 'boolean',
      envs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      GPUProfilingInjected: 'boolean',
      gmtCreateTime: 'string',
      gmtFailedTime: 'string',
      gmtFinishTime: 'string',
      gmtRunningTime: 'string',
      gmtStoppedTime: 'string',
      gmtSubmittedTime: 'string',
      gmtSuccessedTime: 'string',
      jobId: 'string',
      jobReplicaStatuses: { 'type': 'array', 'itemType': JobReplicaStatus },
      jobSpecs: { 'type': 'array', 'itemType': JobSpec },
      jobType: 'string',
      pods: { 'type': 'array', 'itemType': GetJobResponseBodyPods },
      priority: 'number',
      profileSpec: GetJobResponseBodyProfileSpec,
      reasonCode: 'string',
      reasonMessage: 'string',
      requestCPU: 'number',
      requestGPU: 'number',
      requestId: 'string',
      requestMemory: 'number',
      resourceId: 'string',
      resourceLevel: 'string',
      resourceType: 'string',
      restartRecord: { 'type': 'array', 'itemType': GetJobResponseBodyRestartRecord },
      restartTimes: 'string',
      roleSystemEnvs: { 'type': 'map', 'keyType': 'string', 'valueType': '{[key: string]: any}' },
      runningDuration: 'number',
      schedulingStrategy: 'string',
      settings: JobSettings,
      status: 'string',
      statusHistory: { 'type': 'array', 'itemType': StatusTransitionItem },
      subStatus: 'string',
      successPolicy: 'string',
      tenantId: 'string',
      thirdpartyLibDir: 'string',
      thirdpartyLibs: { 'type': 'array', 'itemType': 'string' },
      updateJobContext: UpdateJobContext,
      userCommand: 'string',
      userId: 'string',
      userVpc: GetJobResponseBodyUserVpc,
      workspaceId: 'string',
      workspaceName: 'string',
      supportedProfilingTypes: 'string',
    };
  }

  validate() {
    if(this.codeSource && typeof (this.codeSource as any).validate === 'function') {
      (this.codeSource as any).validate();
    }
    if(this.credentialConfig && typeof (this.credentialConfig as any).validate === 'function') {
      (this.credentialConfig as any).validate();
    }
    if(Array.isArray(this.customEnvs)) {
      $dara.Model.validateArray(this.customEnvs);
    }
    if(Array.isArray(this.dataSources)) {
      $dara.Model.validateArray(this.dataSources);
    }
    if(this.elasticSpec && typeof (this.elasticSpec as any).validate === 'function') {
      (this.elasticSpec as any).validate();
    }
    if(this.envs) {
      $dara.Model.validateMap(this.envs);
    }
    if(Array.isArray(this.jobReplicaStatuses)) {
      $dara.Model.validateArray(this.jobReplicaStatuses);
    }
    if(Array.isArray(this.jobSpecs)) {
      $dara.Model.validateArray(this.jobSpecs);
    }
    if(Array.isArray(this.pods)) {
      $dara.Model.validateArray(this.pods);
    }
    if(this.profileSpec && typeof (this.profileSpec as any).validate === 'function') {
      (this.profileSpec as any).validate();
    }
    if(Array.isArray(this.restartRecord)) {
      $dara.Model.validateArray(this.restartRecord);
    }
    if(this.roleSystemEnvs) {
      $dara.Model.validateMap(this.roleSystemEnvs);
    }
    if(this.settings && typeof (this.settings as any).validate === 'function') {
      (this.settings as any).validate();
    }
    if(Array.isArray(this.statusHistory)) {
      $dara.Model.validateArray(this.statusHistory);
    }
    if(Array.isArray(this.thirdpartyLibs)) {
      $dara.Model.validateArray(this.thirdpartyLibs);
    }
    if(this.updateJobContext && typeof (this.updateJobContext as any).validate === 'function') {
      (this.updateJobContext as any).validate();
    }
    if(this.userVpc && typeof (this.userVpc as any).validate === 'function') {
      (this.userVpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

