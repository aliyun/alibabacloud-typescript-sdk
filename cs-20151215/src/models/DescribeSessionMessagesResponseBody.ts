// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSessionMessagesResponseBodyMessages extends $dara.Model {
  /**
   * @remarks
   * The tool calling parameters, returned as a string. This field may be empty if no tool is invoked or the parameters are invisible.
   * 
   * @example
   * {"name":"example"}
   */
  arguments?: string;
  /**
   * @remarks
   * The message body. The content of a tool message may be truncated or hidden.
   * 
   * @example
   * The cluster status is normal
   */
  content?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * a3686822-1141-46aa-a6ef-3890894b3ae3
   */
  id?: string;
  /**
   * @remarks
   * The reasoning content in the assistant message. This field is empty if no reasoning content is provided.
   * 
   * @example
   * The cluster status must be confirmed first
   */
  reasoningContent?: string;
  /**
   * @remarks
   * The tool name. This field may be empty for non-tool messages.
   * 
   * @example
   * skill
   */
  toolName?: string;
  /**
   * @remarks
   * The type of the historical message. A value of human indicates a user message, ai indicates an assistant message, and tool indicates a tool message. The values of this field differ from those of the role field in the messages parameter of the InvokeAgent request.
   * 
   * @example
   * ai
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      arguments: 'arguments',
      content: 'content',
      id: 'id',
      reasoningContent: 'reasoning_content',
      toolName: 'tool_name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arguments: 'string',
      content: 'string',
      id: 'string',
      reasoningContent: 'string',
      toolName: 'string',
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

export class DescribeSessionMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of messages. An empty array is returned if no visible messages exist.
   */
  messages?: DescribeSessionMessagesResponseBodyMessages[];
  /**
   * @remarks
   * The pagination token used to query earlier messages. If this field is empty or not returned, no earlier messages exist.
   * 
   * @example
   * eyJpZCI6MTAwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The session ID, which is the same as the SessionID in the request.
   * 
   * @example
   * 3ab93bc4c0f842f18f12db2ea11cbfa7
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
      nextToken: 'next_token',
      sessionId: 'session_id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': DescribeSessionMessagesResponseBodyMessages },
      nextToken: 'string',
      sessionId: 'string',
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

