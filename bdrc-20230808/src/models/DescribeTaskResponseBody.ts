// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The task completion time. This value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1724983927
   */
  completeTime?: number;
  /**
   * @remarks
   * The error message if the task fails.
   * 
   * @example
   * too many requests.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The execution ID. This parameter is not currently used and returns an empty value.
   * 
   * @example
   * empty
   */
  executionId?: string;
  /**
   * @remarks
   * The expiration time. This value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1719026680
   */
  expireTime?: number;
  /**
   * @remarks
   * The progress (0 - 10000).
   * 
   * @example
   * 100
   */
  progress?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 784076D6-BD6D-5564-9CEA-834EB11F0C62
   */
  requestId?: string;
  /**
   * @remarks
   * The start time. This value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1724983927
   */
  startTime?: number;
  /**
   * @remarks
   * The task description.
   * 
   * @example
   * empty
   */
  taskDescription?: string;
  /**
   * @remarks
   * The detailed information about the task execution.
   * 
   * @example
   * {"resourceTypes":["ACS::ECS::Instance","ACS::OSS::Bucket","ACS::OTS::Instance","ACS::NAS::FileSystem"]}
   */
  taskDetail?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * t-xxxxxxxx
   */
  taskId?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * mock-task-name
   */
  taskName?: string;
  /**
   * @remarks
   * The task priority.
   * 
   * @example
   * HIGH
   */
  taskPriority?: string;
  /**
   * @remarks
   * The task execution result.
   * 
   * @example
   * {"resourceCounts":[{"resourceType":"ACS::OSS::Bucket","count":2},{"resourceType":"ACS::NAS::FileSystem","count":3}]}
   */
  taskResult?: string;
  /**
   * @remarks
   * The task status.
   * 
   * @example
   * COMPLETE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task type.
   * 
   * @example
   * UPDATE_RESOURCES
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      completeTime: 'CompleteTime',
      errorMessage: 'ErrorMessage',
      executionId: 'ExecutionId',
      expireTime: 'ExpireTime',
      progress: 'Progress',
      requestId: 'RequestId',
      startTime: 'StartTime',
      taskDescription: 'TaskDescription',
      taskDetail: 'TaskDetail',
      taskId: 'TaskId',
      taskName: 'TaskName',
      taskPriority: 'TaskPriority',
      taskResult: 'TaskResult',
      taskStatus: 'TaskStatus',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completeTime: 'number',
      errorMessage: 'string',
      executionId: 'string',
      expireTime: 'number',
      progress: 'number',
      requestId: 'string',
      startTime: 'number',
      taskDescription: 'string',
      taskDetail: 'string',
      taskId: 'string',
      taskName: 'string',
      taskPriority: 'string',
      taskResult: 'string',
      taskStatus: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeTaskResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 14DFF801-A4E3-5136-AAB8-7D246012CD7A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeTaskResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

