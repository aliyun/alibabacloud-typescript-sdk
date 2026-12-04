// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListImGroupConversationMessagesResponseBodyMessagesForkSource extends $dara.Model {
  /**
   * @remarks
   * 来源对象是否仍存在且可被当前调用方访问。
   * 
   * @example
   * true
   */
  available?: boolean;
  /**
   * @remarks
   * 继承来源对象的 ID。
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  id?: string;
  /**
   * @remarks
   * 继承来源对象的标题。未记录时为空。
   * 
   * @example
   * 每日销售分析
   */
  title?: string;
  /**
   * @remarks
   * 继承来源类型，可为会话、任务执行或技能输出。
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
   * 用量统计状态。pending 表示统计中，ready 表示已就绪，unavailable 表示不可用。
   * 
   * @example
   * ready
   */
  status?: string;
  /**
   * @remarks
   * 本轮消耗的 Credit 数量，以十进制字符串返回。
   * 
   * @example
   * 1.20
   */
  totalCreditCost?: string;
  /**
   * @remarks
   * 本轮使用的模型标识列表。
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
   * 站内原始消息正文。助手消息可能是包含问数过程、工具调用和最终回答的 JSON 字符串。
   * 
   * @example
   * 已完成销售额查询。
   */
  content?: string;
  /**
   * @remarks
   * 是否在此消息之后清空过模型会话上下文。
   * 
   * @example
   * false
   */
  contextCleared?: boolean;
  /**
   * @remarks
   * 智能排查会话的分段标记。carried_context 表示从原会话带入的历史上下文，diagnosis 表示本次排查产生的消息。
   * 
   * @example
   * diagnosis
   */
  diagnosisSegment?: string;
  /**
   * @remarks
   * 当前会话继承历史的直接来源。
   * 
   * @example
   * {"type":"conversation","id":"00000000-0000-4000-8000-000000000002","title":"每日销售分析","available":true}
   */
  forkSource?: ListImGroupConversationMessagesResponseBodyMessagesForkSource;
  /**
   * @remarks
   * 是否为分享续聊时复制的历史消息。
   * 
   * @example
   * false
   */
  fromShare?: boolean;
  /**
   * @remarks
   * 消息 ID。
   * 
   * @example
   * msg_sales_reply_01
   */
  id?: string;
  /**
   * @remarks
   * 此消息是否为继承历史中的最后一条消息。
   * 
   * @example
   * false
   */
  isForkBoundary?: boolean;
  /**
   * @remarks
   * 消息扩展信息。用户消息的 segments 和 context_items 可携带用于历史回显的引用与批注。
   * 
   * @example
   * {"segments":[],"context_items":[]}
   */
  metadata?: { [key: string]: any };
  /**
   * @remarks
   * 消息对象类型。
   * 
   * @example
   * chat.completion
   */
  object?: string;
  /**
   * @remarks
   * 消息在会话中的角色。
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * 对应助手轮次的用量摘要。
   * 
   * @example
   * {"status":"ready","totalCreditCost":"1.20","usedModels":["standard"]}
   */
  roundUsage?: ListImGroupConversationMessagesResponseBodyMessagesRoundUsage;
  /**
   * @remarks
   * 消息发送者的头像地址。没有头像时为空。
   * 
   * @example
   * https://example.com/avatars/sales-assistant.png
   */
  senderAvatar?: string;
  /**
   * @remarks
   * 消息发送者的标识。
   * 
   * @example
   * sales-assistant
   */
  senderId?: string;
  /**
   * @remarks
   * 消息发送者的展示名。
   * 
   * @example
   * 销售助手
   */
  senderName?: string;
  /**
   * @remarks
   * 发送者类别。user 表示用户，assistant 表示助手，system 表示系统，unknown 表示未知。
   * 
   * @example
   * assistant
   */
  senderType?: string;
  /**
   * @remarks
   * 分享来源用户的展示名。
   * 
   * @example
   * 销售分析员
   */
  shareUserName?: string;
  /**
   * @remarks
   * 消息处理状态。completed 表示消息已处理完成。
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * 消息处理链路的追踪 ID。未记录时为空。
   * 
   * @example
   * exampleTraceId
   */
  traceId?: string;
  /**
   * @remarks
   * 消息更新时间，使用 Unix 时间戳，单位为秒。
   * 
   * @example
   * 1795670400
   */
  updateAt?: number;
  /**
   * @remarks
   * 当前用户对消息的反馈类型。LIKE 表示点赞，DISLIKE 表示点踩，CANCEL 表示取消反馈。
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
   * 调用失败时返回的业务错误码。
   * 
   * @example
   * ERR.Robject.Chat.ConversationNotFound
   */
  code?: string;
  /**
   * @remarks
   * 本次查询的 Winnexo 会话 ID。
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  conversationId?: string;
  /**
   * @remarks
   * 分页时返回。true 表示还有更早一页，即使当前页消息数组为空也可继续翻页。
   * 
   * @example
   * true
   */
  hasMore?: boolean;
  /**
   * @remarks
   * 调用失败时返回的错误说明。
   * 
   * @example
   * 对话未找到
   */
  message?: string;
  /**
   * @remarks
   * 不传分页参数时返回完整可见历史。分页时返回当前页，页内按时间线正序排列。当页可见消息为空时仍可能有更早的数据，请以 hasMore 为准。
   * 
   * @example
   * []
   */
  messages?: ListImGroupConversationMessagesResponseBodyMessages[];
  /**
   * @remarks
   * 分页时返回。将该值作为下一次查询的 cursor，以读取同一会话更早一页。最后一页为空。
   * 
   * @example
   * eyJ2IjoxLCJzZXEiOjEwMH0
   */
  nextCursor?: string;
  /**
   * @remarks
   * 本次 API 请求的标识，用于排查调用问题。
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

