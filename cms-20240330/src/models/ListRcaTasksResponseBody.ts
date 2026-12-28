// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRcaTasksResponseBodyTaskList extends $dara.Model {
  /**
   * @remarks
   * The alert identifier associated with the task that is directly triggered by an alert. The format is alert rule ID:alert flow ID. This field is empty in incident scenarios.
   * 
   * @example
   * 71f046c8-5e2b-4d93-8a1c-c457957a8f0c:6a9c1ce2d8f54a83b073e9d44f
   */
  alertId?: string;
  /**
   * @remarks
   * The summary of the root cause analysis results, returned as a JSON string. The hasDiagnosisReport field indicates whether a diagnostic report is included. The notificationContent field is returned when text is available, and the content is the diagnostic report or analysis text.
   * 
   * @example
   * {"version":1,"hasDiagnosisReport":false,"notificationContent":"Alert context check completed."}
   */
  analysisResult?: string;
  /**
   * @remarks
   * The name of the digital employee that executes the root cause analysis task.
   * 
   * @example
   * apsara-ops
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The error message recorded when the root cause analysis task fails.
   * 
   * @example
   * RCA analysis timed out: The task ran for 21 minutes, exceeding the maximum duration of 20 minutes. Try analyzing again
   */
  errorMessage?: string;
  /**
   * @remarks
   * The incident identifier associated with the task. For tasks directly triggered by alerts, the associated identifier is in the format of alert-<alert rule ID>:<alert flow ID>.
   * 
   * @example
   * alert-71f046c8-5e2b-4d93-8a1c-c457957a8f0c:6a9c1ce2d8f54a83b073e9d44f
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The region ID of the root cause analysis task.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the root cause analysis task. Valid values:
   * - pending: The task is pending.
   * - analyzing: The task is being analyzed.
   * - completed: The task is completed.
   * - failed: The task failed.
   * 
   * @example
   * failed
   */
  status?: string;
  /**
   * @remarks
   * The ID of the root cause analysis task. You can use this value as the taskId request parameter to query the task.
   * 
   * @example
   * 8c61dd4f-3a27-4d54-b2a7-329b33d2617c
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the session used by the digital employee to perform root cause analysis.
   * 
   * @example
   * thread-ab12cd-e3f45a6b7c8d9
   */
  threadId?: string;
  /**
   * @remarks
   * The time when the task was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1797559200000
   */
  time?: number;
  /**
   * @remarks
   * The trigger method of the task. Valid values:
   * - manual: The task is manually triggered.
   * - auto: The task is automatically triggered.
   * 
   * @example
   * auto
   */
  triggerSource?: string;
  /**
   * @remarks
   * The name of the workspace to which the root cause analysis task belongs.
   * 
   * @example
   * test-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertId: 'alertId',
      analysisResult: 'analysisResult',
      digitalEmployeeName: 'digitalEmployeeName',
      errorMessage: 'errorMessage',
      incidentUuid: 'incidentUuid',
      regionId: 'regionId',
      status: 'status',
      taskId: 'taskId',
      threadId: 'threadId',
      time: 'time',
      triggerSource: 'triggerSource',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertId: 'string',
      analysisResult: 'string',
      digitalEmployeeName: 'string',
      errorMessage: 'string',
      incidentUuid: 'string',
      regionId: 'string',
      status: 'string',
      taskId: 'string',
      threadId: 'string',
      time: 'number',
      triggerSource: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListRcaTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maxResults Settings value returned for the current paged query when paging is used. If you query a single node by taskId, 1 is returned.
   * 
   * @example
   * 2
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor for the next page. If a value is returned, pass it as the nextToken parameter in the next request.
   * 
   * @example
   * cmNhLXBhZ2UtMi1zYW1wbGU=
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 3FA85F64-5717-4562-B3FC-2C963F66AFA6
   */
  requestId?: string;
  /**
   * @remarks
   * The list of root cause analysis tasks returned in the current query. Each element represents a task.
   */
  taskList?: ListRcaTasksResponseBodyTaskList[];
  /**
   * @remarks
   * The total number of tasks that meet the query conditions. If you query a task by taskId and the task is found, the value 1 is returned.
   * 
   * @example
   * 3
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      taskList: 'taskList',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      taskList: { 'type': 'array', 'itemType': ListRcaTasksResponseBodyTaskList },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.taskList)) {
      $dara.Model.validateArray(this.taskList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

