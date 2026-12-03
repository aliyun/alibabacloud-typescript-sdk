// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTestObjectsResponseBodyDataItemsCapabilities extends $dara.Model {
  /**
   * @remarks
   * 测试对象所属类型，用于区分 Web 应用、服务、智能体或技能。
   * 
   * This parameter is required.
   * 
   * @example
   * web_app
   */
  objectType?: string;
  /**
   * @remarks
   * 是否支持基于该对象生成测试用例。
   * 
   * This parameter is required.
   */
  supportsCaseGeneration?: boolean;
  /**
   * @remarks
   * 是否支持通过对话发起测试。
   * 
   * This parameter is required.
   */
  supportsConversationTesting?: boolean;
  /**
   * @remarks
   * 是否支持使用结构化测试任务。
   * 
   * This parameter is required.
   */
  supportsStructuredTesting?: boolean;
  static names(): { [key: string]: string } {
    return {
      objectType: 'ObjectType',
      supportsCaseGeneration: 'SupportsCaseGeneration',
      supportsConversationTesting: 'SupportsConversationTesting',
      supportsStructuredTesting: 'SupportsStructuredTesting',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectType: 'string',
      supportsCaseGeneration: 'boolean',
      supportsConversationTesting: 'boolean',
      supportsStructuredTesting: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectsResponseBodyDataItemsTestObjectRef extends $dara.Model {
  /**
   * @remarks
   * 固定智能体快照的 SHA-256 摘要，须与 Revision 匹配。引用当前对象时省略。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 目标对象的 ID，可从 ListTestObjects 返回的同一引用中取得。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 测试对象所属类型，用于区分 Web 应用、服务、智能体或技能。
   * 
   * This parameter is required.
   * 
   * @example
   * web_app
   */
  objectType?: string;
  /**
   * @remarks
   * 测试对象引用类型。current_object 表示当前对象，agent_snapshot 表示指定版本的智能体快照。
   * 
   * This parameter is required.
   * 
   * @example
   * current_object
   */
  refType?: string;
  /**
   * @remarks
   * 固定智能体快照的版本号。引用当前对象时省略。
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      id: 'Id',
      objectType: 'ObjectType',
      refType: 'RefType',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      id: 'string',
      objectType: 'string',
      refType: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * 当前对象或工作空间支持的操作能力。
   * 
   * This parameter is required.
   */
  capabilities?: ListTestObjectsResponseBodyDataItemsCapabilities;
  /**
   * @remarks
   * 对该条目内容或用途的说明。
   * 
   * @example
   * 验证测试环境中的登录功能
   */
  description?: string;
  /**
   * @remarks
   * 引用内容的摘要，用于核对所引用的版本。
   * 
   * This parameter is required.
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 登录回归
   */
  name?: string;
  /**
   * @remarks
   * 修订版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  revision?: string;
  /**
   * @remarks
   * 测试对象引用。可从 ListTestObjects 获取。查询当前对象时使用类型和 ID，引用智能体快照时同时提供版本和摘要。
   * 
   * This parameter is required.
   */
  testObjectRef?: ListTestObjectsResponseBodyDataItemsTestObjectRef;
  static names(): { [key: string]: string } {
    return {
      capabilities: 'Capabilities',
      description: 'Description',
      digest: 'Digest',
      name: 'Name',
      revision: 'Revision',
      testObjectRef: 'TestObjectRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capabilities: ListTestObjectsResponseBodyDataItemsCapabilities,
      description: 'string',
      digest: 'string',
      name: 'string',
      revision: 'string',
      testObjectRef: ListTestObjectsResponseBodyDataItemsTestObjectRef,
    };
  }

  validate() {
    if(this.capabilities && typeof (this.capabilities as any).validate === 'function') {
      (this.capabilities as any).validate();
    }
    if(this.testObjectRef && typeof (this.testObjectRef as any).validate === 'function') {
      (this.testObjectRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTestObjectsResponseBodyData extends $dara.Model {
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
  items?: ListTestObjectsResponseBodyDataItems[];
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
   * 分页令牌。继续查询时沿用上一页返回的值，并保持筛选条件一致。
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
      items: { 'type': 'array', 'itemType': ListTestObjectsResponseBodyDataItems },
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

export class ListTestObjectsResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: ListTestObjectsResponseBodyData;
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
      data: ListTestObjectsResponseBodyData,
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

