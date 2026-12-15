// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCopilotSessionResponseBodyDataActiveTurn extends $dara.Model {
  /**
   * @remarks
   * The time when the execution was created. The time is in ISO 8601 format and includes the time zone offset.
   * 
   * @example
   * 2026-10-29T10:01:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The time when the execution finished. The time is in ISO 8601 format and includes the time zone offset. If the execution has not finished, the value is null.
   * 
   * @example
   * 2026-10-29T10:02:00+08:00
   */
  finishedAt?: string;
  /**
   * @remarks
   * The cumulative number of input tokens consumed during this execution.
   * 
   * @example
   * 1200
   */
  inputTokens?: number;
  /**
   * @remarks
   * The cumulative number of output tokens generated during this execution.
   * 
   * @example
   * 80
   */
  outputTokens?: number;
  /**
   * @remarks
   * The ID of the form that is waiting for user input. Use this value when submitting user input. If no form is pending submission, the value is null.
   * 
   * @example
   * form-001
   */
  pendingInputId?: string;
  /**
   * @remarks
   * The execution status.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The execution ID. Use this value to submit user input, reconnect to the event stream, or stop the execution.
   * 
   * @example
   * d71fc5ceac2949f39a264c8a585f3148
   */
  turnId?: string;
  /**
   * @remarks
   * The time when the execution was updated. The time is in ISO 8601 format and includes the time zone offset.
   * 
   * @example
   * 2026-10-29T10:01:30+08:00
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      finishedAt: 'finishedAt',
      inputTokens: 'inputTokens',
      outputTokens: 'outputTokens',
      pendingInputId: 'pendingInputId',
      status: 'status',
      turnId: 'turnId',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      finishedAt: 'string',
      inputTokens: 'number',
      outputTokens: 'number',
      pendingInputId: 'string',
      status: 'string',
      turnId: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCopilotSessionResponseBodyDataLastTurn extends $dara.Model {
  /**
   * @remarks
   * The time when the execution was created. The time is in ISO 8601 format and includes the time zone offset.
   * 
   * @example
   * 2026-10-29T10:01:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The time when the execution finished. The time is in ISO 8601 format and includes the time zone offset. If the execution has not finished, the value is null.
   * 
   * @example
   * 2026-10-29T10:01:00+08:00
   */
  finishedAt?: string;
  /**
   * @remarks
   * The cumulative number of input tokens consumed during this execution.
   * 
   * @example
   * 1200
   */
  inputTokens?: number;
  /**
   * @remarks
   * The cumulative number of output tokens generated during this execution.
   * 
   * @example
   * 80
   */
  outputTokens?: number;
  /**
   * @remarks
   * The ID of the form that is waiting for user input.
   * 
   * @example
   * form-001
   */
  pendingInputId?: string;
  /**
   * @remarks
   * The execution status.
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * The execution ID.
   * 
   * @example
   * d71fc5ceac2949f39a264c8a585f3148
   */
  turnId?: string;
  /**
   * @remarks
   * The time when the execution was updated. The time is in ISO 8601 format and includes the time zone offset.
   * 
   * @example
   * 2026-10-29T10:01:00+08:00
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      finishedAt: 'finishedAt',
      inputTokens: 'inputTokens',
      outputTokens: 'outputTokens',
      pendingInputId: 'pendingInputId',
      status: 'status',
      turnId: 'turnId',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      finishedAt: 'string',
      inputTokens: 'number',
      outputTokens: 'number',
      pendingInputId: 'string',
      status: 'string',
      turnId: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCopilotSessionResponseBodyDataScheduledTask extends $dara.Model {
  /**
   * @remarks
   * The ID of this scheduled execution, which is used to distinguish different trigger records of the same scheduled task.
   * 
   * @example
   * run-example-001
   */
  runId?: string;
  /**
   * @remarks
   * The scheduled trigger time. The time is in ISO 8601 format and includes the time zone offset.
   * 
   * @example
   * 2026-10-29T09:00:00+08:00
   */
  scheduledAt?: string;
  /**
   * @remarks
   * The time when Copilot started processing this schedule. The time is in ISO 8601 format and includes the time zone offset.
   * 
   * @example
   * 2026-10-29T09:00:00+08:00
   */
  startedAt?: string;
  /**
   * @remarks
   * The ID of the associated scheduled task.
   * 
   * @example
   * 42
   */
  taskId?: number;
  /**
   * @remarks
   * The task name when the scheduled task was triggered. Subsequent changes to the task name do not affect this value.
   * 
   * @example
   * Daily inspection
   */
  taskName?: string;
  /**
   * @remarks
   * The scheduling time zone of the scheduled task.
   * 
   * @example
   * Asia/Shanghai
   */
  timezone?: string;
  static names(): { [key: string]: string } {
    return {
      runId: 'runId',
      scheduledAt: 'scheduledAt',
      startedAt: 'startedAt',
      taskId: 'taskId',
      taskName: 'taskName',
      timezone: 'timezone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      runId: 'string',
      scheduledAt: 'string',
      startedAt: 'string',
      taskId: 'number',
      taskName: 'string',
      timezone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCopilotSessionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The information about the current active execution.
   */
  activeTurn?: CreateCopilotSessionResponseBodyDataActiveTurn;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-10-29T10:00:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The cursor of the latest persisted event in the session. For a newly created session that has no events, the value is "0". This field is a decimal string.
   * 
   * @example
   * 0
   */
  cursor?: string;
  /**
   * @remarks
   * The information about the latest execution.
   */
  lastTurn?: CreateCopilotSessionResponseBodyDataLastTurn;
  /**
   * @remarks
   * The session name. If not specified, the value is New Session.
   * 
   * @example
   * Troubleshoot CPU load
   */
  name?: string;
  /**
   * @remarks
   * The information about the associated scheduled task.
   */
  scheduledTask?: CreateCopilotSessionResponseBodyDataScheduledTask;
  /**
   * @remarks
   * The session ID. Use this value to send messages, query, update, or delete the session later.
   * 
   * @example
   * c356bc310e4345c3a602a2912322ad21
   */
  sessionId?: string;
  /**
   * @remarks
   * The session source. Valid values: openapi for active calls, cron for scheduled tasks, im_dingtalk for DingTalk, im_feishu for Lark, and alert for alerts. The session created by this operation is openapi.
   * 
   * @example
   * openapi
   */
  sessionType?: string;
  /**
   * @remarks
   * The session status. The session created by this operation is active, which indicates that the session is available. It does not indicate that the agent is executing a task.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2026-10-29T10:00:00+08:00
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      activeTurn: 'activeTurn',
      createdAt: 'createdAt',
      cursor: 'cursor',
      lastTurn: 'lastTurn',
      name: 'name',
      scheduledTask: 'scheduledTask',
      sessionId: 'sessionId',
      sessionType: 'sessionType',
      status: 'status',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeTurn: CreateCopilotSessionResponseBodyDataActiveTurn,
      createdAt: 'string',
      cursor: 'string',
      lastTurn: CreateCopilotSessionResponseBodyDataLastTurn,
      name: 'string',
      scheduledTask: CreateCopilotSessionResponseBodyDataScheduledTask,
      sessionId: 'string',
      sessionType: 'string',
      status: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    if(this.activeTurn && typeof (this.activeTurn as any).validate === 'function') {
      (this.activeTurn as any).validate();
    }
    if(this.lastTurn && typeof (this.lastTurn as any).validate === 'function') {
      (this.lastTurn as any).validate();
    }
    if(this.scheduledTask && typeof (this.scheduledTask as any).validate === 'function') {
      (this.scheduledTask as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCopilotSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: CreateCopilotSessionResponseBodyData;
  /**
   * @remarks
   * The error message.
   * - If `code == Success`, this field is empty.
   * - Otherwise, this field contains the request error message.
   * 
   * @example
   * ""
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which can be used for end-to-end diagnostics.
   * 
   * @example
   * 5BC79EF5-798B-5499-9683-4E14EBBBF712
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateCopilotSessionResponseBodyData,
      message: 'string',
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

