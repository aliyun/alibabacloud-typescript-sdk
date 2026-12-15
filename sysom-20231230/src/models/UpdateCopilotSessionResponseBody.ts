// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCopilotSessionResponseBodyDataActiveTurn extends $dara.Model {
  /**
   * @remarks
   * The time when the current execution turn was created. The time is in the ISO 8601 format.
   * 
   * @example
   * 2026-09-09T09:00:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The time when the execution ended. The time is in the ISO 8601 format. This field is empty if the execution has not ended.
   * 
   * @example
   * 2026-09-09T09:03:00+08:00
   */
  finishedAt?: string;
  /**
   * @remarks
   * The cumulative number of input tokens for the current turn. This is not the incremental usage for the current event.
   * 
   * @example
   * 1200
   */
  inputTokens?: number;
  /**
   * @remarks
   * The cumulative number of output tokens for the current turn.
   * 
   * @example
   * 80
   */
  outputTokens?: number;
  /**
   * @remarks
   * The ID of the form that is currently waiting for user input. This ID is used when submitting user input. This field is empty when no form is pending.
   * 
   * @example
   * iso-boot-validation
   */
  pendingInputId?: string;
  /**
   * @remarks
   * The execution status. Valid values: running: The execution is in progress; waiting_input: waiting for user input; cancelling: The execution is being canceled; completed: The execution is completed; failed: The execution failed; cancelled: The execution is canceled; outcome_unknown: The outcome is unknown, and the execution may still occupy the session and should not be automatically rerun.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the current execution turn. You can use this ID to submit user input, reconnect, or stop the execution.
   * 
   * @example
   * t001
   */
  turnId?: string;
  /**
   * @remarks
   * The time when the current execution turn was last updated. The time is in the ISO 8601 format.
   * 
   * @example
   * 2026-09-09T09:02:00+08:00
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

export class UpdateCopilotSessionResponseBodyDataLastTurn extends $dara.Model {
  /**
   * @remarks
   * The time when the current execution turn was created. The time is in the ISO 8601 format.
   * 
   * @example
   * 2026-09-09T09:00:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The time when the execution ended. The time is in the ISO 8601 format. This field is empty if the execution has not ended.
   * 
   * @example
   * 2026-09-09T09:03:00+08:00
   */
  finishedAt?: string;
  /**
   * @remarks
   * The cumulative number of input tokens for the current turn. This is not the incremental usage for the current event.
   * 
   * @example
   * 1200
   */
  inputTokens?: number;
  /**
   * @remarks
   * The cumulative number of output tokens for the current turn.
   * 
   * @example
   * 80
   */
  outputTokens?: number;
  /**
   * @remarks
   * The ID of the form that is currently waiting for user input. This ID is used when submitting user input. This field is empty when no form is pending.
   * 
   * @example
   * iso-boot-validation
   */
  pendingInputId?: string;
  /**
   * @remarks
   * The execution status. Valid values: running: The execution is in progress; waiting_input: waiting for user input; cancelling: The execution is being canceled; completed: The execution is completed; failed: The execution failed; cancelled: The execution is canceled; outcome_unknown: The outcome is unknown, and the execution may still occupy the session and should not be automatically rerun.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The ID of the current execution turn. You can use this ID to submit user input, reconnect, or stop the execution.
   * 
   * @example
   * t001
   */
  turnId?: string;
  /**
   * @remarks
   * The time when the current execution turn was last updated. The time is in the ISO 8601 format.
   * 
   * @example
   * 2026-09-09T09:02:00+08:00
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

export class UpdateCopilotSessionResponseBodyDataScheduledTask extends $dara.Model {
  /**
   * @remarks
   * The ID of this scheduled execution. Multiple triggers of the same scheduled task use different runIds.
   * 
   * @example
   * run-example-001
   */
  runId?: string;
  /**
   * @remarks
   * The scheduled trigger time. The time is in the ISO 8601 format with a time zone. This field is empty when no record exists.
   * 
   * @example
   * 2026-09-09T01:00:00+00:00
   */
  scheduledAt?: string;
  /**
   * @remarks
   * The time when Copilot started processing this schedule. The time is in the ISO 8601 format with a time zone. This is not the time when the model outputs the first token.
   * 
   * @example
   * 2026-09-09T01:00:03+00:00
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
   * The name of the scheduled task at the time of this trigger.
   * 
   * @example
   * Daily inspection
   */
  taskName?: string;
  /**
   * @remarks
   * The scheduling time zone of the scheduled task, such as Asia/Shanghai.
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

export class UpdateCopilotSessionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The summary of the execution that currently occupies the session. This field is empty when no active execution is in progress. An execution with an unknown outcome may still occupy the session.
   */
  activeTurn?: UpdateCopilotSessionResponseBodyDataActiveTurn;
  /**
   * @remarks
   * The time when the session was created. The time is in the ISO 8601 format.
   * 
   * @example
   * 2026-09-09T09:00:00+08:00
   */
  createdAt?: string;
  /**
   * @remarks
   * The latest persisted event cursor for the current session, returned as a decimal string. The value is 0 when no events exist. This value does not represent the position consumed by the client.
   * 
   * @example
   * 12
   */
  cursor?: string;
  /**
   * @remarks
   * The summary of the most recent execution. This field is empty if no execution has ever occurred. If the most recent execution has not ended, this field may point to the same execution as activeTurn.
   */
  lastTurn?: UpdateCopilotSessionResponseBodyDataLastTurn;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * CPU load troubleshooting
   */
  name?: string;
  /**
   * @remarks
   * The snapshot information when the scheduled task is triggered. This field is returned only for scheduled task sessions and is empty for sessions from other sources. Subsequent renaming or deletion of the task does not change the historical snapshot.
   */
  scheduledTask?: UpdateCopilotSessionResponseBodyDataScheduledTask;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * s001
   */
  sessionId?: string;
  /**
   * @remarks
   * The source from which the session was created. Valid values: openapi: active call; cron: scheduled task; im_dingtalk: DingTalk; im_feishu: Lark; alert: alert. This value is determined by the server and is not changed by subsequent follow-up questions.
   * 
   * @example
   * openapi
   */
  sessionType?: string;
  /**
   * @remarks
   * The session status. Valid values: active: not archived; archived: archived. This field does not indicate whether the execution has ended.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * The time when the session was last updated. The time is in the ISO 8601 format.
   * 
   * @example
   * 2026-09-09T09:02:00+08:00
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
      activeTurn: UpdateCopilotSessionResponseBodyDataActiveTurn,
      createdAt: 'string',
      cursor: 'string',
      lastTurn: UpdateCopilotSessionResponseBodyDataLastTurn,
      name: 'string',
      scheduledTask: UpdateCopilotSessionResponseBodyDataScheduledTask,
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

export class UpdateCopilotSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned status code. A value of Success indicates that the request is successful. Other values indicate that the request failed.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: UpdateCopilotSessionResponseBodyData;
  /**
   * @remarks
   * The error message. If the code is Success, this field is empty. Otherwise, this field contains the error message of the request.
   * 
   * @example
   * Service temporarily unavailable
   */
  message?: string;
  /**
   * @remarks
   * The request ID. You can use this ID for end-to-end diagnostics.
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
      data: UpdateCopilotSessionResponseBodyData,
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

