// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatResponseBodyMessages extends $dara.Model {
  /**
   * @remarks
   * The list of sub-agent calls initiated in the current message. This field may appear only when the role is assistant.
   */
  agents?: { [key: string]: any }[];
  /**
   * @remarks
   * The list of artifacts (files) produced by the current message. This field may appear only when the role is assistant.
   */
  artifacts?: { [key: string]: any }[];
  /**
   * @remarks
   * The call ID of the current execution. A message with this value as the parentCallId is its subordinate message, which can be used to restore the execution hierarchy of the agent.
   * 
   * @example
   * call_0fdabe9ba7c645a7a6cbf34f
   */
  callId?: string;
  /**
   * @remarks
   * The list of contents of the current message.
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
   * The list of events carried in the current message, which are used to express changes in the session state. Common types include: thinking (thinking in progress), interactive (requires you to supplement input or confirm), task_finished (the current node is completed, and the payload contains success and statistics information), stream_done (the current streaming output is completed), error (an execute fault occurs), and thread_title_updated (the session title is updated).
   */
  events?: { [key: string]: any }[];
  /**
   * @remarks
   * The ID of the parent call, which is used to restore the execution hierarchy. An empty string indicates the root node of the current session.
   * 
   * @example
   * thread-t709p8-s24hgl7ug8jw
   */
  parentCallId?: string;
  /**
   * @remarks
   * The producer of the message. Valid values: assistant (the reply or action of the agent), tool (the tool execution result), user (the user input), and system (the system message).
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The message sequence number, which increments within the same session and can be used to sort messages at the same level. We recommend that you also refer to the timestamp instead of strictly relying on this value.
   * 
   * @example
   * 1
   */
  seq?: number;
  /**
   * @remarks
   * The message generation time, which is a UNIX timestamp in string format.
   * 
   * @example
   * 1765289000
   */
  timestamp?: string;
  /**
   * @remarks
   * The list of tool calling invokes initiated by the agent in the current message. This field may appear only when the role is assistant.
   */
  tools?: { [key: string]: any }[];
  /**
   * @remarks
   * The message type. This field may be absent for regular reply messages. It appears when the entire message is used to express a state, such as done indicating the end of the session and error indicating an error message.
   * 
   * @example
   * done
   */
  type?: string;
  /**
   * @remarks
   * The message structure version number. The current version is v0.1.0.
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

export class CreateChatResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of messages pushed in the current event. Typically, it contains only one newly added message.
   */
  messages?: CreateChatResponseBodyMessages[];
  /**
   * @remarks
   * The Tracing Analysis ID of the current session, which is used to locate the current invoke during troubleshooting.
   * 
   * @example
   * 88b50db22437400fa9c16c5399722310
   */
  traceId?: string;
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
      traceId: 'traceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': CreateChatResponseBodyMessages },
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

