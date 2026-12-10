// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSessionResponseBodyDataCapabilitiesObjectTypes extends $dara.Model {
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

export class GetSessionResponseBodyDataCapabilities extends $dara.Model {
  /**
   * @remarks
   * 操作列表。
   * 
   * This parameter is required.
   */
  actions?: string[];
  /**
   * @remarks
   * 对象类型列表。
   */
  objectTypes?: GetSessionResponseBodyDataCapabilitiesObjectTypes[];
  /**
   * @remarks
   * 协议版本。
   * 
   * @example
   * 1.0
   */
  protocolVersion?: string;
  /**
   * @remarks
   * 运行时输入版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  runtimeInputVersion?: number;
  /**
   * @remarks
   * 是否支持事件恢复。
   * 
   * This parameter is required.
   */
  supportsEventResume?: boolean;
  /**
   * @remarks
   * 上传用途列表。
   */
  uploadPurposes?: string[];
  static names(): { [key: string]: string } {
    return {
      actions: 'Actions',
      objectTypes: 'ObjectTypes',
      protocolVersion: 'ProtocolVersion',
      runtimeInputVersion: 'RuntimeInputVersion',
      supportsEventResume: 'SupportsEventResume',
      uploadPurposes: 'UploadPurposes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      objectTypes: { 'type': 'array', 'itemType': GetSessionResponseBodyDataCapabilitiesObjectTypes },
      protocolVersion: 'string',
      runtimeInputVersion: 'number',
      supportsEventResume: 'boolean',
      uploadPurposes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    if(Array.isArray(this.objectTypes)) {
      $dara.Model.validateArray(this.objectTypes);
    }
    if(Array.isArray(this.uploadPurposes)) {
      $dara.Model.validateArray(this.uploadPurposes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataMessagesRuntimeInput extends $dara.Model {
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

export class GetSessionResponseBodyDataMessages extends $dara.Model {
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
  runtimeInput?: GetSessionResponseBodyDataMessagesRuntimeInput;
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
      runtimeInput: GetSessionResponseBodyDataMessagesRuntimeInput,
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

export class GetSessionResponseBodyDataPendingInterruptAuthorizationScope extends $dara.Model {
  /**
   * @remarks
   * 本次请求执行的动作。
   * 
   * This parameter is required.
   */
  actions?: string[];
  /**
   * @remarks
   * 执行所用环境。
   * 
   * This parameter is required.
   * 
   * @example
   * staging
   */
  environment?: string;
  /**
   * @remarks
   * 允许修改的资产标识，可为空数组。
   * 
   * This parameter is required.
   */
  modificationAssets?: string[];
  /**
   * @remarks
   * 模板授权覆盖的轮数，有值时返回。
   * 
   * @example
   * 1
   */
  roundCount?: number;
  /**
   * @remarks
   * 授权范围模板摘要，有值时返回。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  scopeTemplateDigest?: string;
  /**
   * @remarks
   * 被授权的目标标识。
   * 
   * This parameter is required.
   * 
   * @example
   * a762c545-b02d-49e1-8ec7-5f820703b030
   */
  targetId?: string;
  static names(): { [key: string]: string } {
    return {
      actions: 'Actions',
      environment: 'Environment',
      modificationAssets: 'ModificationAssets',
      roundCount: 'RoundCount',
      scopeTemplateDigest: 'ScopeTemplateDigest',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actions: { 'type': 'array', 'itemType': 'string' },
      environment: 'string',
      modificationAssets: { 'type': 'array', 'itemType': 'string' },
      roundCount: 'number',
      scopeTemplateDigest: 'string',
      targetId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.actions)) {
      $dara.Model.validateArray(this.actions);
    }
    if(Array.isArray(this.modificationAssets)) {
      $dara.Model.validateArray(this.modificationAssets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataPendingInterruptBusinessTaskRef extends $dara.Model {
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 该业务任务在本次绑定时的计划版本，有持久化版本时返回。
   * 
   * @example
   * 1
   */
  planRevision?: number;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * testing_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      planRevision: 'PlanRevision',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      planRevision: 'number',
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

export class GetSessionResponseBodyDataPendingInterruptExecutionStrategy extends $dara.Model {
  /**
   * @remarks
   * 并行用例数。
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  caseConcurrency?: number;
  /**
   * @remarks
   * 执行超时，单位为秒，可含小数且必须大于零。
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  timeoutSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      caseConcurrency: 'CaseConcurrency',
      timeoutSeconds: 'TimeoutSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caseConcurrency: 'number',
      timeoutSeconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataPendingInterruptTargetTaskRef extends $dara.Model {
  /**
   * @remarks
   * 业务任务 ID。
   * 
   * @example
   * 63921e09-38ec-515f-b50f-7c914f1f10e0
   */
  businessTaskId?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 会话 ID。
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * conversation_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      businessTaskId: 'BusinessTaskId',
      id: 'Id',
      sessionId: 'SessionId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      id: 'string',
      sessionId: 'string',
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

export class GetSessionResponseBodyDataPendingInterrupt extends $dara.Model {
  /**
   * @remarks
   * AnswerSchema 为领域提供的 JSON Schema。原样读取自定义属性名和值，用于验证 resolved 时的 Payload。
   * 
   * This parameter is required.
   */
  answerSchema?: { [key: string]: any };
  /**
   * @remarks
   * 本次执行确认需要核对的授权范围。
   */
  authorizationScope?: GetSessionResponseBodyDataPendingInterruptAuthorizationScope;
  /**
   * @remarks
   * 本次待办绑定的业务测试任务。使用 Id 读取 GetTestingTask。
   */
  businessTaskRef?: GetSessionResponseBodyDataPendingInterruptBusinessTaskRef;
  /**
   * @remarks
   * 决策类别。
   * 
   * This parameter is required.
   * 
   * @example
   * confirm
   */
  decisionKind?: string;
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
   * 本次执行确认采用的默认策略。
   */
  executionStrategy?: GetSessionResponseBodyDataPendingInterruptExecutionStrategy;
  /**
   * @remarks
   * 过期时刻，示例使用 ISO 8601 格式。
   * 
   * @example
   * 2026-11-12T00:00:00Z
   */
  expiresAt?: string;
  /**
   * @remarks
   * 中断 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 13d81395-d3b1-5966-828e-a579284fe723
   */
  interruptId?: string;
  /**
   * @remarks
   * 本次待办绑定的业务计划版本。可与报告引用的 PlanRevision 匹配。
   * 
   * @example
   * 1
   */
  planRevision?: number;
  /**
   * @remarks
   * 范围摘要值。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  scopeDigest?: string;
  /**
   * @remarks
   * 范围修订版本。
   * 
   * @example
   * 1
   */
  scopeRevision?: number;
  /**
   * @remarks
   * 目标任务引用。
   * 
   * This parameter is required.
   */
  targetTaskRef?: GetSessionResponseBodyDataPendingInterruptTargetTaskRef;
  static names(): { [key: string]: string } {
    return {
      answerSchema: 'AnswerSchema',
      authorizationScope: 'AuthorizationScope',
      businessTaskRef: 'BusinessTaskRef',
      decisionKind: 'DecisionKind',
      description: 'Description',
      executionStrategy: 'ExecutionStrategy',
      expiresAt: 'ExpiresAt',
      interruptId: 'InterruptId',
      planRevision: 'PlanRevision',
      scopeDigest: 'ScopeDigest',
      scopeRevision: 'ScopeRevision',
      targetTaskRef: 'TargetTaskRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answerSchema: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      authorizationScope: GetSessionResponseBodyDataPendingInterruptAuthorizationScope,
      businessTaskRef: GetSessionResponseBodyDataPendingInterruptBusinessTaskRef,
      decisionKind: 'string',
      description: 'string',
      executionStrategy: GetSessionResponseBodyDataPendingInterruptExecutionStrategy,
      expiresAt: 'string',
      interruptId: 'string',
      planRevision: 'number',
      scopeDigest: 'string',
      scopeRevision: 'number',
      targetTaskRef: GetSessionResponseBodyDataPendingInterruptTargetTaskRef,
    };
  }

  validate() {
    if(this.answerSchema) {
      $dara.Model.validateMap(this.answerSchema);
    }
    if(this.authorizationScope && typeof (this.authorizationScope as any).validate === 'function') {
      (this.authorizationScope as any).validate();
    }
    if(this.businessTaskRef && typeof (this.businessTaskRef as any).validate === 'function') {
      (this.businessTaskRef as any).validate();
    }
    if(this.executionStrategy && typeof (this.executionStrategy as any).validate === 'function') {
      (this.executionStrategy as any).validate();
    }
    if(this.targetTaskRef && typeof (this.targetTaskRef as any).validate === 'function') {
      (this.targetTaskRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunBusinessTaskRefs extends $dara.Model {
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 该业务任务在本次绑定时的计划版本，有持久化版本时返回。
   * 
   * @example
   * 1
   */
  planRevision?: number;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * testing_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      planRevision: 'PlanRevision',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      planRevision: 'number',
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

export class GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeApis extends $dara.Model {
  /**
   * @remarks
   * 该接口操作绑定的接入配置键，有值时返回。
   * 
   * @example
   * daily
   */
  accessConfigKey?: string;
  /**
   * @remarks
   * 该接口操作绑定的接入配置 ID，有值时返回。
   * 
   * @example
   * de608ced-5ecb-4bd9-94b4-6eb1f7613d10
   */
  configId?: string;
  documentedOnly?: boolean;
  /**
   * @remarks
   * 该接口操作的 HTTP 方法。
   * 
   * This parameter is required.
   * 
   * @example
   * GET
   */
  method?: string;
  /**
   * @remarks
   * 关联接口操作的标识，有值时返回。
   * 
   * @example
   * GetOrder
   */
  operationId?: string;
  /**
   * @remarks
   * 该接口操作的相对路径，可以包含路径参数。
   * 
   * This parameter is required.
   * 
   * @example
   * /orders/{orderId}
   */
  path?: string;
  /**
   * @remarks
   * 该接口操作绑定的目标 ID，有值时返回。
   * 
   * @example
   * de608ced-5ecb-4b9b-94b4-6eb1f7613d09
   */
  targetId?: string;
  static names(): { [key: string]: string } {
    return {
      accessConfigKey: 'AccessConfigKey',
      configId: 'ConfigId',
      documentedOnly: 'DocumentedOnly',
      method: 'Method',
      operationId: 'OperationId',
      path: 'Path',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessConfigKey: 'string',
      configId: 'string',
      documentedOnly: 'boolean',
      method: 'string',
      operationId: 'string',
      path: 'string',
      targetId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeScenariosOperations extends $dara.Model {
  /**
   * @remarks
   * 该接口操作绑定的接入配置键，有值时返回。
   * 
   * @example
   * daily
   */
  accessConfigKey?: string;
  /**
   * @remarks
   * 该接口操作绑定的接入配置 ID，有值时返回。
   * 
   * @example
   * de608ced-5ecb-4bd9-94b4-6eb1f7613d10
   */
  configId?: string;
  documentedOnly?: boolean;
  /**
   * @remarks
   * 该接口操作的 HTTP 方法。
   * 
   * This parameter is required.
   * 
   * @example
   * GET
   */
  method?: string;
  /**
   * @remarks
   * 关联接口操作的标识，有值时返回。
   * 
   * @example
   * GetOrder
   */
  operationId?: string;
  /**
   * @remarks
   * 该接口操作的相对路径，可以包含路径参数。
   * 
   * This parameter is required.
   * 
   * @example
   * /orders/{orderId}
   */
  path?: string;
  /**
   * @remarks
   * 该接口操作绑定的目标 ID，有值时返回。
   * 
   * @example
   * de608ced-5ecb-4b9b-94b4-6eb1f7613d09
   */
  targetId?: string;
  static names(): { [key: string]: string } {
    return {
      accessConfigKey: 'AccessConfigKey',
      configId: 'ConfigId',
      documentedOnly: 'DocumentedOnly',
      method: 'Method',
      operationId: 'OperationId',
      path: 'Path',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessConfigKey: 'string',
      configId: 'string',
      documentedOnly: 'boolean',
      method: 'string',
      operationId: 'string',
      path: 'string',
      targetId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeScenarios extends $dara.Model {
  /**
   * @remarks
   * 该业务场景的执行约束列表。
   */
  constraints?: string[];
  /**
   * @remarks
   * 业务场景的预期结果，有值时返回。
   * 
   * @example
   * 返回指定订单的详情
   */
  expected?: string;
  /**
   * @remarks
   * 本轮固定的业务场景 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * order-query-by-id
   */
  id?: string;
  /**
   * @remarks
   * 本轮固定的业务场景名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 查询已存在的订单
   */
  name?: string;
  operations?: GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeScenariosOperations[];
  /**
   * @remarks
   * 该业务场景必须验证的断言列表。
   */
  requiredAssertions?: string[];
  static names(): { [key: string]: string } {
    return {
      constraints: 'Constraints',
      expected: 'Expected',
      id: 'Id',
      name: 'Name',
      operations: 'Operations',
      requiredAssertions: 'RequiredAssertions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      constraints: { 'type': 'array', 'itemType': 'string' },
      expected: 'string',
      id: 'string',
      name: 'string',
      operations: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeScenariosOperations },
      requiredAssertions: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.constraints)) {
      $dara.Model.validateArray(this.constraints);
    }
    if(Array.isArray(this.operations)) {
      $dara.Model.validateArray(this.operations);
    }
    if(Array.isArray(this.requiredAssertions)) {
      $dara.Model.validateArray(this.requiredAssertions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScope extends $dara.Model {
  apis?: GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeApis[];
  /**
   * @remarks
   * 固定范围引用的接入配置 ID 列表。
   */
  configIds?: string[];
  scenarios?: GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeScenarios[];
  /**
   * @remarks
   * 固定范围引用的目标 ID 列表。
   */
  targetIds?: string[];
  static names(): { [key: string]: string } {
    return {
      apis: 'Apis',
      configIds: 'ConfigIds',
      scenarios: 'Scenarios',
      targetIds: 'TargetIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apis: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeApis },
      configIds: { 'type': 'array', 'itemType': 'string' },
      scenarios: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScopeScenarios },
      targetIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.apis)) {
      $dara.Model.validateArray(this.apis);
    }
    if(Array.isArray(this.configIds)) {
      $dara.Model.validateArray(this.configIds);
    }
    if(Array.isArray(this.scenarios)) {
      $dara.Model.validateArray(this.scenarios);
    }
    if(Array.isArray(this.targetIds)) {
      $dara.Model.validateArray(this.targetIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunResolvedScopesFeatures extends $dara.Model {
  /**
   * @remarks
   * 本轮固定的功能点 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  featureId?: string;
  /**
   * @remarks
   * 该功能点所属的模块 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  moduleId?: string;
  /**
   * @remarks
   * 本轮受理时记录的模块名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 订单查询
   */
  moduleName?: string;
  /**
   * @remarks
   * 本轮受理时记录的功能点名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 按订单号查询
   */
  name?: string;
  /**
   * @remarks
   * 本轮受理时固定的功能点修订号。
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  revision?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  targetScope?: GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScope;
  static names(): { [key: string]: string } {
    return {
      featureId: 'FeatureId',
      moduleId: 'ModuleId',
      moduleName: 'ModuleName',
      name: 'Name',
      revision: 'Revision',
      targetScope: 'TargetScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      featureId: 'string',
      moduleId: 'string',
      moduleName: 'string',
      name: 'string',
      revision: 'number',
      targetScope: GetSessionResponseBodyDataRequestedRunResolvedScopesFeaturesTargetScope,
    };
  }

  validate() {
    if(this.targetScope && typeof (this.targetScope as any).validate === 'function') {
      (this.targetScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunResolvedScopes extends $dara.Model {
  /**
   * @remarks
   * 本轮受理时的对象功能目录修订号。
   * 
   * This parameter is required.
   * 
   * @example
   * 12
   */
  catalogRevision?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  features?: GetSessionResponseBodyDataRequestedRunResolvedScopesFeatures[];
  /**
   * @remarks
   * 提交轮次时选用的范围模式，取值为 modules 或 features。
   * 
   * This parameter is required.
   * 
   * @example
   * modules
   */
  mode?: string;
  /**
   * @remarks
   * 固定范围包含的模块 ID 列表。
   * 
   * This parameter is required.
   */
  moduleIds?: string[];
  /**
   * @remarks
   * 本轮固定范围所关联的测试对象 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-48d9-94b4-6eb1f7613d12
   */
  objectId?: string;
  /**
   * @remarks
   * 本轮固定范围所关联的对象类型。
   * 
   * This parameter is required.
   * 
   * @example
   * service
   */
  objectType?: string;
  static names(): { [key: string]: string } {
    return {
      catalogRevision: 'CatalogRevision',
      features: 'Features',
      mode: 'Mode',
      moduleIds: 'ModuleIds',
      objectId: 'ObjectId',
      objectType: 'ObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogRevision: 'number',
      features: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunResolvedScopesFeatures },
      mode: 'string',
      moduleIds: { 'type': 'array', 'itemType': 'string' },
      objectId: 'string',
      objectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.features)) {
      $dara.Model.validateArray(this.features);
    }
    if(Array.isArray(this.moduleIds)) {
      $dara.Model.validateArray(this.moduleIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataRequestedRunTaskRefs extends $dara.Model {
  /**
   * @remarks
   * 业务任务 ID。
   * 
   * @example
   * 63921e09-38ec-515f-b50f-7c914f1f10e0
   */
  businessTaskId?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 会话 ID。
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * conversation_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      businessTaskId: 'BusinessTaskId',
      id: 'Id',
      sessionId: 'SessionId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      id: 'string',
      sessionId: 'string',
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

export class GetSessionResponseBodyDataRequestedRun extends $dara.Model {
  /**
   * @remarks
   * 本轮持久化绑定的业务测试任务。无已验证的绑定时返回空数组。
   * 
   * This parameter is required.
   */
  businessTaskRefs?: GetSessionResponseBodyDataRequestedRunBusinessTaskRefs[];
  /**
   * @remarks
   * 同一读视图中指定轮次的水位，替换本地快照后用作续读 AfterSequence。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  lastSequence?: string;
  /**
   * @remarks
   * 终态时提供。
   * 
   * @example
   * success
   */
  outcome?: string;
  /**
   * @remarks
   * 此轮受理时固定的目录范围与目标信息。仅提交结构化范围时返回。
   */
  resolvedScopes?: GetSessionResponseBodyDataRequestedRunResolvedScopes[];
  /**
   * @remarks
   * 运行 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 1cf936e7-dad9-5e91-97aa-b50a6c958174
   */
  runId?: string;
  /**
   * @remarks
   * 当前资源或操作的处理状态。
   * 
   * This parameter is required.
   * 
   * @example
   * accepted
   */
  status?: string;
  /**
   * @remarks
   * 任务引用列表。
   */
  taskRefs?: GetSessionResponseBodyDataRequestedRunTaskRefs[];
  static names(): { [key: string]: string } {
    return {
      businessTaskRefs: 'BusinessTaskRefs',
      lastSequence: 'LastSequence',
      outcome: 'Outcome',
      resolvedScopes: 'ResolvedScopes',
      runId: 'RunId',
      status: 'Status',
      taskRefs: 'TaskRefs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskRefs: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunBusinessTaskRefs },
      lastSequence: 'string',
      outcome: 'string',
      resolvedScopes: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunResolvedScopes },
      runId: 'string',
      status: 'string',
      taskRefs: { 'type': 'array', 'itemType': GetSessionResponseBodyDataRequestedRunTaskRefs },
    };
  }

  validate() {
    if(Array.isArray(this.businessTaskRefs)) {
      $dara.Model.validateArray(this.businessTaskRefs);
    }
    if(Array.isArray(this.resolvedScopes)) {
      $dara.Model.validateArray(this.resolvedScopes);
    }
    if(Array.isArray(this.taskRefs)) {
      $dara.Model.validateArray(this.taskRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataResourceRefsAttachments extends $dara.Model {
  /**
   * @remarks
   * 上传 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 62911584-31ea-5300-a449-e1d87f2cb843
   */
  uploadId?: string;
  /**
   * @remarks
   * 用量。
   * 
   * This parameter is required.
   * 
   * @example
   * test_input
   */
  usage?: string;
  static names(): { [key: string]: string } {
    return {
      uploadId: 'UploadId',
      usage: 'Usage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uploadId: 'string',
      usage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataResourceRefsKnowledgeRefs extends $dara.Model {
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

export class GetSessionResponseBodyDataResourceRefsTestObjectRefs extends $dara.Model {
  /**
   * @remarks
   * 引用内容的摘要，用于核对所引用的版本。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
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
   * 修订版本。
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

export class GetSessionResponseBodyDataResourceRefs extends $dara.Model {
  /**
   * @remarks
   * 附件列表。
   */
  attachments?: GetSessionResponseBodyDataResourceRefsAttachments[];
  /**
   * @remarks
   * 会话历次运行累计引用的知识文件和目录。
   */
  knowledgeRefs?: GetSessionResponseBodyDataResourceRefsKnowledgeRefs[];
  /**
   * @remarks
   * 测试对象引用列表。
   */
  testObjectRefs?: GetSessionResponseBodyDataResourceRefsTestObjectRefs[];
  static names(): { [key: string]: string } {
    return {
      attachments: 'Attachments',
      knowledgeRefs: 'KnowledgeRefs',
      testObjectRefs: 'TestObjectRefs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachments: { 'type': 'array', 'itemType': GetSessionResponseBodyDataResourceRefsAttachments },
      knowledgeRefs: { 'type': 'array', 'itemType': GetSessionResponseBodyDataResourceRefsKnowledgeRefs },
      testObjectRefs: { 'type': 'array', 'itemType': GetSessionResponseBodyDataResourceRefsTestObjectRefs },
    };
  }

  validate() {
    if(Array.isArray(this.attachments)) {
      $dara.Model.validateArray(this.attachments);
    }
    if(Array.isArray(this.knowledgeRefs)) {
      $dara.Model.validateArray(this.knowledgeRefs);
    }
    if(Array.isArray(this.testObjectRefs)) {
      $dara.Model.validateArray(this.testObjectRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyDataTasksBusinessTaskRef extends $dara.Model {
  /**
   * @remarks
   * 业务任务 ID。
   * 
   * @example
   * 63921e09-38ec-515f-b50f-7c914f1f10e0
   */
  businessTaskId?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 会话 ID。
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * conversation_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      businessTaskId: 'BusinessTaskId',
      id: 'Id',
      sessionId: 'SessionId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      id: 'string',
      sessionId: 'string',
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

export class GetSessionResponseBodyDataTasksTaskRef extends $dara.Model {
  /**
   * @remarks
   * 业务任务 ID。
   * 
   * @example
   * 63921e09-38ec-515f-b50f-7c914f1f10e0
   */
  businessTaskId?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 会话 ID。
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * conversation_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      businessTaskId: 'BusinessTaskId',
      id: 'Id',
      sessionId: 'SessionId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      id: 'string',
      sessionId: 'string',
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

export class GetSessionResponseBodyDataTasks extends $dara.Model {
  /**
   * @remarks
   * 业务任务引用。
   */
  businessTaskRef?: GetSessionResponseBodyDataTasksBusinessTaskRef;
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
  revision?: number;
  /**
   * @remarks
   * 处理阶段。
   * 
   * This parameter is required.
   * 
   * @example
   * running
   */
  stage?: string;
  /**
   * @remarks
   * 任务引用。
   * 
   * This parameter is required.
   */
  taskRef?: GetSessionResponseBodyDataTasksTaskRef;
  static names(): { [key: string]: string } {
    return {
      businessTaskRef: 'BusinessTaskRef',
      name: 'Name',
      revision: 'Revision',
      stage: 'Stage',
      taskRef: 'TaskRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskRef: GetSessionResponseBodyDataTasksBusinessTaskRef,
      name: 'string',
      revision: 'number',
      stage: 'string',
      taskRef: GetSessionResponseBodyDataTasksTaskRef,
    };
  }

  validate() {
    if(this.businessTaskRef && typeof (this.businessTaskRef as any).validate === 'function') {
      (this.businessTaskRef as any).validate();
    }
    if(this.taskRef && typeof (this.taskRef as any).validate === 'function') {
      (this.taskRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 活跃运行 ID。
   * 
   * @example
   * bdcda07b-ec15-5ca6-9326-4a5e61cdf194
   */
  activeRunId?: string;
  /**
   * @remarks
   * 是否归档。
   * 
   * This parameter is required.
   */
  archived?: boolean;
  /**
   * @remarks
   * 会话归档时间。仅在已归档且有时间记录时返回。
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  archivedAt?: string;
  /**
   * @remarks
   * 当前对象或工作空间支持的操作能力。
   * 
   * This parameter is required.
   */
  capabilities?: GetSessionResponseBodyDataCapabilities;
  /**
   * @remarks
   * 创建时刻，示例使用 ISO 8601 格式。
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * 是否还有下一页。为 true 时使用返回的 NextToken 继续查询。
   * 
   * This parameter is required.
   */
  hasMore?: boolean;
  /**
   * @remarks
   * 当前会话水位。重建指定轮快照后使用 RequestedRun.LastSequence 续流。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  lastSequence?: string;
  /**
   * @remarks
   * 最新运行 ID。
   * 
   * @example
   * ae8679b3-1e19-5c9d-8a66-759a44e8e3c7
   */
  latestRunId?: string;
  /**
   * @remarks
   * 当前生命周期版本标签。归档或删除前原样回传，保留标签内的引号。
   * 
   * This parameter is required.
   * 
   * @example
   * "lifecycle-1"
   */
  lifecycleETag?: string;
  /**
   * @remarks
   * 从旧到新排列的近期消息。空会话返回空数组。
   * 
   * This parameter is required.
   */
  messages?: GetSessionResponseBodyDataMessages[];
  /**
   * @remarks
   * 会话的新任务使用的模型档位。无法确定时省略。
   * 
   * @example
   * fast
   */
  modelTier?: string;
  /**
   * @remarks
   * HasMore 为 true 时返回。在同一会话或相同列表筛选条件下原样续页。
   * 
   * @example
   * eyJwYWdlIjoyfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * 待处理中断。
   */
  pendingInterrupt?: GetSessionResponseBodyDataPendingInterrupt;
  /**
   * @remarks
   * 请求的运行。
   */
  requestedRun?: GetSessionResponseBodyDataRequestedRun;
  /**
   * @remarks
   * 资源引用列表。
   * 
   * This parameter is required.
   */
  resourceRefs?: GetSessionResponseBodyDataResourceRefs;
  /**
   * @remarks
   * 修订版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 会话 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 任务列表。
   * 
   * This parameter is required.
   */
  tasks?: GetSessionResponseBodyDataTasks[];
  /**
   * @remarks
   * 会话的新任务使用的思考选项。无法确定时省略。
   * 
   * @example
   * default
   */
  thinkingOption?: string;
  /**
   * @remarks
   * 标题。
   * 
   * This parameter is required.
   * 
   * @example
   * 登录回归
   */
  title?: string;
  /**
   * @remarks
   * 更新时刻，示例使用 ISO 8601 格式。
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      activeRunId: 'ActiveRunId',
      archived: 'Archived',
      archivedAt: 'ArchivedAt',
      capabilities: 'Capabilities',
      createdAt: 'CreatedAt',
      hasMore: 'HasMore',
      lastSequence: 'LastSequence',
      latestRunId: 'LatestRunId',
      lifecycleETag: 'LifecycleETag',
      messages: 'Messages',
      modelTier: 'ModelTier',
      nextToken: 'NextToken',
      pendingInterrupt: 'PendingInterrupt',
      requestedRun: 'RequestedRun',
      resourceRefs: 'ResourceRefs',
      revision: 'Revision',
      sessionId: 'SessionId',
      tasks: 'Tasks',
      thinkingOption: 'ThinkingOption',
      title: 'Title',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeRunId: 'string',
      archived: 'boolean',
      archivedAt: 'string',
      capabilities: GetSessionResponseBodyDataCapabilities,
      createdAt: 'string',
      hasMore: 'boolean',
      lastSequence: 'string',
      latestRunId: 'string',
      lifecycleETag: 'string',
      messages: { 'type': 'array', 'itemType': GetSessionResponseBodyDataMessages },
      modelTier: 'string',
      nextToken: 'string',
      pendingInterrupt: GetSessionResponseBodyDataPendingInterrupt,
      requestedRun: GetSessionResponseBodyDataRequestedRun,
      resourceRefs: GetSessionResponseBodyDataResourceRefs,
      revision: 'number',
      sessionId: 'string',
      tasks: { 'type': 'array', 'itemType': GetSessionResponseBodyDataTasks },
      thinkingOption: 'string',
      title: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    if(this.capabilities && typeof (this.capabilities as any).validate === 'function') {
      (this.capabilities as any).validate();
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    if(this.pendingInterrupt && typeof (this.pendingInterrupt as any).validate === 'function') {
      (this.pendingInterrupt as any).validate();
    }
    if(this.requestedRun && typeof (this.requestedRun as any).validate === 'function') {
      (this.requestedRun as any).validate();
    }
    if(this.resourceRefs && typeof (this.resourceRefs as any).validate === 'function') {
      (this.resourceRefs as any).validate();
    }
    if(Array.isArray(this.tasks)) {
      $dara.Model.validateArray(this.tasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: GetSessionResponseBodyData;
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
      data: GetSessionResponseBodyData,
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

