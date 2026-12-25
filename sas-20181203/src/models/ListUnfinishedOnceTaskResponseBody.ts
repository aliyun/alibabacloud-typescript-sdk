// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUnfinishedOnceTaskResponseBodyOnceTasksTaskImageInfo extends $dara.Model {
  /**
   * @remarks
   * The name of the application.
   * 
   * @example
   * ack-jenkins-****
   */
  appName?: string;
  /**
   * @remarks
   * The ID of the cluster.
   * 
   * @example
   * a765ba1435e7f9446065370e9a41****
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the cluster. This parameter is required when querying the instance list of a cluster under the service.
   * 
   * @example
   * ACK-test-****
   */
  clusterName?: string;
  /**
   * @remarks
   * The digest of the image.
   * 
   * @example
   * default_digest
   */
  digest?: string;
  /**
   * @remarks
   * The container image.
   * 
   * @example
   * ***s.com/sas_test/baseli***
   */
  image?: string;
  /**
   * @remarks
   * The instance ID of the node.
   * 
   * @example
   * i-0xi5mxvtmfw9****
   */
  nodeInstanceId?: string;
  /**
   * @remarks
   * The IP address of the node.
   * 
   * @example
   * 172.18.XXX.XXX
   */
  nodeIp?: string;
  /**
   * @remarks
   * The name of the node.
   * 
   * @example
   * pztest****
   */
  nodeName?: string;
  /**
   * @remarks
   * The pod information of the image.
   * 
   * @example
   * expoit-law-****
   */
  pod?: string;
  /**
   * @remarks
   * The region where the server image is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the image repository.
   * 
   * @example
   * crr-r88w2vryp8m****
   */
  repoId?: string;
  /**
   * @remarks
   * The name of the image repository.
   * 
   * @example
   * testyyy
   */
  repoName?: string;
  /**
   * @remarks
   * The namespace of the image.
   * 
   * @example
   * bitn***
   */
  repoNamespace?: string;
  /**
   * @remarks
   * The region ID of the image repository.
   * 
   * @example
   * cn-hangzhou
   */
  repoRegionId?: string;
  /**
   * @remarks
   * The tag of the image.
   * 
   * @example
   * v1.20-002-a2*****
   */
  tag?: string;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      digest: 'Digest',
      image: 'Image',
      nodeInstanceId: 'NodeInstanceId',
      nodeIp: 'NodeIp',
      nodeName: 'NodeName',
      pod: 'Pod',
      regionId: 'RegionId',
      repoId: 'RepoId',
      repoName: 'RepoName',
      repoNamespace: 'RepoNamespace',
      repoRegionId: 'RepoRegionId',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      clusterId: 'string',
      clusterName: 'string',
      digest: 'string',
      image: 'string',
      nodeInstanceId: 'string',
      nodeIp: 'string',
      nodeName: 'string',
      pod: 'string',
      regionId: 'string',
      repoId: 'string',
      repoName: 'string',
      repoNamespace: 'string',
      repoRegionId: 'string',
      tag: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUnfinishedOnceTaskResponseBodyOnceTasks extends $dara.Model {
  /**
   * @remarks
   * The end time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1670307567000
   */
  endTime?: number;
  /**
   * @remarks
   * Specifies whether the task is completed. Valid values:
   * - **0**: not completed
   * - **1**: completed
   * 
   * @example
   * 1
   */
  finish?: number;
  /**
   * @remarks
   * The number of completed records.
   * 
   * @example
   * 67
   */
  finishCount?: number;
  /**
   * @remarks
   * The export progress percentage (%).
   * 
   * @example
   * 75
   */
  progress?: number;
  /**
   * @remarks
   * The execution time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1670307567000
   */
  realRunTime?: number;
  /**
   * @remarks
   * The execution result.
   * 
   * @example
   * TASK_NOT_SUPPORT_REGION
   */
  resultInfo?: string;
  /**
   * @remarks
   * The start time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1640102400000
   */
  startTime?: number;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The running status of the task. Valid values:
   * - **INIT**: pending
   * - **START**: started
   * - **SUCCESS**: completed
   * - **TIMEOUT**: timed out
   * 
   * @example
   * SUCCESS
   */
  statusText?: string;
  /**
   * @remarks
   * The target of the task.
   * 
   * @example
   * 238cf050a7270dd6940602e70f1e5a11eeaf4e02035f445b7f613ff5e064****
   */
  target?: string;
  /**
   * @remarks
   * The object type of the scan. Valid values:
   * - **IMAGE_REPO**: image repository
   * - **IMAGE**: image
   * 
   * @example
   * IMAGE
   */
  targetType?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * 9fb50f2af8bb67c9fdb684194c83****
   */
  taskId?: string;
  /**
   * @remarks
   * The information related to the image scan.
   */
  taskImageInfo?: ListUnfinishedOnceTaskResponseBodyOnceTasksTaskImageInfo;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * IMAGE_SCAN
   */
  taskName?: string;
  /**
   * @remarks
   * The task type.
   * 
   * @example
   * IMAGE_SCAN
   */
  taskType?: string;
  /**
   * @remarks
   * The total number of entries. This parameter takes effect during paging.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      finish: 'Finish',
      finishCount: 'FinishCount',
      progress: 'Progress',
      realRunTime: 'RealRunTime',
      resultInfo: 'ResultInfo',
      startTime: 'StartTime',
      status: 'Status',
      statusText: 'StatusText',
      target: 'Target',
      targetType: 'TargetType',
      taskId: 'TaskId',
      taskImageInfo: 'TaskImageInfo',
      taskName: 'TaskName',
      taskType: 'TaskType',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      finish: 'number',
      finishCount: 'number',
      progress: 'number',
      realRunTime: 'number',
      resultInfo: 'string',
      startTime: 'number',
      status: 'number',
      statusText: 'string',
      target: 'string',
      targetType: 'string',
      taskId: 'string',
      taskImageInfo: ListUnfinishedOnceTaskResponseBodyOnceTasksTaskImageInfo,
      taskName: 'string',
      taskType: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.taskImageInfo && typeof (this.taskImageInfo as any).validate === 'function') {
      (this.taskImageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUnfinishedOnceTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of task details.
   */
  onceTasks?: ListUnfinishedOnceTaskResponseBodyOnceTasks[];
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * F5CF78A7-30AA-59DB-847F-13EE3AE7****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      onceTasks: 'OnceTasks',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      onceTasks: { 'type': 'array', 'itemType': ListUnfinishedOnceTaskResponseBodyOnceTasks },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.onceTasks)) {
      $dara.Model.validateArray(this.onceTasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

