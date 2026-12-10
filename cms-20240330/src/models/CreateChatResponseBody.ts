// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatResponseBodyMessages extends $dara.Model {
  /**
   * @remarks
   * The list of agents.
   */
  agents?: { [key: string]: any }[];
  /**
   * @remarks
   * The artifact output information.
   */
  artifacts?: { [key: string]: any }[];
  /**
   * @remarks
   * The call ID of the current node.
   * 
   * @example
   * call_search_001
   */
  callId?: string;
  /**
   * @remarks
   * The array of message content.
   */
  contents?: { [key: string]: any }[];
  /**
   * @remarks
   * The detailed information, such as the tool progress description.
   * 
   * @example
   * test
   */
  detail?: string;
  /**
   * @remarks
   * The list of events.
   */
  events?: { [key: string]: any }[];
  /**
   * @remarks
   * The call ID of the parent node.
   * 
   * @example
   * sess_abc123
   */
  parentCallId?: string;
  /**
   * @remarks
   * The role of the message.
   * 
   * @example
   * tool
   */
  role?: string;
  /**
   * @remarks
   * The event sequence number. The value increments to ensure the order of events.
   * 
   * @example
   * 1
   */
  seq?: number;
  /**
   * @remarks
   * The UNIX timestamp in seconds.
   * 
   * @example
   * 1765000005
   */
  timestamp?: string;
  /**
   * @remarks
   * The array of tool invocations.
   */
  tools?: { [key: string]: any }[];
  /**
   * @remarks
   * The special event type, such as done, error, or heartbeat.
   * 
   * @example
   * done
   */
  type?: string;
  /**
   * @remarks
   * The message version number.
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
   * The list of messages.
   */
  messages?: CreateChatResponseBodyMessages[];
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 0CEC5375-XXXX-XXXX-XXXX-9A629907C1F0
   */
  requestId?: string;
  /**
   * @remarks
   * The global identifier for tracking the request.
   * 
   * @example
   * 21504600000008405622576e3b48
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

