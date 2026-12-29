// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetYaoChiAgentResponseBodyFunctionCall extends $dara.Model {
  /**
   * @remarks
   * The arguments of the called tool.
   * 
   * @example
   * {"arg": "xxx"}
   */
  arguments?: string;
  /**
   * @remarks
   * The tool ID.
   * 
   * @example
   * 12345
   */
  id?: string;
  /**
   * @remarks
   * The name of the called tool.
   * 
   * @example
   * sqlReview
   */
  name?: string;
  /**
   * @remarks
   * The tool invoke status.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      arguments: 'Arguments',
      id: 'Id',
      name: 'Name',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arguments: 'string',
      id: 'string',
      name: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetYaoChiAgentResponseBodySubAgentCall extends $dara.Model {
  /**
   * @remarks
   * The status of the sub-agent.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The sub-agent ID.
   * 
   * @example
   * 12345
   */
  subAgentId?: string;
  /**
   * @remarks
   * The name of the sub-agent.
   * 
   * @example
   * XX Agent
   */
  subAgentName?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'Status',
      subAgentId: 'SubAgentId',
      subAgentName: 'SubAgentName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
      subAgentId: 'string',
      subAgentName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetYaoChiAgentResponseBodyUiFunctionCall extends $dara.Model {
  /**
   * @remarks
   * The arguments for the card tool.
   * 
   * @example
   * {"arg": "xxx"}
   */
  argsText?: string;
  /**
   * @remarks
   * The name of the card tool.
   * 
   * @example
   * card
   */
  toolName?: string;
  static names(): { [key: string]: string } {
    return {
      argsText: 'ArgsText',
      toolName: 'ToolName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      argsText: 'string',
      toolName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetYaoChiAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The structured content of the activity card. The format is determined by ActivityType.
   * 
   * @example
   * {"questions":["How do I view slow SQL statements?"]}
   */
  activityContent?: any;
  /**
   * @remarks
   * The type identifier of the activity card.
   * 
   * @example
   * yaochi.suggested_questions.v1
   */
  activityType?: string;
  /**
   * @remarks
   * The error code in the error event.
   * 
   * @example
   * RUN_CONFLICT
   */
  code?: string;
  /**
   * @remarks
   * The response content.
   * 
   * @example
   * I see you have several PolarDB instances, and I will
   */
  content?: string;
  /**
   * @remarks
   * The incremental content of the current event. For text events, this is the appended text. For status events, this can be a patch array.
   * 
   * @example
   * Query completed
   */
  delta?: any;
  /**
   * @remarks
   * The description of the subtask.
   * 
   * @example
   * Query the running status of the instance
   */
  description?: string;
  /**
   * @remarks
   * The encrypted value associated with the specified message or tool invoke.
   * 
   * @example
   * encrypted-example
   */
  encryptedValue?: string;
  /**
   * @remarks
   * The message ID or tool invoke ID associated with the encrypted value.
   * 
   * @example
   * msg-1
   */
  entityId?: string;
  /**
   * @remarks
   * The event data in the raw event wrapper.
   * 
   * @example
   * {"status":"completed"}
   */
  event?: any;
  /**
   * @remarks
   * The tool invoke list.
   */
  functionCall?: GetYaoChiAgentResponseBodyFunctionCall[];
  /**
   * @remarks
   * The input information carried by the run start event.
   * 
   * @example
   * {"messages":[{"id":"u1","role":"user","content":"Hello"}]}
   */
  input?: any;
  /**
   * @remarks
   * The description of the error event.
   * 
   * @example
   * The session is temporarily unavailable
   */
  message?: string;
  /**
   * @remarks
   * The ID of the message associated with the current event.
   * 
   * @example
   * msg-1
   */
  messageId?: string;
  /**
   * @remarks
   * The array of messages in the message snapshot.
   * 
   * @example
   * [{"id":"u1","role":"user","content":"Hello"}]
   */
  messages?: any;
  /**
   * @remarks
   * The name of the custom event or subtask.
   * 
   * @example
   * instance_check
   */
  name?: string;
  /**
   * @remarks
   * The end status and related information of the current run.
   * 
   * @example
   * {"type":"success"}
   */
  outcome?: any;
  /**
   * @remarks
   * The parent ID. This field exists only when the message is generated by a sub-agent, and its value is the sub-agent ID.
   * 
   * @example
   * 12345
   */
  parentId?: string;
  /**
   * @remarks
   * The ID of the parent message that initiated the current tool invoke or subtask.
   * 
   * @example
   * msg-1
   */
  parentMessageId?: string;
  /**
   * @remarks
   * The ID of the parent run.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440001
   */
  parentRunId?: string;
  /**
   * @remarks
   * The run ID of the parent sub-agent.
   * 
   * @example
   * sub-1
   */
  parentSubagentRunId?: string;
  /**
   * @remarks
   * The tool invoke ID that initiated the current subtask.
   * 
   * @example
   * call-1
   */
  parentToolCallId?: string;
  /**
   * @remarks
   * The array of JSON Patch operations that sequentially update the content of the activity card.
   * 
   * @example
   * [{"op":"replace","path":"/questions/0","value":"How do I view bills?"}]
   */
  patch?: any;
  /**
   * @remarks
   * The cloud service type.
   * 
   * @example
   * polardb
   */
  product?: string;
  /**
   * @remarks
   * The query ID. This value is the same as the QueryId request parameter.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-xxxxxxxxxxxx
   */
  queryId?: string;
  /**
   * @remarks
   * The supplementary information attached to the event, which may include the tool execution status.
   * 
   * @example
   * {"toolState":"success"}
   */
  rawEvent?: any;
  /**
   * @remarks
   * The model reasoning content.
   * 
   * @example
   * The user wants to know if there are any abnormalities, so I should first
   */
  reasoningContent?: string;
  /**
   * @remarks
   * Specifies whether to replace the existing activity content with a new snapshot. A value of true indicates that the content is replaced.
   * 
   * @example
   * true
   */
  replace?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 7172BECE-588A-5961-8126-C216E16B****
   */
  requestId?: string;
  /**
   * @remarks
   * The result data carried by the run or subtask end event.
   * 
   * @example
   * {"status":"completed"}
   */
  result?: any;
  /**
   * @remarks
   * The sender role of the current message.
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The run ID of the current conversation turn, which corresponds to the QueryId.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440002
   */
  runId?: string;
  /**
   * @remarks
   * The sequence number of the event within the current turn. This number is used for sorting and resuming interrupted connections.
   * 
   * @example
   * 12
   */
  sequence?: number;
  /**
   * @remarks
   * The session ID. This value is the same as the SessionId request parameter.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-xxxxxxxxxxxx
   */
  sessionId?: string;
  /**
   * @remarks
   * The complete snapshot of the current state.
   * 
   * @example
   * {"status":"running"}
   */
  snapshot?: any;
  /**
   * @remarks
   * The source of the raw event.
   * 
   * @example
   * yaochi
   */
  source?: string;
  /**
   * @remarks
   * The name of the current execution step.
   * 
   * @example
   * Query instance
   */
  stepName?: string;
  /**
   * @remarks
   * The list of sub-agent call information.
   */
  subAgentCall?: GetYaoChiAgentResponseBodySubAgentCall[];
  /**
   * @remarks
   * The run ID of the current sub-agent.
   * 
   * @example
   * sub-2
   */
  subagentRunId?: string;
  /**
   * @remarks
   * The entity type associated with the encrypted value, which can be message or tool-call.
   * 
   * @example
   * message
   */
  subtype?: string;
  /**
   * @remarks
   * The conversation thread ID, which corresponds to the SessionId.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  threadId?: string;
  /**
   * @remarks
   * The timestamp when the event was generated, in milliseconds.
   * 
   * @example
   * 1797823438000
   */
  timestamp?: number;
  /**
   * @remarks
   * The display title associated with the event.
   * 
   * @example
   * Instance query
   */
  title?: string;
  /**
   * @remarks
   * The tool invoke ID, which is used to associate events from the same invoke.
   * 
   * @example
   * call-1
   */
  toolCallId?: string;
  /**
   * @remarks
   * The name of the called tool.
   * 
   * @example
   * search_skills
   */
  toolCallName?: string;
  /**
   * @remarks
   * The AG-UI event type. This type is used to determine which fields are included in the current event.
   * 
   * @example
   * TEXT_MESSAGE_CONTENT
   */
  type?: string;
  /**
   * @remarks
   * The card tool invoke list.
   */
  uiFunctionCall?: GetYaoChiAgentResponseBodyUiFunctionCall[];
  /**
   * @remarks
   * The model usage information for the current run.
   * 
   * @example
   * [{"model":"example","inputTokens":12,"outputTokens":8}]
   */
  usage?: any;
  /**
   * @remarks
   * The data carried by the custom event. The format is determined by the event name.
   * 
   * @example
   * {"status":"running"}
   */
  value?: any;
  static names(): { [key: string]: string } {
    return {
      activityContent: 'ActivityContent',
      activityType: 'ActivityType',
      code: 'Code',
      content: 'Content',
      delta: 'Delta',
      description: 'Description',
      encryptedValue: 'EncryptedValue',
      entityId: 'EntityId',
      event: 'Event',
      functionCall: 'FunctionCall',
      input: 'Input',
      message: 'Message',
      messageId: 'MessageId',
      messages: 'Messages',
      name: 'Name',
      outcome: 'Outcome',
      parentId: 'ParentId',
      parentMessageId: 'ParentMessageId',
      parentRunId: 'ParentRunId',
      parentSubagentRunId: 'ParentSubagentRunId',
      parentToolCallId: 'ParentToolCallId',
      patch: 'Patch',
      product: 'Product',
      queryId: 'QueryId',
      rawEvent: 'RawEvent',
      reasoningContent: 'ReasoningContent',
      replace: 'Replace',
      requestId: 'RequestId',
      result: 'Result',
      role: 'Role',
      runId: 'RunId',
      sequence: 'Sequence',
      sessionId: 'SessionId',
      snapshot: 'Snapshot',
      source: 'Source',
      stepName: 'StepName',
      subAgentCall: 'SubAgentCall',
      subagentRunId: 'SubagentRunId',
      subtype: 'Subtype',
      threadId: 'ThreadId',
      timestamp: 'Timestamp',
      title: 'Title',
      toolCallId: 'ToolCallId',
      toolCallName: 'ToolCallName',
      type: 'Type',
      uiFunctionCall: 'UiFunctionCall',
      usage: 'Usage',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activityContent: 'any',
      activityType: 'string',
      code: 'string',
      content: 'string',
      delta: 'any',
      description: 'string',
      encryptedValue: 'string',
      entityId: 'string',
      event: 'any',
      functionCall: { 'type': 'array', 'itemType': GetYaoChiAgentResponseBodyFunctionCall },
      input: 'any',
      message: 'string',
      messageId: 'string',
      messages: 'any',
      name: 'string',
      outcome: 'any',
      parentId: 'string',
      parentMessageId: 'string',
      parentRunId: 'string',
      parentSubagentRunId: 'string',
      parentToolCallId: 'string',
      patch: 'any',
      product: 'string',
      queryId: 'string',
      rawEvent: 'any',
      reasoningContent: 'string',
      replace: 'boolean',
      requestId: 'string',
      result: 'any',
      role: 'string',
      runId: 'string',
      sequence: 'number',
      sessionId: 'string',
      snapshot: 'any',
      source: 'string',
      stepName: 'string',
      subAgentCall: { 'type': 'array', 'itemType': GetYaoChiAgentResponseBodySubAgentCall },
      subagentRunId: 'string',
      subtype: 'string',
      threadId: 'string',
      timestamp: 'number',
      title: 'string',
      toolCallId: 'string',
      toolCallName: 'string',
      type: 'string',
      uiFunctionCall: { 'type': 'array', 'itemType': GetYaoChiAgentResponseBodyUiFunctionCall },
      usage: 'any',
      value: 'any',
    };
  }

  validate() {
    if(Array.isArray(this.functionCall)) {
      $dara.Model.validateArray(this.functionCall);
    }
    if(Array.isArray(this.subAgentCall)) {
      $dara.Model.validateArray(this.subAgentCall);
    }
    if(Array.isArray(this.uiFunctionCall)) {
      $dara.Model.validateArray(this.uiFunctionCall);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

