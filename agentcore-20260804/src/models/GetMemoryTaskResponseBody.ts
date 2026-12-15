// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMemoryTaskResponseBodyDataChanges extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the memory.
   * 
   * This parameter is required.
   * 
   * @example
   * mem-2f5f9c5a8d0e4c3b
   */
  memoryId?: string;
  /**
   * @remarks
   * The memory change type. ADD indicates an addition. UPDATE indicates an update. DELETE indicates a deletion.
   * 
   * This parameter is required.
   * 
   * @example
   * ADD
   */
  operation?: string;
  static names(): { [key: string]: string } {
    return {
      memoryId: 'memoryId',
      operation: 'operation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memoryId: 'string',
      operation: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataError extends $dara.Model {
  /**
   * @remarks
   * The task error code.
   * 
   * This parameter is required.
   * 
   * @example
   * UnknownError
   */
  code?: string;
  /**
   * @remarks
   * The task error message.
   * 
   * This parameter is required.
   * 
   * @example
   * Memory extraction failed.
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataInputEventsDataContent extends $dara.Model {
  /**
   * @remarks
   * The tool invoke parameters. This field is required for tool_call content blocks and supports JSON values.
   * 
   * @example
   * {"city":"Hangzhou"}
   */
  arguments?: any;
  /**
   * @remarks
   * The tool invoke identifier. This field is required for tool_call content blocks and is used to associate subsequent tool messages.
   * 
   * @example
   * call-001
   */
  callId?: string;
  /**
   * @remarks
   * The data format identifier for an opaque content block. This field is required and must be a non-empty string.
   * 
   * @example
   * application/json
   */
  format?: string;
  /**
   * @remarks
   * The tool name. This field is required for the tool_call type.
   * 
   * @example
   * get_weather
   */
  name?: string;
  /**
   * @remarks
   * The text for a text or reasoning content block. This field is required and can be an empty string.
   * 
   * @example
   * The user likes hiking
   */
  text?: string;
  /**
   * @remarks
   * The message content block type. Valid values: text, reasoning, tool_call, json, and opaque.
   * 
   * This parameter is required.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The data carried by the content block. This field is required for json and opaque content blocks and supports JSON values.
   * 
   * @example
   * {"preference":"Hiking"}
   */
  value?: any;
  static names(): { [key: string]: string } {
    return {
      arguments: 'arguments',
      callId: 'callId',
      format: 'format',
      name: 'name',
      text: 'text',
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arguments: 'any',
      callId: 'string',
      format: 'string',
      name: 'string',
      text: 'string',
      type: 'string',
      value: 'any',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataInputEventsDataParentScope extends $dara.Model {
  /**
   * @remarks
   * The agent identifier defined by the caller. If provided, this field cannot be empty and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * agent-001
   */
  agentId?: string;
  /**
   * @remarks
   * The session identifier defined by the caller. If provided, this field cannot be empty and can contain up to 128 UTF-8 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * session-001
   */
  sessionId?: string;
  /**
   * @remarks
   * The business team identifier defined by the caller. If provided, this field cannot be empty and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * team-001
   */
  teamId?: string;
  /**
   * @remarks
   * The business user identifier defined by the caller. If provided, this field cannot be empty and can contain up to 128 UTF-8 bytes.
   * 
   * @example
   * user-001
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      sessionId: 'sessionId',
      teamId: 'teamId',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      sessionId: 'string',
      teamId: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataInputEventsData extends $dara.Model {
  /**
   * @remarks
   * The tool invoke identifier. It is used to associate the tool invoke with its response message.
   * 
   * @example
   * call-001
   */
  callId?: string;
  /**
   * @remarks
   * The list of message content blocks. This field is required and can be an empty array.
   */
  content?: GetMemoryTaskResponseBodyDataInputEventsDataContent[];
  /**
   * @remarks
   * The list of visible event identifiers referenced by the summary. This field cannot be empty.
   */
  eventIds?: string[];
  /**
   * @remarks
   * The event identifier in the parent session that serves as the cutoff position for historical references.
   * 
   * @example
   * evt-2f5f9c5a8d0e4c3b
   */
  parentEventId?: string;
  /**
   * @remarks
   * The complete association scope of the parent session. Each dimension must match the dimensions specified when the parent session was created.
   */
  parentScope?: GetMemoryTaskResponseBodyDataInputEventsDataParentScope;
  /**
   * @remarks
   * The message role. Valid values: system, developer, user, assistant, and tool. If the role is tool, callId must also be provided.
   * 
   * @example
   * user
   */
  role?: string;
  /**
   * @remarks
   * The summary content for the referenced events. This field cannot be empty.
   * 
   * @example
   * The user is planning a weekend hiking trip
   */
  summary?: string;
  static names(): { [key: string]: string } {
    return {
      callId: 'callId',
      content: 'content',
      eventIds: 'eventIds',
      parentEventId: 'parentEventId',
      parentScope: 'parentScope',
      role: 'role',
      summary: 'summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callId: 'string',
      content: { 'type': 'array', 'itemType': GetMemoryTaskResponseBodyDataInputEventsDataContent },
      eventIds: { 'type': 'array', 'itemType': 'string' },
      parentEventId: 'string',
      parentScope: GetMemoryTaskResponseBodyDataInputEventsDataParentScope,
      role: 'string',
      summary: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    if(Array.isArray(this.eventIds)) {
      $dara.Model.validateArray(this.eventIds);
    }
    if(this.parentScope && typeof (this.parentScope as any).validate === 'function') {
      (this.parentScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataInputEvents extends $dara.Model {
  /**
   * @remarks
   * The event content. Select fields based on the type. Use role, content, and an optional callId for the message type. Use eventIds and summary for the compaction type. Use parentScope and parentEventId for the fork type. Do not mix fields from different event types.
   * 
   * This parameter is required.
   */
  data?: GetMemoryTaskResponseBodyDataInputEventsData;
  /**
   * @remarks
   * The unique identifier of the event.
   * 
   * This parameter is required.
   * 
   * @example
   * evt-2f5f9c5a8d0e4c3b
   */
  eventId?: string;
  /**
   * @remarks
   * The actual occurrence time of the event in Unix milliseconds, provided by the caller.
   * 
   * This parameter is required.
   * 
   * @example
   * 1758614400000
   */
  timestamp?: number;
  /**
   * @remarks
   * The event type. Valid values: message for messages, compaction for summaries, and fork for session branches.
   * 
   * This parameter is required.
   * 
   * @example
   * message
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      eventId: 'eventId',
      timestamp: 'timestamp',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetMemoryTaskResponseBodyDataInputEventsData,
      eventId: 'string',
      timestamp: 'number',
      type: 'string',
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

export class GetMemoryTaskResponseBodyDataInputMessages extends $dara.Model {
  /**
   * @remarks
   * The main content of the memory.
   * 
   * This parameter is required.
   * 
   * @example
   * The user likes hiking
   */
  content?: string;
  /**
   * @remarks
   * The reference time of this message in RFC 3339 format with time zone. If omitted, the request-level referenceTime is used. If both are omitted, the current request time is used.
   * 
   * @example
   * 2023-05-08T13:56:00+08:00
   */
  referenceTime?: string;
  /**
   * @remarks
   * The message role. For example, user indicates a user, and assistant indicates an assistant.
   * 
   * This parameter is required.
   * 
   * @example
   * user
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      referenceTime: 'referenceTime',
      role: 'role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      referenceTime: 'string',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataInput extends $dara.Model {
  /**
   * @remarks
   * The list of session events to be processed.
   */
  events?: GetMemoryTaskResponseBodyDataInputEvents[];
  /**
   * @remarks
   * The list of messages to be processed.
   */
  messages?: GetMemoryTaskResponseBodyDataInputMessages[];
  /**
   * @remarks
   * The string key-value tags set by the caller. A maximum of 16 tags are supported. A key can contain up to 64 Unicode characters, and a value can contain up to 1,024 Unicode characters. Empty strings are allowed. Nested objects or arrays are not supported.
   * 
   * @example
   * {"topic":"hiking"}
   */
  metadata?: { [key: string]: string };
  /**
   * @remarks
   * The reference time for interpreting relative times in the content, in RFC 3339 format with a time zone. If not provided, the time of the current request is used.
   * 
   * @example
   * 2023-05-08T13:56:00+08:00
   */
  referenceTime?: string;
  /**
   * @remarks
   * The raw text to be extracted for this task.
   * 
   * @example
   * The user likes hiking
   */
  text?: string;
  /**
   * @remarks
   * The input content format. text indicates text. messages indicates a message list. events indicates an event list.
   * 
   * This parameter is required.
   * 
   * @example
   * events
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      events: 'events',
      messages: 'messages',
      metadata: 'metadata',
      referenceTime: 'referenceTime',
      text: 'text',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      events: { 'type': 'array', 'itemType': GetMemoryTaskResponseBodyDataInputEvents },
      messages: { 'type': 'array', 'itemType': GetMemoryTaskResponseBodyDataInputMessages },
      metadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      referenceTime: 'string',
      text: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    if(this.metadata) {
      $dara.Model.validateMap(this.metadata);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataMemories extends $dara.Model {
  /**
   * @remarks
   * The long-term memory ID.
   * 
   * This parameter is required.
   * 
   * @example
   * mem-2f5f9c5a8d0e4c3b
   */
  memoryId?: string;
  static names(): { [key: string]: string } {
    return {
      memoryId: 'memoryId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memoryId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyDataStrategyConfig extends $dara.Model {
  /**
   * @remarks
   * The custom extraction requirements used to restrict the content to be retained. If a conflict occurs with the memory base extraction instructions, this rule prevails. The auto type does not support non-empty instructions.
   * 
   * @example
   * Retain only long-term preferences explicitly expressed by the user
   */
  instruction?: string;
  /**
   * @remarks
   * The memory extraction strategy type. auto indicates automatic extraction and currently generates semantic memories. semantic indicates semantic memory. skill indicates a skill. user_profile indicates user preferences. session_summary indicates a session summary.
   * 
   * This parameter is required.
   * 
   * @example
   * auto
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      instruction: 'instruction',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instruction: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of memory changes generated by the task, excluding memories that have not been modified.
   */
  changes?: GetMemoryTaskResponseBodyDataChanges[];
  /**
   * @remarks
   * The creation time in RFC 3339 format with time zone.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The task error returned only when the status is FAILED or UNKNOWN. This does not indicate that the current query failed.
   */
  error?: GetMemoryTaskResponseBodyDataError;
  /**
   * @remarks
   * The task completion time in RFC 3339 format with time zone. This field is not returned if the task has not finished.
   * 
   * @example
   * 2026-09-23T10:00:01Z
   */
  finishedAt?: string;
  /**
   * @remarks
   * The input content processed by this task.
   */
  input?: GetMemoryTaskResponseBodyDataInput;
  /**
   * @remarks
   * The number of messages, events, or text entries input for this task.
   * 
   * @example
   * 8
   */
  inputMessageCount?: number;
  /**
   * @remarks
   * The number of tokens in the input content for this task.
   * 
   * @example
   * 120
   */
  inputTokenCount?: number;
  /**
   * @remarks
   * Returned only when the status is SUCCEEDED. An empty array is allowed.
   */
  memories?: GetMemoryTaskResponseBodyDataMemories[];
  /**
   * @remarks
   * When a retry occurs, retryOf points to the original failed task, and taskId identifies the new task created for this retry.
   * 
   * @example
   * task-7bd1e45fa9114e2f
   */
  retryOf?: string;
  /**
   * @remarks
   * The task start time in RFC 3339 format with time zone. This field is not returned if the task has not started.
   * 
   * @example
   * 2026-09-23T10:00:00Z
   */
  startedAt?: string;
  /**
   * @remarks
   * The extraction task status.
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @remarks
   * The extraction strategy used for this task.
   */
  strategyConfig?: GetMemoryTaskResponseBodyDataStrategyConfig;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * task-2f5f9c5a8d0e4c3b
   */
  taskId?: string;
  /**
   * @remarks
   * The task trigger type. AUTO indicates that the task is automatically triggered by session events. MANUAL indicates that the task is triggered when writing to memory.
   * 
   * @example
   * AUTO
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      changes: 'changes',
      createdAt: 'createdAt',
      error: 'error',
      finishedAt: 'finishedAt',
      input: 'input',
      inputMessageCount: 'inputMessageCount',
      inputTokenCount: 'inputTokenCount',
      memories: 'memories',
      retryOf: 'retryOf',
      startedAt: 'startedAt',
      status: 'status',
      strategyConfig: 'strategyConfig',
      taskId: 'taskId',
      triggerType: 'triggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changes: { 'type': 'array', 'itemType': GetMemoryTaskResponseBodyDataChanges },
      createdAt: 'string',
      error: GetMemoryTaskResponseBodyDataError,
      finishedAt: 'string',
      input: GetMemoryTaskResponseBodyDataInput,
      inputMessageCount: 'number',
      inputTokenCount: 'number',
      memories: { 'type': 'array', 'itemType': GetMemoryTaskResponseBodyDataMemories },
      retryOf: 'string',
      startedAt: 'string',
      status: 'string',
      strategyConfig: GetMemoryTaskResponseBodyDataStrategyConfig,
      taskId: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.changes)) {
      $dara.Model.validateArray(this.changes);
    }
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(Array.isArray(this.memories)) {
      $dara.Model.validateArray(this.memories);
    }
    if(this.strategyConfig && typeof (this.strategyConfig as any).validate === 'function') {
      (this.strategyConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMemoryTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The task details.
   */
  data?: GetMemoryTaskResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A00000-0000-0000-0000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetMemoryTaskResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

