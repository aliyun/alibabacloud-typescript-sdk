// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksResponseBodyStatusCounts extends $dara.Model {
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the cancelled status.
   * 
   * @example
   * 0
   */
  cancelled?: number;
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the completed status.
   * 
   * @example
   * 0
   */
  completed?: number;
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the failed status.
   * 
   * @example
   * 25
   */
  failed?: number;
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the ready status.
   * 
   * @example
   * 0
   */
  ready?: number;
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the running status.
   * 
   * @example
   * 0
   */
  running?: number;
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the suspended status.
   * 
   * @example
   * 0
   */
  suspended?: number;
  /**
   * @remarks
   * The number of tasks that match the filter conditions and are in the timeout status.
   * 
   * @example
   * 0
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      cancelled: 'cancelled',
      completed: 'completed',
      failed: 'failed',
      ready: 'ready',
      running: 'running',
      suspended: 'suspended',
      timeout: 'timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelled: 'number',
      completed: 'number',
      failed: 'number',
      ready: 'number',
      running: 'number',
      suspended: 'number',
      timeout: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTasksResponseBodyTasks extends $dara.Model {
  /**
   * @remarks
   * The artifact information of the task, returned as a string.
   * 
   * @example
   * []
   */
  artifacts?: string;
  /**
   * @remarks
   * The ID of the blueprint corresponding to the task.
   * 
   * @example
   * ca
   */
  blueprintId?: string;
  /**
   * @remarks
   * The type of the blueprint corresponding to the task. Valid values: `cron` (Cron scheduling), `calendar` (calendar scheduling), and `event` (event triggering).
   * 
   * @example
   * calendar
   */
  blueprintType?: string;
  /**
   * @remarks
   * The time when the task finished execution, in ISO 8601 format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-01-20T01:02:10Z
   */
  endTime?: string;
  /**
   * @remarks
   * The execution error message of the task.
   * 
   * @example
   * Task execution failed
   */
  errorMessage?: string;
  /**
   * @remarks
   * The name of the mission to which the task belongs.
   * 
   * @example
   * test-mission
   */
  missionName?: string;
  /**
   * @remarks
   * The region ID in the task record.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The time when the task started execution, in ISO 8601 format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-01-20T01:00:05Z
   */
  startTime?: string;
  /**
   * @remarks
   * The current status of the task. Common values include `ready` (pending), `running` (running), `completed` (completed), `failed` (failed), `cancelled` (cancelled), `timeout` (timed out), and `suspended` (suspended).
   * 
   * @example
   * failed
   */
  status?: string;
  /**
   * @remarks
   * The ID of the execution task, which is used to identify the task.
   * 
   * @example
   * q7_3m18p04b62957nr3180d462hcv9k
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the session associated with the task.
   * 
   * @example
   * thread-t951g0-2lh8stq6
   */
  threadId?: string;
  /**
   * @remarks
   * The title of the task.
   * 
   * @example
   * Daily health check
   */
  title?: string;
  /**
   * @remarks
   * The time when the task was triggered, returned in ISO 8601 format in UTC.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-01-20T01:00:00Z
   */
  triggerTime?: string;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'artifacts',
      blueprintId: 'blueprintId',
      blueprintType: 'blueprintType',
      endTime: 'endTime',
      errorMessage: 'errorMessage',
      missionName: 'missionName',
      region: 'region',
      startTime: 'startTime',
      status: 'status',
      taskId: 'taskId',
      threadId: 'threadId',
      title: 'title',
      triggerTime: 'triggerTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: 'string',
      blueprintId: 'string',
      blueprintType: 'string',
      endTime: 'string',
      errorMessage: 'string',
      missionName: 'string',
      region: 'string',
      startTime: 'string',
      status: 'string',
      taskId: 'string',
      threadId: 'string',
      title: 'string',
      triggerTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of tasks returned per page in the current query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty string indicates that no more pages are available. To query the next page, pass this value as is to the nextToken parameter in the request.
   * 
   * @example
   * cmF3LW90cy1uZXh0LXRva2Vu
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the API request, which is used to locate the request.
   * 
   * @example
   * test-request-id
   */
  requestId?: string;
  /**
   * @remarks
   * The number of tasks that match the filter conditions, counted by status, covering all pages of the matched results.
   */
  statusCounts?: ListTasksResponseBodyStatusCounts;
  /**
   * @remarks
   * The list of execution tasks on the current page, sorted by trigger time in descending order.
   */
  tasks?: ListTasksResponseBodyTasks[];
  /**
   * @remarks
   * The total number of tasks that meet the filter conditions, covering all pages of the matched results.
   * 
   * @example
   * 25
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      statusCounts: 'statusCounts',
      tasks: 'tasks',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      statusCounts: ListTasksResponseBodyStatusCounts,
      tasks: { 'type': 'array', 'itemType': ListTasksResponseBodyTasks },
      total: 'number',
    };
  }

  validate() {
    if(this.statusCounts && typeof (this.statusCounts as any).validate === 'function') {
      (this.statusCounts as any).validate();
    }
    if(Array.isArray(this.tasks)) {
      $dara.Model.validateArray(this.tasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

