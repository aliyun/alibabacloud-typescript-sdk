// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListImGroupConversationMessagesResponseBodyMessagesForkSource extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the source object still exists and is accessible to the current caller.
   * 
   * @example
   * true
   */
  available?: boolean;
  /**
   * @remarks
   * The ID of the inheritance source object.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  id?: string;
  /**
   * @remarks
   * The title of the inheritance source object. Empty if not recorded.
   * 
   * @example
   * Daily Sales Analysis
   */
  title?: string;
  /**
   * @remarks
   * The type of the inheritance source, which can be a conversation, task execution, or skill output.
   * 
   * @example
   * conversation
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      available: 'available',
      id: 'id',
      title: 'title',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'boolean',
      id: 'string',
      title: 'string',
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

export class ListImGroupConversationMessagesResponseBodyMessagesRoundUsage extends $dara.Model {
  /**
   * @remarks
   * The usage statistics status. A value of pending indicates that statistics are being calculated, ready indicates that statistics are ready, and unavailable indicates that statistics are unavailable.
   * 
   * @example
   * ready
   */
  status?: string;
  /**
   * @remarks
   * The number of credits consumed in this turn, returned as a decimal string.
   * 
   * @example
   * 1.20
   */
  totalCreditCost?: string;
  /**
   * @remarks
   * The list of model identifiers used in this turn.
   * 
   * @example
   * ["standard"]
   */
  usedModels?: string[];
  static names(): { [key: string]: string } {
    return {
      status: 'status',
      totalCreditCost: 'totalCreditCost',
      usedModels: 'usedModels',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
      totalCreditCost: 'string',
      usedModels: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.usedModels)) {
      $dara.Model.validateArray(this.usedModels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListImGroupConversationMessagesResponseBodyMessages extends $dara.Model {
  /**
   * @remarks
   * The original in-site message body. For assistant messages, this may be a JSON string containing the data querying procedure, tool invocation, and final answer.
   * 
   * @example
   * Sales query completed
   */
  content?: string;
  /**
   * @remarks
   * Specifies whether the model conversation context was cleared after this message.
   * 
   * @example
   * false
   */
  contextCleared?: boolean;
  /**
   * @remarks
   * The segment marker for intelligent troubleshooting conversations. A value of carried_context indicates the historical context carried over from the original conversation, and diagnosis indicates the messages generated during this troubleshooting session.
   * 
   * @example
   * diagnosis
   */
  diagnosisSegment?: string;
  /**
   * @remarks
   * The direct source of the inherited history for the current conversation.
   * 
   * @example
   * {"type":"conversation","id":"00000000-0000-4000-8000-000000000002","title":"Daily Sales Analysis","available":true}
   */
  forkSource?: ListImGroupConversationMessagesResponseBodyMessagesForkSource;
  /**
   * @remarks
   * Specifies whether the message is a historical message copied when continuing a shared conversation.
   * 
   * @example
   * false
   */
  fromShare?: boolean;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * msg_sales_reply_01
   */
  id?: string;
  /**
   * @remarks
   * Specifies whether this message is the last message in the inherited history.
   * 
   * @example
   * false
   */
  isForkBoundary?: boolean;
  /**
   * @remarks
   * The extended information of the message. The segments and context_items fields of user messages can carry references and annotations for history display.
   * 
   * @example
   * {"segments":[],"context_items":[]}
   */
  metadata?: { [key: string]: any };
  /**
   * @remarks
   * The message object type.
   * 
   * @example
   * chat.completion
   */
  object?: string;
  /**
   * @remarks
   * The role of the message in the conversation.
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * The usage summary for the corresponding assistant turn.
   * 
   * @example
   * {"status":"ready","totalCreditCost":"1.20","usedModels":["standard"]}
   */
  roundUsage?: ListImGroupConversationMessagesResponseBodyMessagesRoundUsage;
  /**
   * @remarks
   * The avatar URL of the message sender. Empty if no avatar is available.
   * 
   * @example
   * https://example.com/avatars/sales-assistant.png
   */
  senderAvatar?: string;
  /**
   * @remarks
   * The identifier of the message sender.
   * 
   * @example
   * sales-assistant
   */
  senderId?: string;
  /**
   * @remarks
   * The display name of the message sender.
   * 
   * @example
   * Sales Assistant
   */
  senderName?: string;
  /**
   * @remarks
   * The sender type. A value of user indicates a user, assistant indicates an assistant, system indicates the system, and unknown indicates an unknown sender.
   * 
   * @example
   * assistant
   */
  senderType?: string;
  /**
   * @remarks
   * The display name of the user who shared the conversation.
   * 
   * @example
   * Sales Analyst
   */
  shareUserName?: string;
  /**
   * @remarks
   * The processing status of the message. A value of completed indicates that the message has been processed.
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * The trace ID of the message processing pipeline. Empty if not recorded.
   * 
   * @example
   * exampleTraceId
   */
  traceId?: string;
  /**
   * @remarks
   * The update time of the message. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1795670400
   */
  updateAt?: number;
  /**
   * @remarks
   * The feedback type of the current user on the message. A value of LIKE indicates a thumbs-up, DISLIKE indicates a thumbs-down, and CANCEL indicates canceled feedback.
   * 
   * @example
   * LIKE
   */
  userFeedback?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      contextCleared: 'contextCleared',
      diagnosisSegment: 'diagnosisSegment',
      forkSource: 'forkSource',
      fromShare: 'fromShare',
      id: 'id',
      isForkBoundary: 'isForkBoundary',
      metadata: 'metadata',
      object: 'object',
      role: 'role',
      roundUsage: 'roundUsage',
      senderAvatar: 'senderAvatar',
      senderId: 'senderId',
      senderName: 'senderName',
      senderType: 'senderType',
      shareUserName: 'shareUserName',
      status: 'status',
      traceId: 'traceId',
      updateAt: 'updateAt',
      userFeedback: 'userFeedback',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contextCleared: 'boolean',
      diagnosisSegment: 'string',
      forkSource: ListImGroupConversationMessagesResponseBodyMessagesForkSource,
      fromShare: 'boolean',
      id: 'string',
      isForkBoundary: 'boolean',
      metadata: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      object: 'string',
      role: 'string',
      roundUsage: ListImGroupConversationMessagesResponseBodyMessagesRoundUsage,
      senderAvatar: 'string',
      senderId: 'string',
      senderName: 'string',
      senderType: 'string',
      shareUserName: 'string',
      status: 'string',
      traceId: 'string',
      updateAt: 'number',
      userFeedback: 'string',
    };
  }

  validate() {
    if(this.forkSource && typeof (this.forkSource as any).validate === 'function') {
      (this.forkSource as any).validate();
    }
    if(this.metadata) {
      $dara.Model.validateMap(this.metadata);
    }
    if(this.roundUsage && typeof (this.roundUsage as any).validate === 'function') {
      (this.roundUsage as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListImGroupConversationMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code returned when the call fails.
   * 
   * @example
   * ERR.Robject.Chat.ConversationNotFound
   */
  code?: string;
  /**
   * @remarks
   * The ID of the Winnexo conversation queried in this request.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  conversationId?: string;
  /**
   * @remarks
   * Returned during pagination. A value of true indicates that an older page exists. You can continue to paginate even if the message array on the current page is empty.
   * 
   * @example
   * true
   */
  hasMore?: boolean;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * Conversation not found
   */
  message?: string;
  /**
   * @remarks
   * The visible message history. If no pagination parameters are passed, the complete visible history is returned. If pagination is used, the current page is returned, with entries sorted in chronological order. Even if the visible messages on the current page are empty, older data may still exist. Refer to the hasMore field to determine whether more data exists.
   * 
   * @example
   * []
   */
  messages?: ListImGroupConversationMessagesResponseBodyMessages[];
  /**
   * @remarks
   * Returned during pagination. Pass this value as the cursor in the next query to read the older page of the same conversation. This field is empty on the last page.
   * 
   * @example
   * eyJ2IjoxLCJzZXEiOjEwMH0
   */
  nextCursor?: string;
  /**
   * @remarks
   * The ID of the API request. Used to troubleshoot call issues.
   * 
   * @example
   * 59D96E2A-9E21-4DF2-839D-20E57B1B4F77
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      conversationId: 'conversationId',
      hasMore: 'hasMore',
      message: 'message',
      messages: 'messages',
      nextCursor: 'nextCursor',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      conversationId: 'string',
      hasMore: 'boolean',
      message: 'string',
      messages: { 'type': 'array', 'itemType': ListImGroupConversationMessagesResponseBodyMessages },
      nextCursor: 'string',
      requestId: 'string',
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

