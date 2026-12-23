// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatResponseBodyMessages extends $dara.Model {
  /**
   * @remarks
   * The list of agents involved in the processing.
   * 
   * @example
   * []
   */
  agents?: { [key: string]: any }[];
  /**
   * @remarks
   * The list of generated artifacts.
   * 
   * @example
   * []
   */
  artifacts?: { [key: string]: any }[];
  /**
   * @remarks
   * The current call ID.
   * 
   * @example
   * call-abc123
   */
  callId?: string;
  /**
   * @remarks
   * The list of message contents. Read the value field in segments where the type is text to obtain the text.
   * 
   * @example
   * [{"type":"text","value":"There is a dataset in the current workspace."}]
   */
  contents?: { [key: string]: any }[];
  /**
   * @remarks
   * The supplementary description of the message. This field may not be returned.
   * 
   * @example
   * Query completed
   */
  detail?: string;
  /**
   * @remarks
   * The list of events carried in the message.
   * 
   * @example
   * [{"type":"task_finished","payload":{"success":true}}]
   */
  events?: { [key: string]: any }[];
  /**
   * @remarks
   * The parent call ID.
   * 
   * @example
   * call-parent-01
   */
  parentCallId?: string;
  /**
   * @remarks
   * The role of the message sender.
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The legacy message sequence number. This field may not be returned. Process messages in the order they arrive.
   * 
   * @example
   * 1
   */
  seq?: number;
  /**
   * @remarks
   * The message timestamp as a string in nanoseconds.
   * 
   * @example
   * 1796112000000000000
   */
  timestamp?: string;
  /**
   * @remarks
   * The list of tools involved in the current message.
   * 
   * @example
   * []
   */
  tools?: { [key: string]: any }[];
  /**
   * @remarks
   * The message type. This field may not be returned. Determine the content type based on the type field in contents.
   * 
   * @example
   * message
   */
  type?: string;
  /**
   * @remarks
   * The protocol version of the message.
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
   * The messages contained in the current event. The text may be partial, so you must continue to read subsequent events.
   * 
   * @example
   * [{"role":"assistant","version":"v0.1.0","contents":[{"type":"text","value":"There is a dataset in the current workspace."}]}]
   */
  messages?: CreateChatResponseBodyMessages[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * The trace ID of the conversation.
   * 
   * @example
   * d743f48b9a9e4e339a3782d02194b4ac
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
      messages: { 'type': 'array', 'itemType': CreateChatResponseBodyMessages },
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

