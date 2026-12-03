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
      regionId: 'RegionId',
      revision: 'Revision',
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
      regionId: 'string',
      revision: 'string',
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

