// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ChatRequestMessages extends $dara.Model {
  /**
   * @remarks
   * The text content of the conversation.
   * 
   * @example
   * Hello
   */
  content?: string;
  /**
   * @remarks
   * The role of the message.
   * 
   * @example
   * user
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      role: 'role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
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

export class ChatRequest extends $dara.Model {
  /**
   * @remarks
   * The messages.
   */
  messages?: ChatRequestMessages[];
  /**
   * @remarks
   * The ID of the Q&A session.
   * 
   * @example
   * UUID
   */
  sessionId?: string;
  /**
   * @remarks
   * The name of the dedicated environment for the agent.
   * 
   * @example
   * poc
   */
  env?: string;
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
      sessionId: 'sessionId',
      env: 'env',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': ChatRequestMessages },
      sessionId: 'string',
      env: 'string',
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

