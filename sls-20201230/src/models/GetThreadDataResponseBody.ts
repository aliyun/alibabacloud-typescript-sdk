// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetThreadDataResponseBodyDataMessages extends $dara.Model {
  /**
   * @remarks
   * The list of sub-agent calls initiated in the current message. This field may appear only when role is assistant.
   * 
   * @example
   * [
   *     {
   *       "name": "search_data",
   *       "arguments": { "query": "The URL with the highest number of requests in the last hour" },
   *       "status": "success"
   *     }
   *   ]
   */
  agents?: { [key: string]: any }[];
  /**
   * @remarks
   * The list of artifacts (files) produced by the current message. This field may appear only when role is assistant.
   * 
   * @example
   * [{
   * 	"name": "report.md",
   * 	"path": "/artifacts/thread-tiirv9-irwdoal8t4rm/report.md"
   * }]
   */
  artifacts?: { [key: string]: any }[];
  /**
   * @remarks
   * The call ID of the current execution. Messages that use this value as parentCallId are its child messages. This field can be used to reconstruct the execution hierarchy of the agent.
   * 
   * @example
   * call_0fdabe9ba7c645a7a6cbf34f
   */
  callId?: string;
  /**
   * @remarks
   * The list of contents in the current message.
   * 
   * @example
   * [{
   *     "type": "text",
   *     "value": "The URL with the highest number of requests in the last 1 hour is /api/v1/users, with a total of 12,580 requests.",
   *     "append": true,
   *     "lastChunk": true
   *   }]
   */
  contents?: { [key: string]: any }[];
  /**
   * @remarks
   * The supplementary description of the current message, such as the description of the action currently being executed.
   * 
   * @example
   * Analyzing query conditions
   */
  detail?: string;
  /**
   * @remarks
   * The list of events carried in the current message, which indicates changes in the session status. Common type values: thinking (the agent is thinking), interactive (additional input or confirmation is required from you), task_finished (the current node is completed, and the payload contains success status and statistics information), stream_done (the current streaming output is completed), error (an execute error occurred), and thread_title_updated (the session title is updated).
   * 
   * @example
   * [{
   * 	"type": "thinking",
   * 	"payload": {
   * 		"message": "Analyzing the user\"s query intent..."
   * 	}
   * }]
   */
  events?: { [key: string]: any }[];
  /**
   * @remarks
   * The ID of the parent call, which is used to reconstruct the execution hierarchy. An empty string indicates the root node of the current thread.
   * 
   * @example
   * thread-tiirv9-irwdoal8t4rm
   */
  parentCallId?: string;
  /**
   * @remarks
   * The sender of the message. Valid values: assistant (a reply or action from the agent), tool (the result of a tool execution), user (user input), and system (a system message).
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The sequence number of the message. This number increments within the same thread and can be used to sort messages at the same level. We recommend that you also refer to timestamp and do not rely solely on this value.
   * 
   * @example
   * 1
   */
  seq?: number;
  /**
   * @remarks
   * The time when the message was generated. The value is a UNIX timestamp in string format.
   * 
   * @example
   * 1765289000
   */
  timestamp?: string;
  /**
   * @remarks
   * The list of tool invocations initiated by the agent in the current message. This field may appear only when role is assistant.
   * 
   * @example
   * [{
   * 	"name": "get_current_time",
   * 	"arguments": {},
   * 	"status": "success",
   * 	"state": "success",
   * 	"contents": [{
   * 		"type": "text",
   * 		"value": "2026-11-13 17:38:01 (Asia/Shanghai)"
   * 	}]
   * }]
   */
  tools?: { [key: string]: any }[];
  /**
   * @remarks
   * The message type. Regular reply messages may not have this field. This field appears when the entire message is used to express a status. For example, done indicates that the thread is ended, and error indicates an error message.
   * 
   * @example
   * done
   */
  type?: string;
  /**
   * @remarks
   * The version number of the message structure. Current value: v0.1.0.
   * 
   * @example
   * v0.1.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      agents: 'agents',
      artifacts: 'artifacts',
      callId: 'callId',
      contents: 'contents',
      detail: 'detail',
      events: 'events',
      parentCallId: 'parentCallId',
      role: 'role',
      seq: 'seq',
      timestamp: 'timestamp',
      tools: 'tools',
      type: 'type',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agents: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      artifacts: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      callId: 'string',
      contents: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      detail: 'string',
      events: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      parentCallId: 'string',
      role: 'string',
      seq: 'number',
      timestamp: 'string',
      tools: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      type: 'string',
      version: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.agents)) {
      $dara.Model.validateArray(this.agents);
    }
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    if(Array.isArray(this.contents)) {
      $dara.Model.validateArray(this.contents);
    }
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    if(Array.isArray(this.tools)) {
      $dara.Model.validateArray(this.tools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetThreadDataResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of messages generated in the current turn, including user inputs, agent replies, tool invocations, and status events.
   */
  messages?: GetThreadDataResponseBodyDataMessages[];
  /**
   * @remarks
   * The request ID that generated the current conversation turn. This ID can be used to associate the turn with the CreateChat call that initiated it.
   * 
   * @example
   * 5B0A6B60BB6EE39764D458B5
   */
  requestId?: string;
  /**
   * @remarks
   * The Tracing Analysis ID of the current conversation turn. This ID is used to locate the invoke during troubleshooting.
   * 
   * @example
   * 88b50db22437400fa9c16c5399722310
   */
  traceId?: string;
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
      requestId: 'requestId',
      traceId: 'traceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': GetThreadDataResponseBodyDataMessages },
      requestId: 'string',
      traceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetThreadDataResponseBody extends $dara.Model {
  /**
   * @remarks
   * The thread data returned in the current response. The data is paginated and sorted in chronological order of the conversation turns.
   */
  data?: GetThreadDataResponseBodyData[];
  /**
   * @remarks
   * The actual number of items per page that takes effect for the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The cursor for the next page. If this field is not returned, it indicates that the last page is reached. Pass this value as nextToken in the request to retrieve the next page.
   * 
   * @example
   * e81493d42a7d212810e0ac****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the current request. This ID is used to locate the call during troubleshooting.
   * 
   * @example
   * 5B0A6B60BB6EE39764D458B5
   */
  requestId?: string;
  /**
   * @remarks
   * The session ID of the current query. The value is the same as the threadId passed in the request path.
   * 
   * @example
   * thread-tiirv9-irwdoal8t4rm
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': GetThreadDataResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      threadId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

