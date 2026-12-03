// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestObjectResponseBodyDataAccessConfigs extends $dara.Model {
  /**
   * @remarks
   * 认证类型。
   * 
   * This parameter is required.
   * 
   * @example
   * none
   */
  authType?: string;
  /**
   * @remarks
   * 环境。
   * 
   * This parameter is required.
   * 
   * @example
   * staging
   */
  environment?: string;
  /**
   * @remarks
   * 是否配置了凭证引用。此字段仅返回布尔值。
   * 
   * This parameter is required.
   */
  hasCredentialRefs?: boolean;
  /**
   * @remarks
   * 键。
   * 
   * This parameter is required.
   * 
   * @example
   * staging
   */
  key?: string;
  /**
   * @remarks
   * 方式。
   * 
   * This parameter is required.
   * 
   * @example
   * http
   */
  method?: string;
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
  static names(): { [key: string]: string } {
    return {
      authType: 'AuthType',
      environment: 'Environment',
      hasCredentialRefs: 'HasCredentialRefs',
      key: 'Key',
      method: 'Method',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authType: 'string',
      environment: 'string',
      hasCredentialRefs: 'boolean',
      key: 'string',
      method: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectResponseBodyDataCapabilities extends $dara.Model {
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

export class GetTestObjectResponseBodyDataExecutionTargetRef extends $dara.Model {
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
   * agent
   */
  objectType?: string;
  /**
   * @remarks
   * 测试对象引用类型。current_object 表示当前对象，agent_snapshot 表示指定版本的智能体快照。
   * 
   * This parameter is required.
   * 
   * @example
   * agent_snapshot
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

export class GetTestObjectResponseBodyDataKnowledgeRefs extends $dara.Model {
  /**
   * @remarks
   * 相对于知识库根目录的路径。
   * 
   * @example
   * regression/login
   */
  directoryPath?: string;
  /**
   * @remarks
   * 文件 ID。
   * 
   * @example
   * e558484f-2726-5c7c-8d7f-917dec4c80eb
   */
  fileId?: string;
  /**
   * @remarks
   * 知识库 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * bb8ffd40-5fad-5833-872b-13cd89778b3e
   */
  knowledgeBaseId?: string;
  static names(): { [key: string]: string } {
    return {
      directoryPath: 'DirectoryPath',
      fileId: 'FileId',
      knowledgeBaseId: 'KnowledgeBaseId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directoryPath: 'string',
      fileId: 'string',
      knowledgeBaseId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectResponseBodyDataTestObjectRef extends $dara.Model {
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
   * agent
   */
  objectType?: string;
  /**
   * @remarks
   * 测试对象引用类型。current_object 表示当前对象，agent_snapshot 表示指定版本的智能体快照。
   * 
   * This parameter is required.
   * 
   * @example
   * agent_snapshot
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

export class GetTestObjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 测试对象在不同环境下的接入配置。
   */
  accessConfigs?: GetTestObjectResponseBodyDataAccessConfigs[];
  /**
   * @remarks
   * 当前对象或工作空间支持的操作能力。
   * 
   * This parameter is required.
   */
  capabilities?: GetTestObjectResponseBodyDataCapabilities;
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
   * 执行测试时使用的目标对象引用。
   */
  executionTargetRef?: GetTestObjectResponseBodyDataExecutionTargetRef;
  /**
   * @remarks
   * 关联知识库中的文件或目录引用。
   */
  knowledgeRefs?: GetTestObjectResponseBodyDataKnowledgeRefs[];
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
  testObjectRef?: GetTestObjectResponseBodyDataTestObjectRef;
  /**
   * @remarks
   * 本次测试覆盖的功能或对象范围。
   */
  testScope?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      accessConfigs: 'AccessConfigs',
      capabilities: 'Capabilities',
      description: 'Description',
      digest: 'Digest',
      executionTargetRef: 'ExecutionTargetRef',
      knowledgeRefs: 'KnowledgeRefs',
      name: 'Name',
      revision: 'Revision',
      testObjectRef: 'TestObjectRef',
      testScope: 'TestScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessConfigs: { 'type': 'array', 'itemType': GetTestObjectResponseBodyDataAccessConfigs },
      capabilities: GetTestObjectResponseBodyDataCapabilities,
      description: 'string',
      digest: 'string',
      executionTargetRef: GetTestObjectResponseBodyDataExecutionTargetRef,
      knowledgeRefs: { 'type': 'array', 'itemType': GetTestObjectResponseBodyDataKnowledgeRefs },
      name: 'string',
      revision: 'string',
      testObjectRef: GetTestObjectResponseBodyDataTestObjectRef,
      testScope: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.accessConfigs)) {
      $dara.Model.validateArray(this.accessConfigs);
    }
    if(this.capabilities && typeof (this.capabilities as any).validate === 'function') {
      (this.capabilities as any).validate();
    }
    if(this.executionTargetRef && typeof (this.executionTargetRef as any).validate === 'function') {
      (this.executionTargetRef as any).validate();
    }
    if(Array.isArray(this.knowledgeRefs)) {
      $dara.Model.validateArray(this.knowledgeRefs);
    }
    if(this.testObjectRef && typeof (this.testObjectRef as any).validate === 'function') {
      (this.testObjectRef as any).validate();
    }
    if(this.testScope) {
      $dara.Model.validateMap(this.testScope);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: GetTestObjectResponseBodyData;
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
      data: GetTestObjectResponseBodyData,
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

