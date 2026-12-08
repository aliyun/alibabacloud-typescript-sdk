// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTasksResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The task completion time in UNIX timestamp format. Unit: seconds.
   * 
   * @example
   * 1724983927
   */
  completeTime?: number;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * device not online
   */
  errorMessage?: string;
  /**
   * @remarks
   * The execution ID. This field is not currently used and returns an empty value.
   * 
   * @example
   * empty
   */
  executionId?: string;
  /**
   * @remarks
   * The expiration time in UNIX timestamp format. Unit: seconds.
   * 
   * @example
   * 1724983927
   */
  expireTime?: number;
  /**
   * @remarks
   * The progress (0 to 10000).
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
   * AE43C4CB-8074-5EBD-9806-8CA6D12800B1
   */
  requestId?: string;
  /**
   * @remarks
   * The start time in UNIX timestamp format. Unit: seconds.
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
   * The task details.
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
   * t-0000e4w0u1v592zdf6s7
   */
  taskId?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * empty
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
   * RUNNING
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

export class DescribeTasksResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The collection of records returned in this request.
   */
  content?: DescribeTasksResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of records returned in this request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The position to which the current call has read. An empty value indicates that all data has been read.
   * 
   * @example
   * f4b8c2504545a3b41af5e75147d17d12e3818a0b9b2ff9a2
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of records that match the request conditions. This is an optional parameter and may not be returned by default.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': DescribeTasksResponseBodyDataContent },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeTasksResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * AE43C4CB-8074-5EBD-9806-8CA6D12800B1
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
      data: DescribeTasksResponseBodyData,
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

