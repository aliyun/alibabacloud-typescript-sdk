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
   * The role of the sender. Set this parameter to user when sending a user message.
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
   * The action type. Set to create to send a new message (default), reconnect to reconnect to a running conversation, stop to stop generation, or interact to submit interaction results and continue execution.
   * 
   * @example
   * create
   */
  action?: string;
  /**
   * @remarks
   * **[Deprecated]** Use name.
   * 
   * @example
   * agentloop_bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The messages to be sent in this request. When the action is create, you must pass at least one user text message. For other actions, you do not need to send messages repeatedly.
   * 
   * @example
   * [{"role":"user","contents":[{"type":"text","value":"List the datasets in the current workspace"}]}]
   */
  messages?: CreateChatRequestMessages[];
  /**
   * @remarks
   * The business name of the Loopie assistant. Currently, set this parameter to agentloop_bot, which must be the same as the name used when creating the conversation.
   * 
   * @example
   * agentloop_bot
   */
  name?: string;
  /**
   * @remarks
   * The conversation ID. Required when using a global assistant.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  /**
   * @remarks
   * The conversation variables. This parameter can be omitted for regular conversations. The server automatically uses the workspace and region bound to the conversation. If you specify agentspace or region, they must match the conversation. Otherwise, a 403 error is returned. When the action is interact, pass the interaction results serialized as a JSON string through userInteractive.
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

