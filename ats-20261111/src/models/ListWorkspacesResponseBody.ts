// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspacesResponseBodyDataItemsTestNetworkAffectedTasks extends $dara.Model {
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

export class ListWorkspacesResponseBodyDataItemsTestNetworkProbeTargetsLatestAttempt extends $dara.Model {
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

export class ListWorkspacesResponseBodyDataItemsTestNetworkProbeTargets extends $dara.Model {
  /**
   * @remarks
   * 探测目标的地址。
   * 
   * This parameter is required.
   * 
   * @example
   * 10.0.1.23
   */
  address?: string;
  /**
   * @remarks
   * 最新尝试。
   */
  latestAttempt?: ListWorkspacesResponseBodyDataItemsTestNetworkProbeTargetsLatestAttempt;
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
      latestAttempt: ListWorkspacesResponseBodyDataItemsTestNetworkProbeTargetsLatestAttempt,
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

export class ListWorkspacesResponseBodyDataItemsTestNetworkSwitches extends $dara.Model {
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
   * 交换机 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-bp1example00000000001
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

export class ListWorkspacesResponseBodyDataItemsTestNetwork extends $dara.Model {
  /**
   * @remarks
   * 受影响的任务列表。
   */
  affectedTasks?: ListWorkspacesResponseBodyDataItemsTestNetworkAffectedTasks[];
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
  probeTargets?: ListWorkspacesResponseBodyDataItemsTestNetworkProbeTargets[];
  /**
   * @remarks
   * 就绪交换机 ID 列表。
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
  switches?: ListWorkspacesResponseBodyDataItemsTestNetworkSwitches[];
  /**
   * @remarks
   * 已验证路由修订版本。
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
      affectedTasks: { 'type': 'array', 'itemType': ListWorkspacesResponseBodyDataItemsTestNetworkAffectedTasks },
      mode: 'string',
      probeTargets: { 'type': 'array', 'itemType': ListWorkspacesResponseBodyDataItemsTestNetworkProbeTargets },
      readySwitchIds: { 'type': 'array', 'itemType': 'string' },
      revision: 'number',
      routeError: 'string',
      routeRevision: 'number',
      routeState: 'string',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      switches: { 'type': 'array', 'itemType': ListWorkspacesResponseBodyDataItemsTestNetworkSwitches },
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

export class ListWorkspacesResponseBodyDataItems extends $dara.Model {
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
  testNetwork?: ListWorkspacesResponseBodyDataItemsTestNetwork;
  /**
   * @remarks
   * 工作空间的唯一标识，可用于查询该空间下的测试资源。
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      customerVpcId: 'CustomerVpcId',
      customerVpcRegion: 'CustomerVpcRegion',
      description: 'Description',
      name: 'Name',
      regionId: 'RegionId',
      runtimeStatus: 'RuntimeStatus',
      testNetwork: 'TestNetwork',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customerVpcId: 'string',
      customerVpcRegion: 'string',
      description: 'string',
      name: 'string',
      regionId: 'string',
      runtimeStatus: 'string',
      testNetwork: ListWorkspacesResponseBodyDataItemsTestNetwork,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.testNetwork && typeof (this.testNetwork as any).validate === 'function') {
      (this.testNetwork as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspacesResponseBodyData extends $dara.Model {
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
  items?: ListWorkspacesResponseBodyDataItems[];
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
      items: { 'type': 'array', 'itemType': ListWorkspacesResponseBodyDataItems },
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

export class ListWorkspacesResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: ListWorkspacesResponseBodyData;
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
      data: ListWorkspacesResponseBodyData,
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

