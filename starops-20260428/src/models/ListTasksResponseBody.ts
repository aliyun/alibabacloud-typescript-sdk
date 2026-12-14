// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksResponseBodyStatusCounts extends $dara.Model {
  /**
   * @remarks
   * The number of tasks in the canceled status.
   * 
   * @example
   * 1
   */
  cancelled?: number;
  /**
   * @remarks
   * The number of tasks in the completed status.
   * 
   * @example
   * 35
   */
  completed?: number;
  /**
   * @remarks
   * The number of tasks in the failed status.
   * 
   * @example
   * 2
   */
  failed?: number;
  /**
   * @remarks
   * The number of tasks in the ready status.
   * 
   * @example
   * 2
   */
  ready?: number;
  /**
   * @remarks
   * The number of tasks in the running status.
   * 
   * @example
   * 1
   */
  running?: number;
  /**
   * @remarks
   * The number of tasks in the suspended status.
   * 
   * @example
   * 1
   */
  suspended?: number;
  /**
   * @remarks
   * The number of tasks in the timeout status.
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
   * The list of artifacts produced by the task, in JSON array string format. Each item contains fields such as path and kind. This field is an empty string or an empty array if no artifacts are produced.
   * 
   * @example
   * [{"path":"missions/daily-ops-mission/artifacts/report.md","kind":"add"}]
   */
  artifacts?: string;
  /**
   * @remarks
   * The ID of the blueprint that triggered the task.
   * 
   * @example
   * cron-daily-check
   */
  blueprintId?: string;
  /**
   * @remarks
   * The type of the blueprint that triggered the task. Valid values:
   * - cron: Scheduled trigger.
   * - calendar: Calendar trigger.
   * - event: Event trigger.
   * 
   * @example
   * cron
   */
  blueprintType?: string;
  /**
   * @remarks
   * The time when the task finished execution, in ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ). This field is empty if the task has not finished.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:02:15Z
   */
  endTime?: string;
  /**
   * @remarks
   * The error message when the task fails or encounters an exception. This field is empty if the task succeeds.
   * 
   * @example
   * Execution timed out
   */
  errorMessage?: string;
  /**
   * @remarks
   * The name of the mission to which the task belongs.
   * 
   * @example
   * daily-ops-mission
   */
  missionName?: string;
  /**
   * @remarks
   * The ID of the region where the task is executed.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The time when the task started execution, in ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ). This field is empty if the task has not started.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:00:02Z
   */
  startTime?: string;
  /**
   * @remarks
   * The current status of the task. Valid values:
   * - ready: Pending.
   * - running: Running.
   * - completed: Completed.
   * - failed: Failed.
   * - cancelled: Canceled.
   * - timeout: Timed out.
   * - suspended: Suspended.
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * The unique identifier of the task.
   * 
   * @example
   * v1_a1b2c3d4e5f678901234567890ab
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the thread associated with the task.
   * 
   * @example
   * thread-1a2b3c4d5e6f
   */
  threadId?: string;
  /**
   * @remarks
   * The title of the task.
   * 
   * @example
   * Daily inspection report
   */
  title?: string;
  /**
   * @remarks
   * The time when the task was triggered, in ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:00:00Z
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
   * The actual maximum number of records returned per page for this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor token for the next page. This field is empty if no more results are available.
   * 
   * @example
   * eyJpZCI6MTAwfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The summary of task counts by status for tasks that meet the filter conditions.
   */
  statusCounts?: ListTasksResponseBodyStatusCounts;
  /**
   * @remarks
   * The list of task details, sorted in descending order of trigger time.
   */
  tasks?: ListTasksResponseBodyTasks[];
  /**
   * @remarks
   * The total number of tasks that meet the filter conditions.
   * 
   * @example
   * 42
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

