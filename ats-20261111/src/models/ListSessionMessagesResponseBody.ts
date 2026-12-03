// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionMessagesResponseBodyDataItemsRuntimeInput extends $dara.Model {
  /**
   * @remarks
   * 调用方提交的补充输入标识。
   * 
   * This parameter is required.
   * 
   * @example
   * 3be6bfba-66b0-524a-8e02-c5a88f5b71dc
   */
  inputId?: string;
  /**
   * @remarks
   * 该输入在目标轮内的受理顺序，从 1 开始。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  ordinal?: number;
  /**
   * @remarks
   * 服务端提供的处理说明，有值时返回。
   * 
   * @example
   * 继续执行
   */
  reply?: string;
  /**
   * @remarks
   * 这条补充输入的处理状态。
   * 
   * This parameter is required.
   * 
   * @example
   * accepted
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      inputId: 'InputId',
      ordinal: 'Ordinal',
      reply: 'Reply',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputId: 'string',
      ordinal: 'number',
      reply: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionMessagesResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * 创建时刻，示例使用 ISO 8601 格式。
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * 不透明字符串。适用于用户及服务端分配的助手消息标识。
   * 
   * This parameter is required.
   * 
   * @example
   * 7a048d11-7db9-51e0-ae5d-2014369051d6
   */
  messageId?: string;
  /**
   * @remarks
   * 角色。
   * 
   * This parameter is required.
   * 
   * @example
   * user
   */
  role?: string;
  /**
   * @remarks
   * 运行 ID。
   * 
   * @example
   * 1cf936e7-dad9-5e91-97aa-b50a6c958174
   */
  runId?: string;
  /**
   * @remarks
   * 仅补充输入消息携带，状态变化时按 InputId 更新对应消息。
   */
  runtimeInput?: ListSessionMessagesResponseBodyDataItemsRuntimeInput;
  /**
   * @remarks
   * 文本。
   * 
   * @example
   * 验证登录是否成功
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'CreatedAt',
      messageId: 'MessageId',
      role: 'Role',
      runId: 'RunId',
      runtimeInput: 'RuntimeInput',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      messageId: 'string',
      role: 'string',
      runId: 'string',
      runtimeInput: ListSessionMessagesResponseBodyDataItemsRuntimeInput,
      text: 'string',
    };
  }

  validate() {
    if(this.runtimeInput && typeof (this.runtimeInput as any).validate === 'function') {
      (this.runtimeInput as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionMessagesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 是否还有下一页。为 true 时使用返回的 NextToken 继续查询。
   * 
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * 本页查询返回的记录列表。
   * 
   * This parameter is required.
   */
  items?: ListSessionMessagesResponseBodyDataItems[];
  /**
   * @remarks
   * 单页最多返回的记录数。
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * HasMore 为 true 时返回。在同一会话或相同列表筛选条件下原样续页。
   * 
   * @example
   * eyJwYWdlIjoyfQ
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      hasMore: 'HasMore',
      items: 'Items',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasMore: 'boolean',
      items: { 'type': 'array', 'itemType': ListSessionMessagesResponseBodyDataItems },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionMessagesResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: ListSessionMessagesResponseBodyData;
  /**
   * @remarks
   * 请求的唯一标识，可用于定位本次调用。
   * 
   * This parameter is required.
   * 
   * @example
   * 072a44b4-39bf-52c5-8427-55e9e2636c18
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListSessionMessagesResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

