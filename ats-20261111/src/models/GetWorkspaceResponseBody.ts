// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkspaceResponseBodyDataCapabilitiesObjectTypes extends $dara.Model {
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

export class GetWorkspaceResponseBodyDataCapabilities extends $dara.Model {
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
  objectTypes?: GetWorkspaceResponseBodyDataCapabilitiesObjectTypes[];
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
      objectTypes: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataCapabilitiesObjectTypes },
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

export class GetWorkspaceResponseBodyDataLimits extends $dara.Model {
  /**
   * @remarks
   * 最大输入字符数。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  maxInputCharacters?: number;
  /**
   * @remarks
   * 最大响应字节数，单位为字节。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  maxResponseBytes?: number;
  /**
   * @remarks
   * 单页最多返回的记录数。
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * 流最大秒数，单位为秒。
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  streamMaxSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      maxInputCharacters: 'MaxInputCharacters',
      maxResponseBytes: 'MaxResponseBytes',
      maxResults: 'MaxResults',
      streamMaxSeconds: 'StreamMaxSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxInputCharacters: 'number',
      maxResponseBytes: 'number',
      maxResults: 'number',
      streamMaxSeconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataPrivateNetworkSetup extends $dara.Model {
  /**
   * @remarks
   * 探测或业务流量使用的源地址网段，采用 CIDR 表示。
   */
  sourceCidrs?: string[];
  /**
   * @remarks
   * 状态。
   * 
   * This parameter is required.
   * 
   * @example
   * PREPARING
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      sourceCidrs: 'SourceCidrs',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceCidrs: { 'type': 'array', 'itemType': 'string' },
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sourceCidrs)) {
      $dara.Model.validateArray(this.sourceCidrs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningPeeringIssueConflicts extends $dara.Model {
  /**
   * @remarks
   * 发生重叠的 IPv4 网段。
   * 
   * This parameter is required.
   * 
   * @example
   * 10.0.0.0/8
   */
  cidr?: string;
  /**
   * @remarks
   * 冲突网段的来源：VPC、路由或已占用的地址段。
   * 
   * This parameter is required.
   * 
   * @example
   * ROUTE
   */
  source?: string;
  /**
   * @remarks
   * 产生该路由的路由表 ID。
   * 
   * @example
   * vtb-bp1example00000000001
   */
  tableId?: string;
  static names(): { [key: string]: string } {
    return {
      cidr: 'Cidr',
      source: 'Source',
      tableId: 'TableId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidr: 'string',
      source: 'string',
      tableId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningPeeringIssue extends $dara.Model {
  /**
   * @remarks
   * 发生错误时执行的操作。
   * 
   * @example
   * ALLOCATE_CIDR
   */
  action?: string;
  /**
   * @remarks
   * 本次操作的诊断错误码。
   * 
   * This parameter is required.
   * 
   * @example
   * CIDR_CONFLICT
   */
  code?: string;
  /**
   * @remarks
   * 与候选网段重叠的地址段及其来源。
   */
  conflicts?: GetWorkspaceResponseBodyDataProvisioningPeeringIssueConflicts[];
  /**
   * @remarks
   * 用于查询本次故障的诊断编号。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  diagnosticId?: string;
  /**
   * @remarks
   * 操作失败的时间。
   * 
   * @example
   * 2026-12-01T08:15:00Z
   */
  failedAt?: string;
  /**
   * @remarks
   * 发生错误的操作子项标识。
   * 
   * @example
   * MODEL_CONNECTION
   */
  item?: string;
  /**
   * @remarks
   * 分配中转网段所需的 IPv4 CIDR 前缀长度。
   * 
   * @example
   * 24
   */
  requiredPrefix?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      code: 'Code',
      conflicts: 'Conflicts',
      diagnosticId: 'DiagnosticId',
      failedAt: 'FailedAt',
      item: 'Item',
      requiredPrefix: 'RequiredPrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      code: 'string',
      conflicts: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningPeeringIssueConflicts },
      diagnosticId: 'string',
      failedAt: 'string',
      item: 'string',
      requiredPrefix: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningPeeringItemsIssueConflicts extends $dara.Model {
  /**
   * @remarks
   * 发生重叠的 IPv4 网段。
   * 
   * This parameter is required.
   * 
   * @example
   * 10.0.0.0/8
   */
  cidr?: string;
  /**
   * @remarks
   * 冲突网段的来源：VPC、路由或已占用的地址段。
   * 
   * This parameter is required.
   * 
   * @example
   * ROUTE
   */
  source?: string;
  /**
   * @remarks
   * 产生该路由的路由表 ID。
   * 
   * @example
   * vtb-bp1example00000000001
   */
  tableId?: string;
  static names(): { [key: string]: string } {
    return {
      cidr: 'Cidr',
      source: 'Source',
      tableId: 'TableId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidr: 'string',
      source: 'string',
      tableId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningPeeringItemsIssue extends $dara.Model {
  /**
   * @remarks
   * 发生错误时执行的操作。
   * 
   * @example
   * ALLOCATE_CIDR
   */
  action?: string;
  /**
   * @remarks
   * 本次操作的诊断错误码。
   * 
   * This parameter is required.
   * 
   * @example
   * CIDR_CONFLICT
   */
  code?: string;
  /**
   * @remarks
   * 与候选网段重叠的地址段及其来源。
   */
  conflicts?: GetWorkspaceResponseBodyDataProvisioningPeeringItemsIssueConflicts[];
  /**
   * @remarks
   * 用于查询本次故障的诊断编号。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  diagnosticId?: string;
  /**
   * @remarks
   * 操作失败的时间。
   * 
   * @example
   * 2026-12-01T08:15:00Z
   */
  failedAt?: string;
  /**
   * @remarks
   * 发生错误的操作子项标识。
   * 
   * @example
   * MODEL_CONNECTION
   */
  item?: string;
  /**
   * @remarks
   * 分配中转网段所需的 IPv4 CIDR 前缀长度。
   * 
   * @example
   * 24
   */
  requiredPrefix?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      code: 'Code',
      conflicts: 'Conflicts',
      diagnosticId: 'DiagnosticId',
      failedAt: 'FailedAt',
      item: 'Item',
      requiredPrefix: 'RequiredPrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      code: 'string',
      conflicts: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningPeeringItemsIssueConflicts },
      diagnosticId: 'string',
      failedAt: 'string',
      item: 'string',
      requiredPrefix: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningPeeringItems extends $dara.Model {
  /**
   * @remarks
   * 步骤或子项失败时的诊断信息。
   */
  issue?: GetWorkspaceResponseBodyDataProvisioningPeeringItemsIssue;
  /**
   * @remarks
   * 执行子项的名称。
   * 
   * This parameter is required.
   * 
   * @example
   * MODEL_CONNECTION
   */
  name?: string;
  /**
   * @remarks
   * 当前步骤或子项的状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      issue: 'Issue',
      name: 'Name',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      issue: GetWorkspaceResponseBodyDataProvisioningPeeringItemsIssue,
      name: 'string',
      state: 'string',
    };
  }

  validate() {
    if(this.issue && typeof (this.issue as any).validate === 'function') {
      (this.issue as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningPeering extends $dara.Model {
  /**
   * @remarks
   * 阻塞当前步骤的前置步骤标识。
   * 
   * @example
   * VPC
   */
  blockedBy?: string;
  /**
   * @remarks
   * 补充说明当前进度的状态码。
   * 
   * @example
   * NAMESPACE_READY
   */
  detail?: string;
  /**
   * @remarks
   * 步骤或子项失败时的诊断信息。
   */
  issue?: GetWorkspaceResponseBodyDataProvisioningPeeringIssue;
  /**
   * @remarks
   * 该步骤下各个子项的执行进度。
   */
  items?: GetWorkspaceResponseBodyDataProvisioningPeeringItems[];
  /**
   * @remarks
   * 准备步骤的标识。
   * 
   * This parameter is required.
   * 
   * @example
   * WORKSPACE
   */
  kind?: string;
  /**
   * @remarks
   * 当前步骤或子项的状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  state?: string;
  /**
   * @remarks
   * ATS 是否正在核验该步骤的云端状态。
   * 
   * @example
   * true
   */
  verifying?: boolean;
  static names(): { [key: string]: string } {
    return {
      blockedBy: 'BlockedBy',
      detail: 'Detail',
      issue: 'Issue',
      items: 'Items',
      kind: 'Kind',
      state: 'State',
      verifying: 'Verifying',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockedBy: 'string',
      detail: 'string',
      issue: GetWorkspaceResponseBodyDataProvisioningPeeringIssue,
      items: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningPeeringItems },
      kind: 'string',
      state: 'string',
      verifying: 'boolean',
    };
  }

  validate() {
    if(this.issue && typeof (this.issue as any).validate === 'function') {
      (this.issue as any).validate();
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningRuntime extends $dara.Model {
  /**
   * @remarks
   * 当前是否允许重新准备运行环境。
   * 
   * @example
   * true
   */
  canPrepare?: boolean;
  /**
   * @remarks
   * 最后一次确认云端运行环境状态的时间。
   * 
   * @example
   * 2026-12-01T08:15:00Z
   */
  confirmedAt?: string;
  /**
   * @remarks
   * 用于查询本次故障的诊断编号。
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  diagnosticId?: string;
  /**
   * @remarks
   * 运行环境操作的错误码。
   * 
   * @example
   * NETWORK_DISABLED
   */
  errorCode?: string;
  /**
   * @remarks
   * 失败的运行环境操作 ID。
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  failedOperationId?: string;
  /**
   * @remarks
   * 运行环境的代次。
   * 
   * @example
   * 1
   */
  generation?: number;
  /**
   * @remarks
   * 最近一次记录的云端状态。
   * 
   * @example
   * Initialized
   */
  lastStatus?: string;
  /**
   * @remarks
   * 当前公网工作空间的沙箱公网出口 IPv4，可用于配置被测服务的访问白名单。仅在当前运行环境的地址可核验时返回，重建后需核对地址。
   * 
   * @example
   * 203.0.113.24
   */
  publicEgressIp?: string;
  /**
   * @remarks
   * 当前步骤或子项的状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      canPrepare: 'CanPrepare',
      confirmedAt: 'ConfirmedAt',
      diagnosticId: 'DiagnosticId',
      errorCode: 'ErrorCode',
      failedOperationId: 'FailedOperationId',
      generation: 'Generation',
      lastStatus: 'LastStatus',
      publicEgressIp: 'PublicEgressIp',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canPrepare: 'boolean',
      confirmedAt: 'string',
      diagnosticId: 'string',
      errorCode: 'string',
      failedOperationId: 'string',
      generation: 'number',
      lastStatus: 'string',
      publicEgressIp: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningStepsIssueConflicts extends $dara.Model {
  /**
   * @remarks
   * 发生重叠的 IPv4 网段。
   * 
   * This parameter is required.
   * 
   * @example
   * 10.0.0.0/8
   */
  cidr?: string;
  /**
   * @remarks
   * 冲突网段的来源：VPC、路由或已占用的地址段。
   * 
   * This parameter is required.
   * 
   * @example
   * ROUTE
   */
  source?: string;
  /**
   * @remarks
   * 产生该路由的路由表 ID。
   * 
   * @example
   * vtb-bp1example00000000001
   */
  tableId?: string;
  static names(): { [key: string]: string } {
    return {
      cidr: 'Cidr',
      source: 'Source',
      tableId: 'TableId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidr: 'string',
      source: 'string',
      tableId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningStepsIssue extends $dara.Model {
  /**
   * @remarks
   * 发生错误时执行的操作。
   * 
   * @example
   * ALLOCATE_CIDR
   */
  action?: string;
  /**
   * @remarks
   * 本次操作的诊断错误码。
   * 
   * This parameter is required.
   * 
   * @example
   * CIDR_CONFLICT
   */
  code?: string;
  /**
   * @remarks
   * 与候选网段重叠的地址段及其来源。
   */
  conflicts?: GetWorkspaceResponseBodyDataProvisioningStepsIssueConflicts[];
  /**
   * @remarks
   * 用于查询本次故障的诊断编号。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  diagnosticId?: string;
  /**
   * @remarks
   * 操作失败的时间。
   * 
   * @example
   * 2026-12-01T08:15:00Z
   */
  failedAt?: string;
  /**
   * @remarks
   * 发生错误的操作子项标识。
   * 
   * @example
   * MODEL_CONNECTION
   */
  item?: string;
  /**
   * @remarks
   * 分配中转网段所需的 IPv4 CIDR 前缀长度。
   * 
   * @example
   * 24
   */
  requiredPrefix?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      code: 'Code',
      conflicts: 'Conflicts',
      diagnosticId: 'DiagnosticId',
      failedAt: 'FailedAt',
      item: 'Item',
      requiredPrefix: 'RequiredPrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      code: 'string',
      conflicts: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningStepsIssueConflicts },
      diagnosticId: 'string',
      failedAt: 'string',
      item: 'string',
      requiredPrefix: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningStepsItemsIssueConflicts extends $dara.Model {
  /**
   * @remarks
   * 发生重叠的 IPv4 网段。
   * 
   * This parameter is required.
   * 
   * @example
   * 10.0.0.0/8
   */
  cidr?: string;
  /**
   * @remarks
   * 冲突网段的来源：VPC、路由或已占用的地址段。
   * 
   * This parameter is required.
   * 
   * @example
   * ROUTE
   */
  source?: string;
  /**
   * @remarks
   * 产生该路由的路由表 ID。
   * 
   * @example
   * vtb-bp1example00000000001
   */
  tableId?: string;
  static names(): { [key: string]: string } {
    return {
      cidr: 'Cidr',
      source: 'Source',
      tableId: 'TableId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidr: 'string',
      source: 'string',
      tableId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningStepsItemsIssue extends $dara.Model {
  /**
   * @remarks
   * 发生错误时执行的操作。
   * 
   * @example
   * ALLOCATE_CIDR
   */
  action?: string;
  /**
   * @remarks
   * 本次操作的诊断错误码。
   * 
   * This parameter is required.
   * 
   * @example
   * CIDR_CONFLICT
   */
  code?: string;
  /**
   * @remarks
   * 与候选网段重叠的地址段及其来源。
   */
  conflicts?: GetWorkspaceResponseBodyDataProvisioningStepsItemsIssueConflicts[];
  /**
   * @remarks
   * 用于查询本次故障的诊断编号。
   * 
   * This parameter is required.
   * 
   * @example
   * 9a8f246e-2767-4c38-bf44-b20b617a51c6
   */
  diagnosticId?: string;
  /**
   * @remarks
   * 操作失败的时间。
   * 
   * @example
   * 2026-12-01T08:15:00Z
   */
  failedAt?: string;
  /**
   * @remarks
   * 发生错误的操作子项标识。
   * 
   * @example
   * MODEL_CONNECTION
   */
  item?: string;
  /**
   * @remarks
   * 分配中转网段所需的 IPv4 CIDR 前缀长度。
   * 
   * @example
   * 24
   */
  requiredPrefix?: number;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      code: 'Code',
      conflicts: 'Conflicts',
      diagnosticId: 'DiagnosticId',
      failedAt: 'FailedAt',
      item: 'Item',
      requiredPrefix: 'RequiredPrefix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      code: 'string',
      conflicts: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningStepsItemsIssueConflicts },
      diagnosticId: 'string',
      failedAt: 'string',
      item: 'string',
      requiredPrefix: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningStepsItems extends $dara.Model {
  /**
   * @remarks
   * 步骤或子项失败时的诊断信息。
   */
  issue?: GetWorkspaceResponseBodyDataProvisioningStepsItemsIssue;
  /**
   * @remarks
   * 执行子项的名称。
   * 
   * This parameter is required.
   * 
   * @example
   * MODEL_CONNECTION
   */
  name?: string;
  /**
   * @remarks
   * 当前步骤或子项的状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      issue: 'Issue',
      name: 'Name',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      issue: GetWorkspaceResponseBodyDataProvisioningStepsItemsIssue,
      name: 'string',
      state: 'string',
    };
  }

  validate() {
    if(this.issue && typeof (this.issue as any).validate === 'function') {
      (this.issue as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioningSteps extends $dara.Model {
  /**
   * @remarks
   * 阻塞当前步骤的前置步骤标识。
   * 
   * @example
   * VPC
   */
  blockedBy?: string;
  /**
   * @remarks
   * 补充说明当前进度的状态码。
   * 
   * @example
   * NAMESPACE_READY
   */
  detail?: string;
  /**
   * @remarks
   * 步骤或子项失败时的诊断信息。
   */
  issue?: GetWorkspaceResponseBodyDataProvisioningStepsIssue;
  /**
   * @remarks
   * 该步骤下各个子项的执行进度。
   */
  items?: GetWorkspaceResponseBodyDataProvisioningStepsItems[];
  /**
   * @remarks
   * 准备步骤的标识。
   * 
   * This parameter is required.
   * 
   * @example
   * WORKSPACE
   */
  kind?: string;
  /**
   * @remarks
   * 当前步骤或子项的状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  state?: string;
  /**
   * @remarks
   * ATS 是否正在核验该步骤的云端状态。
   * 
   * @example
   * true
   */
  verifying?: boolean;
  static names(): { [key: string]: string } {
    return {
      blockedBy: 'BlockedBy',
      detail: 'Detail',
      issue: 'Issue',
      items: 'Items',
      kind: 'Kind',
      state: 'State',
      verifying: 'Verifying',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blockedBy: 'string',
      detail: 'string',
      issue: GetWorkspaceResponseBodyDataProvisioningStepsIssue,
      items: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningStepsItems },
      kind: 'string',
      state: 'string',
      verifying: 'boolean',
    };
  }

  validate() {
    if(this.issue && typeof (this.issue as any).validate === 'function') {
      (this.issue as any).validate();
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataProvisioning extends $dara.Model {
  /**
   * @remarks
   * 是否仍有准备步骤在执行或等待执行。
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  active?: boolean;
  /**
   * @remarks
   * 这条准备记录是否已归档。
   * 
   * @example
   * false
   */
  archived?: boolean;
  /**
   * @remarks
   * VPC 对等连接的准备进度。
   */
  peering?: GetWorkspaceResponseBodyDataProvisioningPeering;
  /**
   * @remarks
   * 运行环境最近一次核验的结果。
   */
  runtime?: GetWorkspaceResponseBodyDataProvisioningRuntime;
  /**
   * @remarks
   * 本次创建过程的主要步骤。
   * 
   * This parameter is required.
   */
  steps?: GetWorkspaceResponseBodyDataProvisioningSteps[];
  static names(): { [key: string]: string } {
    return {
      active: 'Active',
      archived: 'Archived',
      peering: 'Peering',
      runtime: 'Runtime',
      steps: 'Steps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      active: 'boolean',
      archived: 'boolean',
      peering: GetWorkspaceResponseBodyDataProvisioningPeering,
      runtime: GetWorkspaceResponseBodyDataProvisioningRuntime,
      steps: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataProvisioningSteps },
    };
  }

  validate() {
    if(this.peering && typeof (this.peering as any).validate === 'function') {
      (this.peering as any).validate();
    }
    if(this.runtime && typeof (this.runtime as any).validate === 'function') {
      (this.runtime as any).validate();
    }
    if(Array.isArray(this.steps)) {
      $dara.Model.validateArray(this.steps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataTestNetworkAffectedTasks extends $dara.Model {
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
   * 任务 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * f627f57a-8eda-5120-aa65-a5548a5e21f1
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataTestNetworkProbeTargetsLatestAttempt extends $dara.Model {
  /**
   * @remarks
   * 代码。
   * 
   * @example
   * ResourceNotFound
   */
  code?: string;
  /**
   * @remarks
   * 结束时刻，示例使用 ISO 8601 格式。
   * 
   * @example
   * 2026-11-12T00:00:00Z
   */
  finishedAt?: string;
  /**
   * @remarks
   * 是否历史。
   * 
   * This parameter is required.
   */
  historical?: boolean;
  /**
   * @remarks
   * 操作 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * b192404c-4acf-58b3-97d9-5012b0773661
   */
  operationId?: string;
  /**
   * @remarks
   * 开始时刻，示例使用 ISO 8601 格式。
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-11T00:00:00Z
   */
  startedAt?: string;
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
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      finishedAt: 'FinishedAt',
      historical: 'Historical',
      operationId: 'OperationId',
      startedAt: 'StartedAt',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      finishedAt: 'string',
      historical: 'boolean',
      operationId: 'string',
      startedAt: 'string',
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

export class GetWorkspaceResponseBodyDataTestNetworkProbeTargets extends $dara.Model {
  /**
   * @remarks
   * 地址。
   * 
   * This parameter is required.
   * 
   * @example
   * app.example.com
   */
  address?: string;
  /**
   * @remarks
   * 最新尝试。
   */
  latestAttempt?: GetWorkspaceResponseBodyDataTestNetworkProbeTargetsLatestAttempt;
  /**
   * @remarks
   * TCP 探测的目标端口。
   * 
   * This parameter is required.
   * 
   * @example
   * 443
   */
  port?: number;
  /**
   * @remarks
   * 目标 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * a762c545-b02d-49e1-8ec7-5f820703b030
   */
  targetId?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      latestAttempt: 'LatestAttempt',
      port: 'Port',
      targetId: 'TargetId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      latestAttempt: GetWorkspaceResponseBodyDataTestNetworkProbeTargetsLatestAttempt,
      port: 'number',
      targetId: 'string',
    };
  }

  validate() {
    if(this.latestAttempt && typeof (this.latestAttempt as any).validate === 'function') {
      (this.latestAttempt as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataTestNetworkSwitches extends $dara.Model {
  /**
   * @remarks
   * 网段。
   * 
   * This parameter is required.
   * 
   * @example
   * 192.0.2.0/24
   */
  cidr?: string;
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
  static names(): { [key: string]: string } {
    return {
      cidr: 'Cidr',
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidr: 'string',
      id: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyDataTestNetwork extends $dara.Model {
  /**
   * @remarks
   * 受影响的任务列表。
   */
  affectedTasks?: GetWorkspaceResponseBodyDataTestNetworkAffectedTasks[];
  /**
   * @remarks
   * 模式。
   * 
   * This parameter is required.
   * 
   * @example
   * SELECTED
   */
  mode?: string;
  /**
   * @remarks
   * 探测目标列表。
   */
  probeTargets?: GetWorkspaceResponseBodyDataTestNetworkProbeTargets[];
  /**
   * @remarks
   * 就绪交换机 ID 列表。
   * 
   * This parameter is required.
   */
  readySwitchIds?: string[];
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
   * 路由错误。
   * 
   * @example
   * 目标路由尚未就绪
   */
  routeError?: string;
  /**
   * @remarks
   * 路由修订版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  routeRevision?: number;
  /**
   * @remarks
   * 路由状态。
   * 
   * This parameter is required.
   * 
   * @example
   * READY
   */
  routeState?: string;
  /**
   * @remarks
   * 安全分组 ID 列表。
   * 
   * This parameter is required.
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * 交换机列表。
   * 
   * This parameter is required.
   */
  switches?: GetWorkspaceResponseBodyDataTestNetworkSwitches[];
  /**
   * @remarks
   * 已验证路由修订版本。
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  verifiedRouteRevision?: number;
  static names(): { [key: string]: string } {
    return {
      affectedTasks: 'AffectedTasks',
      mode: 'Mode',
      probeTargets: 'ProbeTargets',
      readySwitchIds: 'ReadySwitchIds',
      revision: 'Revision',
      routeError: 'RouteError',
      routeRevision: 'RouteRevision',
      routeState: 'RouteState',
      securityGroupIds: 'SecurityGroupIds',
      switches: 'Switches',
      verifiedRouteRevision: 'VerifiedRouteRevision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedTasks: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataTestNetworkAffectedTasks },
      mode: 'string',
      probeTargets: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataTestNetworkProbeTargets },
      readySwitchIds: { 'type': 'array', 'itemType': 'string' },
      revision: 'number',
      routeError: 'string',
      routeRevision: 'number',
      routeState: 'string',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      switches: { 'type': 'array', 'itemType': GetWorkspaceResponseBodyDataTestNetworkSwitches },
      verifiedRouteRevision: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.affectedTasks)) {
      $dara.Model.validateArray(this.affectedTasks);
    }
    if(Array.isArray(this.probeTargets)) {
      $dara.Model.validateArray(this.probeTargets);
    }
    if(Array.isArray(this.readySwitchIds)) {
      $dara.Model.validateArray(this.readySwitchIds);
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    if(Array.isArray(this.switches)) {
      $dara.Model.validateArray(this.switches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 当前对象或工作空间支持的操作能力。
   * 
   * This parameter is required.
   */
  capabilities?: GetWorkspaceResponseBodyDataCapabilities;
  /**
   * @remarks
   * 客户VPC ID。
   * 
   * @example
   * vpc-bp1example00000000001
   */
  customerVpcId?: string;
  /**
   * @remarks
   * 客户VPC地域。
   * 
   * @example
   * cn-hangzhou
   */
  customerVpcRegion?: string;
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
   * 限制。
   * 
   * This parameter is required.
   */
  limits?: GetWorkspaceResponseBodyDataLimits;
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
   * 工作空间私网接入准备状态。
   */
  privateNetworkSetup?: GetWorkspaceResponseBodyDataPrivateNetworkSetup;
  /**
   * @remarks
   * 当前运行环境的准备进度和云端状态。
   */
  provisioning?: GetWorkspaceResponseBodyDataProvisioning;
  /**
   * @remarks
   * 地域 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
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
   * 工作空间运行环境的汇总状态。
   * 
   * @example
   * READY
   */
  runtimeStatus?: string;
  /**
   * @remarks
   * 测试网络。
   */
  testNetwork?: GetWorkspaceResponseBodyDataTestNetwork;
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
      capabilities: 'Capabilities',
      customerVpcId: 'CustomerVpcId',
      customerVpcRegion: 'CustomerVpcRegion',
      description: 'Description',
      limits: 'Limits',
      name: 'Name',
      privateNetworkSetup: 'PrivateNetworkSetup',
      provisioning: 'Provisioning',
      regionId: 'RegionId',
      revision: 'Revision',
      runtimeStatus: 'RuntimeStatus',
      testNetwork: 'TestNetwork',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capabilities: GetWorkspaceResponseBodyDataCapabilities,
      customerVpcId: 'string',
      customerVpcRegion: 'string',
      description: 'string',
      limits: GetWorkspaceResponseBodyDataLimits,
      name: 'string',
      privateNetworkSetup: GetWorkspaceResponseBodyDataPrivateNetworkSetup,
      provisioning: GetWorkspaceResponseBodyDataProvisioning,
      regionId: 'string',
      revision: 'string',
      runtimeStatus: 'string',
      testNetwork: GetWorkspaceResponseBodyDataTestNetwork,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.capabilities && typeof (this.capabilities as any).validate === 'function') {
      (this.capabilities as any).validate();
    }
    if(this.limits && typeof (this.limits as any).validate === 'function') {
      (this.limits as any).validate();
    }
    if(this.privateNetworkSetup && typeof (this.privateNetworkSetup as any).validate === 'function') {
      (this.privateNetworkSetup as any).validate();
    }
    if(this.provisioning && typeof (this.provisioning as any).validate === 'function') {
      (this.provisioning as any).validate();
    }
    if(this.testNetwork && typeof (this.testNetwork as any).validate === 'function') {
      (this.testNetwork as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: GetWorkspaceResponseBodyData;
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
      data: GetWorkspaceResponseBodyData,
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

