// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetConversationMessagesResponseBodyDataExecutionError extends $dara.Model {
  /**
   * @remarks
   * The public error code of the system task execution, which can be used to distinguish timeouts from other execution failures.
   * 
   * @example
   * AGENT_EXECUTION_FAILED
   */
  code?: string;
  /**
   * @remarks
   * The cause of the failure that can be displayed to the user.
   * 
   * @example
   * This analysis could not be completed. Please try again later.
   */
  message?: string;
  /**
   * @remarks
   * The original request ID of the system task execution, which can be used to locate the failure.
   * 
   * @example
   * ma-exec-01jf8t2k6z1r3h5n7q9xb2cd4e
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the failed system task can be retried.
   */
  retryable?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
      retryable: 'retryable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      retryable: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConversationMessagesResponseBodyDataMessagesBlocks extends $dara.Model {
  /**
   * @remarks
   * The text content of the content block.
   * 
   * @example
   * Executing SQL query..
   */
  content?: string;
  /**
   * @remarks
   * The structured data of the content block, which varies depending on the type. For example, a progress block contains tool references, inputs and outputs, and execution duration, while an action block contains the details of the pending confirmation operation.
   * 
   * @example
   * {"tool":{"name":"sql_execute","label":"SQL Execute","callId":"call_9f8e7d6c5b4a39281706f5e4d3c2b1a0"},"input":{"sql":"SELECT ds, SUM(amount) AS total FROM sales WHERE ds >= \"20260801\" GROUP BY ds ORDER BY ds;"},"output":{"kind":"json","value":{"rowCount":30},"truncated":false},"timing":{"startedAt":1756284818000,"finishedAt":1756284825000,"durationMs":7000}}
   */
  data?: { [key: string]: any };
  /**
   * @remarks
   * The content block ID.
   * 
   * @example
   * progress_0123456789abcdef0123456789abcdef
   */
  id?: string;
  /**
   * @remarks
   * The role of the message to which the content block belongs, such as assistant.
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The source information of the content block, which may include the SQL statement used to generate the block, associated tables, and project name.
   * 
   * @example
   * {"projectName":"odps_project","sql":"SELECT ds, SUM(amount) AS total FROM sales WHERE ds >= \"20260801\" GROUP BY ds ORDER BY ds;","executionId":"20260827085338123abcdefg","tables":["odps_project.sales"],"generatedAt":1756284818}
   */
  source?: { [key: string]: any };
  /**
   * @remarks
   * The status of the content block. Valid values:
   * - ready: Ready.
   * - running: Running.
   * - completed: Completed.
   * - error: Error.
   * - cancelled: Cancelled.
   * - required: Pending confirmation.
   * - resolved: Resolved.
   * - rejected: Rejected.
   * - expired: Expired.
   * - partial: Partially completed.
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * The title of the content block.
   * 
   * @example
   * Execute SQL query
   */
  title?: string;
  /**
   * @remarks
   * The type of the content block. Valid values:
   * - table: Table.
   * - progress: Execution progress.
   * - reasoning: Reasoning process.
   * - action: Pending confirmation operation.
   * - agent_handoff: Agent handoff.
   * - chart: Chart.
   * - dashboard: Dashboard.
   * - report: Report.
   * - dataset: Dataset.
   * - sql: SQL.
   * - python: Python.
   * - maxframe: MaxFrame.
   * - udf: UDF.
   * 
   * @example
   * progress
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      data: 'data',
      id: 'id',
      role: 'role',
      source: 'source',
      status: 'status',
      title: 'title',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      data: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      id: 'string',
      role: 'string',
      source: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      status: 'string',
      title: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    if(this.source) {
      $dara.Model.validateMap(this.source);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConversationMessagesResponseBodyDataMessagesCommandSelection extends $dara.Model {
  /**
   * @remarks
   * The analysis mode for this turn. Valid values:
   * - standard: Standard mode.
   * - deep: Deep analysis mode.
   * 
   * @example
   * standard
   */
  analysisMode?: string;
  /**
   * @remarks
   * The ID of the selected preset command. This field is not returned if no command is selected.
   * 
   * @example
   * task.analyze
   */
  commandId?: string;
  /**
   * @remarks
   * The ID of the business domain associated with the command.
   * 
   * @example
   * domain-sales
   */
  domainId?: string;
  /**
   * @remarks
   * The name of the skill associated with the command.
   * 
   * @example
   * sales-analysis
   */
  skillName?: string;
  /**
   * @remarks
   * The command selection status. Valid values:
   * - accepted: Accepted.
   * - activated: Activated.
   * - rejected: Rejected.
   * 
   * @example
   * activated
   */
  status?: string;
  /**
   * @remarks
   * The ID of the turn to which the command selection belongs.
   * 
   * @example
   * 9f8e7d6c5b4a39281706f5e4d3c2b1a0
   */
  turnId?: string;
  /**
   * @remarks
   * The workflow plan draft saved for the current conversation turn. The plan field contains the collected configurations, the missing field lists the parameters that still need to be supplemented, and the planVersion field identifies the saved plan version.
   * 
   * @example
   * {"workflowId":"text-dedup","stage":"plan","plan":{"project":"demo_project","schema":"default","mode":"training"},"missing":["table","id","text"],"planVersion":"pv-example"}
   */
  workflowDraft?: { [key: string]: any };
  /**
   * @remarks
   * The workflow execution information for the current conversation turn. The executionId field identifies this execution, the planVersion field associates the plan used, the action field indicates the executed operation, and the status field indicates whether the execution is accepted, started, or succeeded.
   * 
   * @example
   * {"executionId":"run-0123456789abcdef0123456789abcdef","planVersion":"pv-example","action":"sample","status":"started"}
   */
  workflowExecution?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the Solutions workflow associated with the command.
   * 
   * @example
   * wf-sales-review
   */
  workflowId?: string;
  static names(): { [key: string]: string } {
    return {
      analysisMode: 'analysisMode',
      commandId: 'commandId',
      domainId: 'domainId',
      skillName: 'skillName',
      status: 'status',
      turnId: 'turnId',
      workflowDraft: 'workflowDraft',
      workflowExecution: 'workflowExecution',
      workflowId: 'workflowId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisMode: 'string',
      commandId: 'string',
      domainId: 'string',
      skillName: 'string',
      status: 'string',
      turnId: 'string',
      workflowDraft: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      workflowExecution: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      workflowId: 'string',
    };
  }

  validate() {
    if(this.workflowDraft) {
      $dara.Model.validateMap(this.workflowDraft);
    }
    if(this.workflowExecution) {
      $dara.Model.validateMap(this.workflowExecution);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConversationMessagesResponseBodyDataMessages extends $dara.Model {
  /**
   * @remarks
   * The presentation snapshot of the final reply, which includes segmented content and reference information used to render the final answer.
   * 
   * @example
   * {"version":1,"answerId":"answer:9f8e7d6c5b4a39281706f5e4d3c2b1a0","revision":1,"status":"completed","segments":[{"id":"answer:9f8e7d6c5b4a39281706f5e4d3c2b1a0:0","type":"markdown","text":"The analysis of sales trends over the past 30 days is as follows.\n\n"},{"id":"answer:9f8e7d6c5b4a39281706f5e4d3c2b1a0:1","type":"artifact_ref","state":"resolved","title":"Sales Trend Analysis Report for the Past 30 Days","artifactId":"01J5ZKQ8M7N2P4R6T8V0W2X4Y6","blockId":"report_0123456789abcdef0123456789abcdef","sha256":"a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0"}]}
   */
  answerPresentation?: { [key: string]: any };
  /**
   * @remarks
   * The list of structured content blocks of the message, which carry the reasoning process, execution progress, pending confirmation operations, and analysis artifacts.
   */
  blocks?: GetConversationMessagesResponseBodyDataMessagesBlocks[];
  /**
   * @remarks
   * The task command and display status selected by the server for this turn, which is used to restore the task entry point during history playback.
   */
  commandSelection?: GetConversationMessagesResponseBodyDataMessagesCommandSelection;
  /**
   * @remarks
   * The text content of the message.
   * 
   * @example
   * The analysis of sales trends over the past 30 days is complete. See the chart below for the results
   */
  content?: string;
  /**
   * @remarks
   * The time when the message was created. The time is displayed in UTC and follows the RFC 3339 format, such as 2026-08-27T08:53:38.000Z.
   * 
   * @example
   * 2026-08-27T08:53:38.000Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * msg_assistant_0123456789abcdef0123456789abcdef
   */
  id?: string;
  /**
   * @remarks
   * The name of the MaxCompute project associated with the message. This field is an empty string if no project is associated.
   * 
   * @example
   * odps_project
   */
  projectName?: string;
  /**
   * @remarks
   * The role of the message. Valid values:
   * - user: User message.
   * - assistant: Agent reply.
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The status of the message. Valid values:
   * - running: Generating.
   * - completed: Completed.
   * - failed: Failed.
   * - cancelled: Cancelled.
   * - partial: Partially completed.
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * The list of message timeline entries, which record text snippets and content block references in chronological order to restore the complete display of the message.
   */
  timeline?: { [key: string]: any }[];
  /**
   * @remarks
   * The ID of the turn to which the message belongs. Messages generated by the same request share the same turn.
   * 
   * @example
   * 9f8e7d6c5b4a39281706f5e4d3c2b1a0
   */
  turnId?: string;
  /**
   * @remarks
   * The workflow stage results associated with the current message. The workflowId field identifies the workflow, and the stage field identifies the stage. The remaining fields are determined by the workflow and stage. For example, text deduplication returns the collected configurations and the parameters that still need to be supplemented during the planning stage.
   * 
   * @example
   * {"workflowId":"text-dedup","stage":"plan","plan":{"project":"demo_project","schema":"default","mode":"training"},"missing":["table","id","text"]}
   */
  workflowResult?: { [key: string]: any };
  /**
   * @remarks
   * The data format version of the workflow results, which is used to parse workflowResult. The current version is 1.
   * 
   * @example
   * 1
   */
  workflowResultVersion?: number;
  static names(): { [key: string]: string } {
    return {
      answerPresentation: 'answerPresentation',
      blocks: 'blocks',
      commandSelection: 'commandSelection',
      content: 'content',
      createdAt: 'createdAt',
      id: 'id',
      projectName: 'projectName',
      role: 'role',
      status: 'status',
      timeline: 'timeline',
      turnId: 'turnId',
      workflowResult: 'workflowResult',
      workflowResultVersion: 'workflowResultVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answerPresentation: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      blocks: { 'type': 'array', 'itemType': GetConversationMessagesResponseBodyDataMessagesBlocks },
      commandSelection: GetConversationMessagesResponseBodyDataMessagesCommandSelection,
      content: 'string',
      createdAt: 'string',
      id: 'string',
      projectName: 'string',
      role: 'string',
      status: 'string',
      timeline: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      turnId: 'string',
      workflowResult: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      workflowResultVersion: 'number',
    };
  }

  validate() {
    if(this.answerPresentation) {
      $dara.Model.validateMap(this.answerPresentation);
    }
    if(Array.isArray(this.blocks)) {
      $dara.Model.validateArray(this.blocks);
    }
    if(this.commandSelection && typeof (this.commandSelection as any).validate === 'function') {
      (this.commandSelection as any).validate();
    }
    if(Array.isArray(this.timeline)) {
      $dara.Model.validateArray(this.timeline);
    }
    if(this.workflowResult) {
      $dara.Model.validateMap(this.workflowResult);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConversationMessagesResponseBodyDataRunRefresh extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of the runs that were successfully refreshed. A maximum of five IDs are returned.
   */
  refreshedRunIds?: string[];
  /**
   * @remarks
   * The refresh status. Valid values:
   * - refreshed: Refreshed.
   * - partial: Partially refreshed.
   * - unconfirmed: Unconfirmed.
   * - not_needed: No refresh needed.
   * 
   * @example
   * refreshed
   */
  status?: string;
  /**
   * @remarks
   * The list of IDs of the runs whose latest status could not be confirmed. A maximum of five IDs are returned.
   */
  unconfirmedRunIds?: string[];
  static names(): { [key: string]: string } {
    return {
      refreshedRunIds: 'refreshedRunIds',
      status: 'status',
      unconfirmedRunIds: 'unconfirmedRunIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      refreshedRunIds: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      unconfirmedRunIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.refreshedRunIds)) {
      $dara.Model.validateArray(this.refreshedRunIds);
    }
    if(Array.isArray(this.unconfirmedRunIds)) {
      $dara.Model.validateArray(this.unconfirmedRunIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConversationMessagesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The public failure information of the execution when reading a shared system scheduled task conversation.
   */
  executionError?: GetConversationMessagesResponseBodyDataExecutionError;
  /**
   * @remarks
   * The maximum number of entries to return for this request.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The list of messages, sorted by creation time.
   */
  messages?: GetConversationMessagesResponseBodyDataMessages[];
  /**
   * @remarks
   * The pagination token for the next page. An empty string indicates that no more data is available.
   * 
   * @example
   * eyJvZmZzZXQiOjUwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The refresh results of the analysis runs for this read operation. This field is returned only when the refreshRuns request parameter is set to true. It indicates the freshness of the refresh for this read operation and does not represent the execution results of the analysis jobs themselves.
   */
  runRefresh?: GetConversationMessagesResponseBodyDataRunRefresh;
  /**
   * @remarks
   * The current status of the conversation. Valid values:
   * - idle: Idle.
   * - running: Running.
   * - waiting_approval: Waiting for confirmation.
   * - completed: Completed.
   * - failed: Failed.
   * - cancelled: Cancelled.
   * 
   * @example
   * idle
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      executionError: 'executionError',
      maxResults: 'maxResults',
      messages: 'messages',
      nextToken: 'nextToken',
      runRefresh: 'runRefresh',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executionError: GetConversationMessagesResponseBodyDataExecutionError,
      maxResults: 'number',
      messages: { 'type': 'array', 'itemType': GetConversationMessagesResponseBodyDataMessages },
      nextToken: 'string',
      runRefresh: GetConversationMessagesResponseBodyDataRunRefresh,
      status: 'string',
    };
  }

  validate() {
    if(this.executionError && typeof (this.executionError as any).validate === 'function') {
      (this.executionError as any).validate();
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    if(this.runRefresh && typeof (this.runRefresh as any).validate === 'function') {
      (this.runRefresh as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetConversationMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The conversation message history and pagination information.
   */
  data?: GetConversationMessagesResponseBodyData;
  /**
   * @remarks
   * The error code. This field is not returned if the call is successful. If the call fails, a specific error code is returned to help identify the cause of the error.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is not returned if the call is successful. If the call fails, a human-readable error description is returned.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business status code. This field is not returned if the call is successful. If the call fails, the corresponding HTTP error code is returned, such as 400, 403, 404, or 500.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID, which uniquely identifies the request and can be used for troubleshooting and log correlation.
   * 
   * @example
   * A3F5B7C9-1D2E-4F6A-8B9C-0D1E2F3A4B5C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetConversationMessagesResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

