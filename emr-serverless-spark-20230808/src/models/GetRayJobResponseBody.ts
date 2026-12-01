// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class GetRayJobResponseBodyGuHours extends $dara.Model {
  /**
   * @remarks
   * The consumed GPU hours.
   * 
   * @example
   * 2.6
   */
  gpuHours?: number;
  /**
   * @remarks
   * The GPU instance type.
   * 
   * @example
   * ecs.gn6i-c4g1.xlarge
   */
  gpuSpec?: string;
  static names(): { [key: string]: string } {
    return {
      gpuHours: 'gpuHours',
      gpuSpec: 'gpuSpec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gpuHours: 'number',
      gpuSpec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRayJobResponseBodyHeadSpec extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores.
   * 
   * @example
   * 2
   */
  cpu?: string;
  /**
   * @remarks
   * The Ray DPI engine version.
   * 
   * @example
   * err-1.3.0 (Ray 2.55.1, Python 3.12)
   */
  displayReleaseVersion?: string;
  /**
   * @remarks
   * Specifies whether to enable auto-scaling for worker nodes.
   * 
   * @example
   * true
   */
  enableAutoScaling?: boolean;
  /**
   * @remarks
   * The GPU instance type.
   * 
   * @example
   * ecs.gn6i-c4g1.xlarge
   */
  gpuSpec?: string;
  /**
   * @remarks
   * The idle time of worker nodes after auto-scaling is enabled.
   * 
   * @example
   * 60
   */
  idleTimeoutSeconds?: number;
  /**
   * @remarks
   * The memory size in GiB.
   * 
   * @example
   * 8Gi
   */
  memory?: string;
  /**
   * @remarks
   * The name of the queue.
   * 
   * @example
   * root_queue
   */
  queueName?: string;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 1
   */
  replica?: number;
  static names(): { [key: string]: string } {
    return {
      cpu: 'cpu',
      displayReleaseVersion: 'displayReleaseVersion',
      enableAutoScaling: 'enableAutoScaling',
      gpuSpec: 'gpuSpec',
      idleTimeoutSeconds: 'idleTimeoutSeconds',
      memory: 'memory',
      queueName: 'queueName',
      replica: 'replica',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpu: 'string',
      displayReleaseVersion: 'string',
      enableAutoScaling: 'boolean',
      gpuSpec: 'string',
      idleTimeoutSeconds: 'number',
      memory: 'string',
      queueName: 'string',
      replica: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRayJobResponseBodyWorkerSpecs extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores.
   * 
   * @example
   * 2
   */
  cpu?: string;
  /**
   * @remarks
   * The DPI engine version.
   * 
   * @example
   * ray-1.2.0 (Ray 2.55.1, Python 3.12)
   */
  displayReleaseVersion?: string;
  /**
   * @remarks
   * The GPU instance type.
   * 
   * @example
   * ecs.gn6i-c4g1.xlarge
   */
  gpuSpec?: string;
  /**
   * @remarks
   * The name of the worker node group.
   * 
   * @example
   * WorkerGroup1
   */
  groupName?: string;
  /**
   * @remarks
   * The maximum number of worker nodes.
   * 
   * @example
   * 10
   */
  maxReplica?: number;
  /**
   * @remarks
   * The memory size in GiB.
   * 
   * @example
   * 8Gi
   */
  memory?: string;
  /**
   * @remarks
   * The minimum number of worker nodes.
   * 
   * @example
   * 1
   */
  minReplica?: number;
  /**
   * @remarks
   * The name of the queue.
   * 
   * @example
   * root_queue
   */
  queueName?: string;
  /**
   * @remarks
   * The number of worker nodes.
   * 
   * @example
   * 1
   */
  replica?: number;
  static names(): { [key: string]: string } {
    return {
      cpu: 'cpu',
      displayReleaseVersion: 'displayReleaseVersion',
      gpuSpec: 'gpuSpec',
      groupName: 'groupName',
      maxReplica: 'maxReplica',
      memory: 'memory',
      minReplica: 'minReplica',
      queueName: 'queueName',
      replica: 'replica',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpu: 'string',
      displayReleaseVersion: 'string',
      gpuSpec: 'string',
      groupName: 'string',
      maxReplica: 'number',
      memory: 'string',
      minReplica: 'number',
      queueName: 'string',
      replica: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRayJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The timeout period.
   * 
   * @example
   * 3600
   */
  activeDeadlineSeconds?: number;
  /**
   * @remarks
   * The number of retries after a failure. The value is fixed to 0.
   * 
   * @example
   * 2
   */
  backoffLimit?: number;
  /**
   * @remarks
   * The state of the corresponding Ray cluster. Valid values:
   * - Deleted: The cluster is deleted.
   * - Submitted: The cluster is submitted but creation has not started.
   * - Pending: The cluster is being created.
   * - Running: The cluster is running.
   * 
   * @example
   * Running
   */
  clusterState?: string;
  /**
   * @remarks
   * The nickname of the creator.
   * 
   * @example
   * Alice
   */
  creatorName?: string;
  /**
   * @remarks
   * The consumed compute unit (CU) resources. This value is returned 10 minutes after the cluster is released.
   * 
   * @example
   * 1899
   */
  cuHours?: number;
  /**
   * @remarks
   * The URL of the Ray cluster dashboard. When the Ray cluster is in the Running state, this is the Runtime UI. When the cluster is in the Deleted state, this is the History UI. The History UI is supported only in err-1.2.0 and later.
   * 
   * @example
   * https://emr-ray-gateway-cn-hangzhou.aliyuncs.com/workspace/w-xxxxxxxx/raycluster/ray-xxxxxx/dashboard?token=xxxxxx
   */
  dashboardUrl?: string;
  /**
   * @remarks
   * The additional dashboard UI URLs. This field is currently empty.
   * 
   * @example
   * -
   */
  dashboardUrlExtra?: string[];
  /**
   * @remarks
   * The Ray DPI engine version.
   * 
   * @example
   * err-1.2.0 (Ray 2.55.1, Python 3.12)
   */
  displayReleaseVersion?: string;
  /**
   * @remarks
   * The task duration in seconds.
   * 
   * @example
   * 2459764
   */
  duration?: number;
  /**
   * @remarks
   * The task end time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1762949372000
   */
  endTime?: number;
  /**
   * @remarks
   * The startup command.
   * 
   * @example
   * python main.py
   */
  entrypoint?: string;
  /**
   * @remarks
   * The memory size requested by the entrypoint task.
   * 
   * @example
   * 4Gi
   */
  entrypointMemory?: string;
  /**
   * @remarks
   * The number of CPUs requested by the entrypoint task.
   * 
   * @example
   * 1
   */
  entrypointNumCpus?: string;
  /**
   * @remarks
   * The number of GPUs requested by the entrypoint task.
   * 
   * @example
   * 0
   */
  entrypointNumGpus?: string;
  /**
   * @remarks
   * The JSON string of custom resource requests for the entrypoint task.
   * 
   * @example
   * {"fpu": 1}
   */
  entrypointResources?: string;
  /**
   * @remarks
   * The additional parameters in JSON format.
   * 
   * @example
   * {"userDefinedFiles": "oss://mybucket/artifact/config.json,oss://mybucket/artifact/config2.json", "userRequirementsFile": "oss://mybucket/requirements.txt"}
   */
  extraParam?: string;
  /**
   * @remarks
   * The consumed GPU hours. This field is currently empty.
   */
  guHours?: GetRayJobResponseBodyGuHours;
  /**
   * @remarks
   * The parameters of the head node in the Ray cluster.
   */
  headSpec?: GetRayJobResponseBodyHeadSpec;
  /**
   * @remarks
   * The name of the bucket that stores logs.
   * 
   * @example
   * ss-ray-cn-hangzhou
   */
  logBucketName?: string;
  /**
   * @remarks
   * The path where logs are stored.
   * 
   * @example
   * w-xxxxxxx/ray/logs/xxxxxx/
   */
  logPath?: string;
  /**
   * @remarks
   * The execution message.
   * 
   * @example
   * Job finished successfully.
   */
  message?: string;
  /**
   * @remarks
   * The JSON string of the task metadata.
   * 
   * @example
   * {"owner": "alice"}
   */
  metadataJson?: string;
  /**
   * @remarks
   * The name of the Ray cluster.
   * 
   * @example
   * myRayCluster
   */
  name?: string;
  /**
   * @remarks
   * The name of the network connectivity.
   * 
   * @example
   * vpc
   */
  networkServiceName?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C8944
   */
  requestId?: string;
  /**
   * @remarks
   * The JSON string of the Ray runtime environment.
   * 
   * @example
   * {"pip":["requests==2.26.0","pendulum==2.1.2"],"env_vars":{"KEY":"VALUE"}}
   */
  runtimeEnvJson?: string;
  /**
   * @remarks
   * Specifies whether to automatically destroy the temporary cluster after the task is completed. Default value: true.
   * 
   * @example
   * true
   */
  shutdownAfterJobFinishes?: boolean;
  /**
   * @remarks
   * The start time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1750327083303
   */
  startTime?: number;
  /**
   * @remarks
   * The task status. Valid values:
   * - Submitted: The task is submitted.
   * - Pending: The cluster is being created.
   * - Running: The task is running.
   * - Succeeded: The task succeeded.
   * - Failed: The task failed.
   * - Cancelling: The task is being cancelled.
   * - Cancelled: The task is cancelled.
   * - Timeout: The task is cancelled due to a timeout.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the Ray job.
   * 
   * @example
   * rj-xxxxxxxxxx
   */
  submissionId?: string;
  /**
   * @remarks
   * The job submission method.
   * 
   * @example
   * HTTPMode
   */
  submissionMode?: string;
  /**
   * @remarks
   * The task submission time. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1750327082303
   */
  submitTime?: number;
  /**
   * @remarks
   * The tags.
   */
  tags?: Tag[];
  /**
   * @remarks
   * The ID of the data development task.
   * 
   * @example
   * TSK-682e0112f6f24d9f9305b92174846985
   */
  taskBizId?: string;
  /**
   * @remarks
   * The waiting time in seconds before the cluster is destroyed. This parameter takes effect only when shutdownAfterJobFinishes is set to true.
   * 
   * @example
   * 60
   */
  ttlSecondsAfterFinished?: number;
  /**
   * @remarks
   * The list of managed file IDs.
   */
  volumeIds?: string[];
  /**
   * @remarks
   * The information about worker nodes in the Ray cluster.
   */
  workerSpecs?: GetRayJobResponseBodyWorkerSpecs[];
  /**
   * @remarks
   * The URL of the working directory for the task code.
   * 
   * @example
   * oss://mybucket/hello.zip
   */
  workingDir?: string;
  static names(): { [key: string]: string } {
    return {
      activeDeadlineSeconds: 'activeDeadlineSeconds',
      backoffLimit: 'backoffLimit',
      clusterState: 'clusterState',
      creatorName: 'creatorName',
      cuHours: 'cuHours',
      dashboardUrl: 'dashboardUrl',
      dashboardUrlExtra: 'dashboardUrlExtra',
      displayReleaseVersion: 'displayReleaseVersion',
      duration: 'duration',
      endTime: 'endTime',
      entrypoint: 'entrypoint',
      entrypointMemory: 'entrypointMemory',
      entrypointNumCpus: 'entrypointNumCpus',
      entrypointNumGpus: 'entrypointNumGpus',
      entrypointResources: 'entrypointResources',
      extraParam: 'extraParam',
      guHours: 'guHours',
      headSpec: 'headSpec',
      logBucketName: 'logBucketName',
      logPath: 'logPath',
      message: 'message',
      metadataJson: 'metadataJson',
      name: 'name',
      networkServiceName: 'networkServiceName',
      requestId: 'requestId',
      runtimeEnvJson: 'runtimeEnvJson',
      shutdownAfterJobFinishes: 'shutdownAfterJobFinishes',
      startTime: 'startTime',
      status: 'status',
      submissionId: 'submissionId',
      submissionMode: 'submissionMode',
      submitTime: 'submitTime',
      tags: 'tags',
      taskBizId: 'taskBizId',
      ttlSecondsAfterFinished: 'ttlSecondsAfterFinished',
      volumeIds: 'volumeIds',
      workerSpecs: 'workerSpecs',
      workingDir: 'workingDir',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeDeadlineSeconds: 'number',
      backoffLimit: 'number',
      clusterState: 'string',
      creatorName: 'string',
      cuHours: 'number',
      dashboardUrl: 'string',
      dashboardUrlExtra: { 'type': 'array', 'itemType': 'string' },
      displayReleaseVersion: 'string',
      duration: 'number',
      endTime: 'number',
      entrypoint: 'string',
      entrypointMemory: 'string',
      entrypointNumCpus: 'string',
      entrypointNumGpus: 'string',
      entrypointResources: 'string',
      extraParam: 'string',
      guHours: GetRayJobResponseBodyGuHours,
      headSpec: GetRayJobResponseBodyHeadSpec,
      logBucketName: 'string',
      logPath: 'string',
      message: 'string',
      metadataJson: 'string',
      name: 'string',
      networkServiceName: 'string',
      requestId: 'string',
      runtimeEnvJson: 'string',
      shutdownAfterJobFinishes: 'boolean',
      startTime: 'number',
      status: 'string',
      submissionId: 'string',
      submissionMode: 'string',
      submitTime: 'number',
      tags: { 'type': 'array', 'itemType': Tag },
      taskBizId: 'string',
      ttlSecondsAfterFinished: 'number',
      volumeIds: { 'type': 'array', 'itemType': 'string' },
      workerSpecs: { 'type': 'array', 'itemType': GetRayJobResponseBodyWorkerSpecs },
      workingDir: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dashboardUrlExtra)) {
      $dara.Model.validateArray(this.dashboardUrlExtra);
    }
    if(this.guHours && typeof (this.guHours as any).validate === 'function') {
      (this.guHours as any).validate();
    }
    if(this.headSpec && typeof (this.headSpec as any).validate === 'function') {
      (this.headSpec as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.volumeIds)) {
      $dara.Model.validateArray(this.volumeIds);
    }
    if(Array.isArray(this.workerSpecs)) {
      $dara.Model.validateArray(this.workerSpecs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

