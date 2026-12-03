// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSessionRunEventStreamResponseBodyEventMessagesMetadataRuntimeInput extends $dara.Model {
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
      inputId: 'inputId',
      ordinal: 'ordinal',
      reply: 'reply',
      status: 'status',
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

export class GetSessionRunEventStreamResponseBodyEventMessagesMetadata extends $dara.Model {
  /**
   * @remarks
   * 按 inputId 关联这条补充的处理状态。
   */
  runtimeInput?: GetSessionRunEventStreamResponseBodyEventMessagesMetadataRuntimeInput;
  static names(): { [key: string]: string } {
    return {
      runtimeInput: 'runtimeInput',
    };
  }

  static types(): { [key: string]: any } {
    return {
      runtimeInput: GetSessionRunEventStreamResponseBodyEventMessagesMetadataRuntimeInput,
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

export class GetSessionRunEventStreamResponseBodyEventMessages extends $dara.Model {
  /**
   * @remarks
   * 内容。
   * 
   * This parameter is required.
   * 
   * @example
   * 验证登录流程
   */
  content?: string;
  /**
   * @remarks
   * 不透明消息标识。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 补充输入的公开处理状态。
   */
  metadata?: GetSessionRunEventStreamResponseBodyEventMessagesMetadata;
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
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      id: 'id',
      metadata: 'metadata',
      role: 'role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      id: 'string',
      metadata: GetSessionRunEventStreamResponseBodyEventMessagesMetadata,
      role: 'string',
    };
  }

  validate() {
    if(this.metadata && typeof (this.metadata as any).validate === 'function') {
      (this.metadata as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionRunEventStreamResponseBodyEventOutcome extends $dara.Model {
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * success
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptAuthorizationScope extends $dara.Model {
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

export class GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptBusinessTaskRef extends $dara.Model {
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

export class GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptExecutionStrategy extends $dara.Model {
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

export class GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptTargetTaskRef extends $dara.Model {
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

export class GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterrupt extends $dara.Model {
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
  authorizationScope?: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptAuthorizationScope;
  /**
   * @remarks
   * 本次待办绑定的业务测试任务。使用 Id 读取 GetTestingTask。
   */
  businessTaskRef?: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptBusinessTaskRef;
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
  executionStrategy?: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptExecutionStrategy;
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
  targetTaskRef?: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptTargetTaskRef;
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
      authorizationScope: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptAuthorizationScope,
      businessTaskRef: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptBusinessTaskRef,
      decisionKind: 'string',
      description: 'string',
      executionStrategy: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptExecutionStrategy,
      expiresAt: 'string',
      interruptId: 'string',
      planRevision: 'number',
      scopeDigest: 'string',
      scopeRevision: 'number',
      targetTaskRef: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterruptTargetTaskRef,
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

export class GetSessionRunEventStreamResponseBodyEventSnapshot extends $dara.Model {
  /**
   * @remarks
   * 待处理中断。
   */
  pendingInterrupt?: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterrupt;
  static names(): { [key: string]: string } {
    return {
      pendingInterrupt: 'PendingInterrupt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pendingInterrupt: GetSessionRunEventStreamResponseBodyEventSnapshotPendingInterrupt,
    };
  }

  validate() {
    if(this.pendingInterrupt && typeof (this.pendingInterrupt as any).validate === 'function') {
      (this.pendingInterrupt as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionRunEventStreamResponseBodyEventValue extends $dara.Model {
  /**
   * @remarks
   * 获取有界快照的 Action。
   * 
   * @example
   * GetSession
   */
  action?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionRunEventStreamResponseBodyEvent extends $dara.Model {
  /**
   * @remarks
   * RUN_ERROR 必填，本轮失败的错误码。
   * 
   * @example
   * ResourceNotFound
   */
  code?: string;
  /**
   * @remarks
   * TEXT_MESSAGE_CONTENT 必填。按顺序把本段文本追加到相同 messageId。
   * 
   * @example
   * 开始执行
   */
  delta?: string;
  /**
   * @remarks
   * RUN_ERROR 必填，给调用方展示的错误信息。
   * 
   * @example
   * 登录用例已完成
   */
  message?: string;
  /**
   * @remarks
   * TEXT_MESSAGE_START、TEXT_MESSAGE_CONTENT、TEXT_MESSAGE_END 必填。不透明字符串。
   * 
   * @example
   * 7a048d11-7db9-51e0-ae5d-2014369051d6
   */
  messageId?: string;
  /**
   * @remarks
   * MESSAGES_SNAPSHOT 必填，按顺序用以下消息替换本地消息。
   */
  messages?: GetSessionRunEventStreamResponseBodyEventMessages[];
  /**
   * @remarks
   * CUSTOM 必填。ats.snapshot_required 要求用指定 RunId 调 GetSession 重建快照后续读。
   * 
   * @example
   * ats.snapshot_required
   */
  name?: string;
  /**
   * @remarks
   * RUN_FINISHED 必填，表示本轮已结束。
   */
  outcome?: GetSessionRunEventStreamResponseBodyEventOutcome;
  /**
   * @remarks
   * RUN_STARTED 使用的 AG-UI 协议版本。
   * 
   * @example
   * 1.0
   */
  protocolVersion?: string;
  /**
   * @remarks
   * TEXT_MESSAGE_START 必填，助手消息为 assistant。
   * 
   * @example
   * assistant
   */
  role?: string;
  /**
   * @remarks
   * RUN_STARTED 和 RUN_FINISHED 必填，等于外层 RunId。
   * 
   * @example
   * 1cf936e7-dad9-5e91-97aa-b50a6c958174
   */
  runId?: string;
  /**
   * @remarks
   * STATE_SNAPSHOT 必填。存在待确认事项时读取 PendingInterrupt。
   */
  snapshot?: GetSessionRunEventStreamResponseBodyEventSnapshot;
  /**
   * @remarks
   * STEP_STARTED 和 STEP_FINISHED 必填，标识对应步骤。
   * 
   * @example
   * 验证登录
   */
  stepName?: string;
  /**
   * @remarks
   * RUN_STARTED 和 RUN_FINISHED 必填，等于外层 SessionId。
   * 
   * @example
   * 7922d0a1-17cc-581e-b11f-b4158aa5602e
   */
  threadId?: string;
  /**
   * @remarks
   * AG-UI 事件类型，区分大小写。下列字段按事件类型出现。
   * 
   * This parameter is required.
   * 
   * @example
   * RUN_STARTED
   */
  type?: string;
  /**
   * @remarks
   * CUSTOM 的可选恢复提示。
   */
  value?: GetSessionRunEventStreamResponseBodyEventValue;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      delta: 'delta',
      message: 'message',
      messageId: 'messageId',
      messages: 'messages',
      name: 'name',
      outcome: 'outcome',
      protocolVersion: 'protocolVersion',
      role: 'role',
      runId: 'runId',
      snapshot: 'snapshot',
      stepName: 'stepName',
      threadId: 'threadId',
      type: 'type',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      delta: 'string',
      message: 'string',
      messageId: 'string',
      messages: { 'type': 'array', 'itemType': GetSessionRunEventStreamResponseBodyEventMessages },
      name: 'string',
      outcome: GetSessionRunEventStreamResponseBodyEventOutcome,
      protocolVersion: 'string',
      role: 'string',
      runId: 'string',
      snapshot: GetSessionRunEventStreamResponseBodyEventSnapshot,
      stepName: 'string',
      threadId: 'string',
      type: 'string',
      value: GetSessionRunEventStreamResponseBodyEventValue,
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    if(this.outcome && typeof (this.outcome as any).validate === 'function') {
      (this.outcome as any).validate();
    }
    if(this.snapshot && typeof (this.snapshot as any).validate === 'function') {
      (this.snapshot as any).validate();
    }
    if(this.value && typeof (this.value as any).validate === 'function') {
      (this.value as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSessionRunEventStreamResponseBody extends $dara.Model {
  /**
   * @remarks
   * 按 type 读取条件字段。AG-UI 字段使用原生大小写。
   * 
   * This parameter is required.
   */
  event?: GetSessionRunEventStreamResponseBodyEvent;
  /**
   * @remarks
   * 协议版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1.0
   */
  protocolVersion?: string;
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
   * 与 SSE id 相同的持久化会话事件序号（十进制字符串），过滤后允许跳号。心跳没有 Sequence。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  sequence?: string;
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
   * 工作空间 ID。使用目标工作空间的标识，可从 ListWorkspaces 的返回结果获取。
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      event: 'Event',
      protocolVersion: 'ProtocolVersion',
      requestId: 'RequestId',
      runId: 'RunId',
      sequence: 'Sequence',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      event: GetSessionRunEventStreamResponseBodyEvent,
      protocolVersion: 'string',
      requestId: 'string',
      runId: 'string',
      sequence: 'string',
      sessionId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.event && typeof (this.event as any).validate === 'function') {
      (this.event as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

