// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTestingTaskResponseBodyDataReadyScope extends $dara.Model {
  /**
   * @remarks
   * 轮 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * cc072db3-afe0-5850-9dc4-b56223c28a20
   */
  roundId?: string;
  /**
   * @remarks
   * 范围摘要值。
   * 
   * This parameter is required.
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  scopeDigest?: string;
  /**
   * @remarks
   * 范围修订版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  scopeRevision?: number;
  static names(): { [key: string]: string } {
    return {
      roundId: 'RoundId',
      scopeDigest: 'ScopeDigest',
      scopeRevision: 'ScopeRevision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roundId: 'string',
      scopeDigest: 'string',
      scopeRevision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestingTaskResponseBodyDataReportRefsTaskRef extends $dara.Model {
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
   * 对话 ID。
   * 
   * @example
   * f82b63b0-3703-54e8-9fde-1b967ef09b8e
   */
  conversationId?: string;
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
      businessTaskId: 'BusinessTaskId',
      conversationId: 'ConversationId',
      id: 'Id',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      conversationId: 'string',
      id: 'string',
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

export class GetTestingTaskResponseBodyDataReportRefs extends $dara.Model {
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
   * 该报告是否为当前计划的任务级主报告。
   * 
   * This parameter is required.
   */
  isPrimary?: boolean;
  /**
   * @remarks
   * 报告所属的业务计划版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  planRevision?: number;
  /**
   * @remarks
   * 报告 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * dd16db5f-5870-5714-ba84-04815d924c4b
   */
  reportId?: string;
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
   * 任务引用。
   * 
   * This parameter is required.
   */
  taskRef?: GetTestingTaskResponseBodyDataReportRefsTaskRef;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      isPrimary: 'IsPrimary',
      planRevision: 'PlanRevision',
      reportId: 'ReportId',
      revision: 'Revision',
      taskRef: 'TaskRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      isPrimary: 'boolean',
      planRevision: 'number',
      reportId: 'string',
      revision: 'number',
      taskRef: GetTestingTaskResponseBodyDataReportRefsTaskRef,
    };
  }

  validate() {
    if(this.taskRef && typeof (this.taskRef as any).validate === 'function') {
      (this.taskRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestingTaskResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 执行完成后清理阶段的状态。
   * 
   * @example
   * PENDING
   */
  cleanupStatus?: string;
  /**
   * @remarks
   * 对话 ID。
   * 
   * @example
   * f82b63b0-3703-54e8-9fde-1b967ef09b8e
   */
  conversationId?: string;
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
   * 执行结果评估阶段的状态。
   * 
   * @example
   * PENDING
   */
  evaluationStatus?: string;
  /**
   * @remarks
   * 测试执行阶段的状态。
   * 
   * @example
   * RUNNING
   */
  executionStatus?: string;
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
   * 阶段。
   * 
   * This parameter is required.
   * 
   * @example
   * EXECUTE
   */
  phase?: string;
  /**
   * @remarks
   * 准备错误。
   */
  preparationError?: { [key: string]: any };
  /**
   * @remarks
   * 准备状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  preparationStatus?: string;
  /**
   * @remarks
   * 就绪范围。
   */
  readyScope?: GetTestingTaskResponseBodyDataReadyScope;
  /**
   * @remarks
   * 报告引用列表。
   * 
   * This parameter is required.
   */
  reportRefs?: GetTestingTaskResponseBodyDataReportRefs[];
  /**
   * @remarks
   * 要求的输入列表。
   */
  requiredInputs?: { [key: string]: any }[];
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
   * 当前资源或操作的处理状态。
   * 
   * This parameter is required.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * 目标 ID。
   * 
   * @example
   * a762c545-b02d-49e1-8ec7-5f820703b030
   */
  targetId?: string;
  /**
   * @remarks
   * 任务 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * f627f57a-8eda-5120-aa65-a5548a5e21f1
   */
  taskId?: string;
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
  /**
   * @remarks
   * 判定。
   * 
   * This parameter is required.
   * 
   * @example
   * PASS
   */
  verdict?: string;
  static names(): { [key: string]: string } {
    return {
      cleanupStatus: 'CleanupStatus',
      conversationId: 'ConversationId',
      createdAt: 'CreatedAt',
      evaluationStatus: 'EvaluationStatus',
      executionStatus: 'ExecutionStatus',
      name: 'Name',
      phase: 'Phase',
      preparationError: 'PreparationError',
      preparationStatus: 'PreparationStatus',
      readyScope: 'ReadyScope',
      reportRefs: 'ReportRefs',
      requiredInputs: 'RequiredInputs',
      revision: 'Revision',
      status: 'Status',
      targetId: 'TargetId',
      taskId: 'TaskId',
      updatedAt: 'UpdatedAt',
      verdict: 'Verdict',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cleanupStatus: 'string',
      conversationId: 'string',
      createdAt: 'string',
      evaluationStatus: 'string',
      executionStatus: 'string',
      name: 'string',
      phase: 'string',
      preparationError: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      preparationStatus: 'string',
      readyScope: GetTestingTaskResponseBodyDataReadyScope,
      reportRefs: { 'type': 'array', 'itemType': GetTestingTaskResponseBodyDataReportRefs },
      requiredInputs: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      revision: 'number',
      status: 'string',
      targetId: 'string',
      taskId: 'string',
      updatedAt: 'string',
      verdict: 'string',
    };
  }

  validate() {
    if(this.preparationError) {
      $dara.Model.validateMap(this.preparationError);
    }
    if(this.readyScope && typeof (this.readyScope as any).validate === 'function') {
      (this.readyScope as any).validate();
    }
    if(Array.isArray(this.reportRefs)) {
      $dara.Model.validateArray(this.reportRefs);
    }
    if(Array.isArray(this.requiredInputs)) {
      $dara.Model.validateArray(this.requiredInputs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTestingTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: GetTestingTaskResponseBodyData;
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
      data: GetTestingTaskResponseBodyData,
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

