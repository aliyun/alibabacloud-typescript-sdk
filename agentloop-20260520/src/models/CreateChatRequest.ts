// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatRequestMessagesContents extends $dara.Model {
  /**
   * @remarks
   * The content type. Set this parameter to text when sending text.
   * 
   * @example
   * text
   */
  type?: string;
  /**
   * @remarks
   * The text entered by the user.
   * 
   * @example
   * List the datasets in the current workspace
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatRequestMessages extends $dara.Model {
  /**
   * @remarks
   * The content fragments of the message.
   * 
   * @example
   * [{"type":"text","value":"List the datasets in the current workspace"}]
   */
  contents?: CreateChatRequestMessagesContents[];
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * msg-abc123
   */
  messageId?: string;
  /**
   * @remarks
   * The role of the sender. Set this parameter to user when sending user messages.
   * 
   * @example
   * user
   */
  role?: string;
  /**
   * @remarks
   * The tool information carried in the message. This parameter can be omitted for regular text conversations.
   * 
   * @example
   * []
   */
  tools?: { [key: string]: any }[];
  static names(): { [key: string]: string } {
    return {
      contents: 'contents',
      messageId: 'messageId',
      role: 'role',
      tools: 'tools',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contents: { 'type': 'array', 'itemType': CreateChatRequestMessagesContents },
      messageId: 'string',
      role: 'string',
      tools: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
    };
  }

  validate() {
    if(Array.isArray(this.contents)) {
      $dara.Model.validateArray(this.contents);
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

export class CreateChatRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. create sends a new message (default), reconnect reconnects to a running conversation, stop stops generation, and interact submits interaction results and continues execution.
   * 
   * @example
   * create
   */
  action?: string;
  /**
   * @remarks
   * **[Deprecated]** Use name instead.
   * 
   * @example
   * agentloop_bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The messages to be sent in this request. At least one user text message must be provided when the action is create. You do not need to resend messages for other operations.
   * 
   * @example
   * [{"role":"user","contents":[{"type":"text","value":"List the datasets in the current workspace"}]}]
   */
  messages?: CreateChatRequestMessages[];
  /**
   * @remarks
   * The business name of the Loopie assistant. Currently, this parameter is fixed to agentloop_bot and must be the same as the name used when creating the session.
   * 
   * @example
   * agentloop_bot
   */
  name?: string;
  /**
   * @remarks
   * The session ID. Required when using the global assistant.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  /**
   * @remarks
   * The conversation variables. This parameter can be omitted for regular conversations. The server automatically uses the workspace and region bound to the session. If you specify agentspace or region, the values must match those of the session. Otherwise, a 403 error is returned. When the action is interact, pass the interaction result serialized as a JSON string by using userInteractive.
   * 
   * @example
   * {"agentspace":"demo-space","region":"cn-beijing"}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      digitalEmployeeName: 'digitalEmployeeName',
      messages: 'messages',
      name: 'name',
      threadId: 'threadId',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      digitalEmployeeName: 'string',
      messages: { 'type': 'array', 'itemType': CreateChatRequestMessages },
      name: 'string',
      threadId: 'string',
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

