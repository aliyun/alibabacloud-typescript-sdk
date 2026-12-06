// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAIStaffChatRequestMessages extends $dara.Model {
  /**
   * @remarks
   * The message content.
   * 
   * @example
   * {\"CodeRevision\": \"1750040991876284109\"}
   */
  content?: string;
  /**
   * @remarks
   * The content type.
   * 
   * @example
   * application/octet-stream
   */
  contentType?: string;
  /**
   * @remarks
   * The business extension metadata in map format. Must be a JSON string.
   * 
   * @example
   * {}
   */
  metaData?: { [key: string]: string };
  /**
   * @remarks
   * The conversation role.
   * 
   * @example
   * polarx_dn
   */
  role?: string;
  /**
   * @remarks
   * The file type.
   * 
   * @example
   * risk
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentType: 'ContentType',
      metaData: 'MetaData',
      role: 'Role',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentType: 'string',
      metaData: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      role: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.metaData) {
      $dara.Model.validateMap(this.metaData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAIStaffChatRequest extends $dara.Model {
  /**
   * @remarks
   * The site ID.
   * 
   * @example
   * WS20250801154628000001
   */
  bizId?: string;
  /**
   * @remarks
   * The chat ID. Pass this parameter when resuming from an interruption.
   * 
   * @example
   * 3b465fe1-6f06-4899-af9f-d43d9338df25
   */
  chatId?: string;
  /**
   * @remarks
   * The optional business idempotency token. The same token under the same primary account must correspond to the same input.
   * 
   * @example
   * 27d4520e-90ab-49a2-a164-7d48e8a82115
   */
  clientToken?: string;
  /**
   * @remarks
   * The conversation ID.
   * 
   * @example
   * 5b7105a2-2999-430b-ba23-ba09149d5434
   */
  conversationId?: string;
  /**
   * @remarks
   * The list of conversation messages.
   */
  messages?: CreateAIStaffChatRequestMessages[];
  /**
   * @remarks
   * The additional conversation information.
   * 
   * @example
   * {}
   */
  metaData?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      chatId: 'ChatId',
      clientToken: 'ClientToken',
      conversationId: 'ConversationId',
      messages: 'Messages',
      metaData: 'MetaData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      chatId: 'string',
      clientToken: 'string',
      conversationId: 'string',
      messages: { 'type': 'array', 'itemType': CreateAIStaffChatRequestMessages },
      metaData: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    if(this.metaData) {
      $dara.Model.validateMap(this.metaData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

