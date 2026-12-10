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
   * 接入配置 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  configId?: string;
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
  /**
   * @remarks
   * 该接入配置的修订号。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 接入配置所关联的目标 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  targetId?: string;
  /**
   * @remarks
   * 接入目标的显示名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 订单查询服务
   */
  targetName?: string;
  /**
   * @remarks
   * 接入目标的类型。
   * 
   * This parameter is required.
   * 
   * @example
   * service
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      authType: 'AuthType',
      configId: 'ConfigId',
      environment: 'Environment',
      hasCredentialRefs: 'HasCredentialRefs',
      key: 'Key',
      method: 'Method',
      name: 'Name',
      revision: 'Revision',
      targetId: 'TargetId',
      targetName: 'TargetName',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authType: 'string',
      configId: 'string',
      environment: 'string',
      hasCredentialRefs: 'boolean',
      key: 'string',
      method: 'string',
      name: 'string',
      revision: 'number',
      targetId: 'string',
      targetName: 'string',
      targetType: 'string',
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

export class GetTestObjectResponseBodyDataCoverage extends $dara.Model {
  /**
   * @remarks
   * 有可见的当前版本用例覆盖的有效功能点数。
   * 
   * This parameter is required.
   * 
   * @example
   * 8
   */
  covered?: number;
  /**
   * @remarks
   * 所选目标的有效功能点总数。
   * 
   * This parameter is required.
   * 
   * @example
   * 12
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      covered: 'Covered',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      covered: 'number',
      total: 'number',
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

export class GetTestObjectResponseBodyDataLatestTest extends $dara.Model {
  /**
   * @remarks
   * 报告中的用例总数。
   * 
   * This parameter is required.
   * 
   * @example
   * 12
   */
  caseCount?: number;
  /**
   * @remarks
   * 报告所属的会话标识。
   * 
   * This parameter is required.
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  conversationId?: string;
  /**
   * @remarks
   * 执行异常的用例数。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  executionFailed?: number;
  /**
   * @remarks
   * 生成该报告的执行标识。
   * 
   * This parameter is required.
   * 
   * @example
   * 83a60031-6fc3-4e6e-90f1-742ef5231e16
   */
  executionId?: string;
  /**
   * @remarks
   * 断言失败的用例数。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  failed?: number;
  /**
   * @remarks
   * 报告记录的 UTC 结束时间，有值时返回。
   * 
   * @example
   * 2026-11-11T06:30:00Z
   */
  finishedAt?: string;
  /**
   * @remarks
   * 未评估的用例数。
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  notEvaluated?: number;
  /**
   * @remarks
   * 通过的用例数。
   * 
   * This parameter is required.
   * 
   * @example
   * 8
   */
  passed?: number;
  /**
   * @remarks
   * 报告修订号。
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  revision?: number;
  /**
   * @remarks
   * 报告所属的会话任务标识。
   * 
   * This parameter is required.
   * 
   * @example
   * 5c8715e2-bc3d-46c8-bd08-c5028f32c77e
   */
  taskId?: string;
  /**
   * @remarks
   * 报告标题。
   * 
   * This parameter is required.
   * 
   * @example
   * 订单查询接口回归
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      caseCount: 'CaseCount',
      conversationId: 'ConversationId',
      executionFailed: 'ExecutionFailed',
      executionId: 'ExecutionId',
      failed: 'Failed',
      finishedAt: 'FinishedAt',
      notEvaluated: 'NotEvaluated',
      passed: 'Passed',
      revision: 'Revision',
      taskId: 'TaskId',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseCount: 'number',
      conversationId: 'string',
      executionFailed: 'number',
      executionId: 'string',
      failed: 'number',
      finishedAt: 'string',
      notEvaluated: 'number',
      passed: 'number',
      revision: 'number',
      taskId: 'string',
      title: 'string',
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
   * 所选目标有有效功能点时返回覆盖计数。
   */
  coverage?: GetTestObjectResponseBodyDataCoverage;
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
   * 对象功能目录的修订号。
   * 
   * @example
   * 1
   */
  featureCatalogRevision?: number;
  /**
   * @remarks
   * 关联知识库中的文件或目录引用。
   */
  knowledgeRefs?: GetTestObjectResponseBodyDataKnowledgeRefs[];
  /**
   * @remarks
   * 所选目标最近一份调用者可见的终态报告。
   */
  latestTest?: GetTestObjectResponseBodyDataLatestTest;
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
  static names(): { [key: string]: string } {
    return {
      accessConfigs: 'AccessConfigs',
      capabilities: 'Capabilities',
      coverage: 'Coverage',
      description: 'Description',
      digest: 'Digest',
      executionTargetRef: 'ExecutionTargetRef',
      featureCatalogRevision: 'FeatureCatalogRevision',
      knowledgeRefs: 'KnowledgeRefs',
      latestTest: 'LatestTest',
      name: 'Name',
      revision: 'Revision',
      testObjectRef: 'TestObjectRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessConfigs: { 'type': 'array', 'itemType': GetTestObjectResponseBodyDataAccessConfigs },
      capabilities: GetTestObjectResponseBodyDataCapabilities,
      coverage: GetTestObjectResponseBodyDataCoverage,
      description: 'string',
      digest: 'string',
      executionTargetRef: GetTestObjectResponseBodyDataExecutionTargetRef,
      featureCatalogRevision: 'number',
      knowledgeRefs: { 'type': 'array', 'itemType': GetTestObjectResponseBodyDataKnowledgeRefs },
      latestTest: GetTestObjectResponseBodyDataLatestTest,
      name: 'string',
      revision: 'string',
      testObjectRef: GetTestObjectResponseBodyDataTestObjectRef,
    };
  }

  validate() {
    if(Array.isArray(this.accessConfigs)) {
      $dara.Model.validateArray(this.accessConfigs);
    }
    if(this.capabilities && typeof (this.capabilities as any).validate === 'function') {
      (this.capabilities as any).validate();
    }
    if(this.coverage && typeof (this.coverage as any).validate === 'function') {
      (this.coverage as any).validate();
    }
    if(this.executionTargetRef && typeof (this.executionTargetRef as any).validate === 'function') {
      (this.executionTargetRef as any).validate();
    }
    if(Array.isArray(this.knowledgeRefs)) {
      $dara.Model.validateArray(this.knowledgeRefs);
    }
    if(this.latestTest && typeof (this.latestTest as any).validate === 'function') {
      (this.latestTest as any).validate();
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

