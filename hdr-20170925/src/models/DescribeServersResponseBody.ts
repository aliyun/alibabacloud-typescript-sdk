// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServersResponseBodyServersServer extends $dara.Model {
  agentPort?: number;
  agentVersion?: string;
  alias?: string;
  connectionStatus?: string;
  consistent?: boolean;
  cpu?: number;
  crashConsistentPointPolicy?: string;
  disks?: string;
  errno?: string;
  fullSyncCurrentSize?: number;
  fullSyncProgress?: number;
  fullSyncStartTime?: number;
  fullSyncTotalSize?: number;
  hostname?: string;
  incrementalSyncStartTime?: number;
  instanceId?: string;
  ipAddress?: string;
  latestRecoveryPointTime?: number;
  memory?: number;
  operations?: string;
  originalInstanceId?: string;
  osDetail?: string;
  osType?: string;
  primarySiteId?: string;
  recoveredInstanceId?: string;
  recoveredInstanceName?: string;
  recoveredIpAddress?: string;
  recoveryCpu?: number;
  recoveryEssdPerformanceLevel?: string;
  recoveryInstanceName?: string;
  recoveryInstanceType?: string;
  recoveryIpAddress?: string;
  recoveryMemory?: number;
  recoveryNetwork?: string;
  recoveryPostScriptContent?: string;
  recoveryPostScriptType?: string;
  recoveryReserveIp?: boolean;
  recoveryUseDhcp?: boolean;
  recoveryUseEssd?: boolean;
  recoveryUseSsd?: boolean;
  replicationInfrastructureId?: string;
  replicationInfrastructureType?: string;
  replicationNetwork?: string;
  replicationUseDhcp?: boolean;
  replicationUseEssd?: boolean;
  replicationUseOriginalInstance?: boolean;
  replicationUseSsd?: boolean;
  rpo?: number;
  secondarySiteId?: string;
  serverId?: string;
  sourceGatewayVersion?: string;
  status?: string;
  targetGatewayVersion?: string;
  taskId?: string;
  testFailoverStatus?: string;
  testRecoveredInstanceId?: string;
  testRecoveredInstanceName?: string;
  testRecoveredIpAddress?: string;
  static names(): { [key: string]: string } {
    return {
      agentPort: 'AgentPort',
      agentVersion: 'AgentVersion',
      alias: 'Alias',
      connectionStatus: 'ConnectionStatus',
      consistent: 'Consistent',
      cpu: 'Cpu',
      crashConsistentPointPolicy: 'CrashConsistentPointPolicy',
      disks: 'Disks',
      errno: 'Errno',
      fullSyncCurrentSize: 'FullSyncCurrentSize',
      fullSyncProgress: 'FullSyncProgress',
      fullSyncStartTime: 'FullSyncStartTime',
      fullSyncTotalSize: 'FullSyncTotalSize',
      hostname: 'Hostname',
      incrementalSyncStartTime: 'IncrementalSyncStartTime',
      instanceId: 'InstanceId',
      ipAddress: 'IpAddress',
      latestRecoveryPointTime: 'LatestRecoveryPointTime',
      memory: 'Memory',
      operations: 'Operations',
      originalInstanceId: 'OriginalInstanceId',
      osDetail: 'OsDetail',
      osType: 'OsType',
      primarySiteId: 'PrimarySiteId',
      recoveredInstanceId: 'RecoveredInstanceId',
      recoveredInstanceName: 'RecoveredInstanceName',
      recoveredIpAddress: 'RecoveredIpAddress',
      recoveryCpu: 'RecoveryCpu',
      recoveryEssdPerformanceLevel: 'RecoveryEssdPerformanceLevel',
      recoveryInstanceName: 'RecoveryInstanceName',
      recoveryInstanceType: 'RecoveryInstanceType',
      recoveryIpAddress: 'RecoveryIpAddress',
      recoveryMemory: 'RecoveryMemory',
      recoveryNetwork: 'RecoveryNetwork',
      recoveryPostScriptContent: 'RecoveryPostScriptContent',
      recoveryPostScriptType: 'RecoveryPostScriptType',
      recoveryReserveIp: 'RecoveryReserveIp',
      recoveryUseDhcp: 'RecoveryUseDhcp',
      recoveryUseEssd: 'RecoveryUseEssd',
      recoveryUseSsd: 'RecoveryUseSsd',
      replicationInfrastructureId: 'ReplicationInfrastructureId',
      replicationInfrastructureType: 'ReplicationInfrastructureType',
      replicationNetwork: 'ReplicationNetwork',
      replicationUseDhcp: 'ReplicationUseDhcp',
      replicationUseEssd: 'ReplicationUseEssd',
      replicationUseOriginalInstance: 'ReplicationUseOriginalInstance',
      replicationUseSsd: 'ReplicationUseSsd',
      rpo: 'Rpo',
      secondarySiteId: 'SecondarySiteId',
      serverId: 'ServerId',
      sourceGatewayVersion: 'SourceGatewayVersion',
      status: 'Status',
      targetGatewayVersion: 'TargetGatewayVersion',
      taskId: 'TaskId',
      testFailoverStatus: 'TestFailoverStatus',
      testRecoveredInstanceId: 'TestRecoveredInstanceId',
      testRecoveredInstanceName: 'TestRecoveredInstanceName',
      testRecoveredIpAddress: 'TestRecoveredIpAddress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentPort: 'number',
      agentVersion: 'string',
      alias: 'string',
      connectionStatus: 'string',
      consistent: 'boolean',
      cpu: 'number',
      crashConsistentPointPolicy: 'string',
      disks: 'string',
      errno: 'string',
      fullSyncCurrentSize: 'number',
      fullSyncProgress: 'number',
      fullSyncStartTime: 'number',
      fullSyncTotalSize: 'number',
      hostname: 'string',
      incrementalSyncStartTime: 'number',
      instanceId: 'string',
      ipAddress: 'string',
      latestRecoveryPointTime: 'number',
      memory: 'number',
      operations: 'string',
      originalInstanceId: 'string',
      osDetail: 'string',
      osType: 'string',
      primarySiteId: 'string',
      recoveredInstanceId: 'string',
      recoveredInstanceName: 'string',
      recoveredIpAddress: 'string',
      recoveryCpu: 'number',
      recoveryEssdPerformanceLevel: 'string',
      recoveryInstanceName: 'string',
      recoveryInstanceType: 'string',
      recoveryIpAddress: 'string',
      recoveryMemory: 'number',
      recoveryNetwork: 'string',
      recoveryPostScriptContent: 'string',
      recoveryPostScriptType: 'string',
      recoveryReserveIp: 'boolean',
      recoveryUseDhcp: 'boolean',
      recoveryUseEssd: 'boolean',
      recoveryUseSsd: 'boolean',
      replicationInfrastructureId: 'string',
      replicationInfrastructureType: 'string',
      replicationNetwork: 'string',
      replicationUseDhcp: 'boolean',
      replicationUseEssd: 'boolean',
      replicationUseOriginalInstance: 'boolean',
      replicationUseSsd: 'boolean',
      rpo: 'number',
      secondarySiteId: 'string',
      serverId: 'string',
      sourceGatewayVersion: 'string',
      status: 'string',
      targetGatewayVersion: 'string',
      taskId: 'string',
      testFailoverStatus: 'string',
      testRecoveredInstanceId: 'string',
      testRecoveredInstanceName: 'string',
      testRecoveredIpAddress: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServersResponseBodyServers extends $dara.Model {
  server?: DescribeServersResponseBodyServersServer[];
  static names(): { [key: string]: string } {
    return {
      server: 'server',
    };
  }

  static types(): { [key: string]: any } {
    return {
      server: { 'type': 'array', 'itemType': DescribeServersResponseBodyServersServer },
    };
  }

  validate() {
    if(Array.isArray(this.server)) {
      $dara.Model.validateArray(this.server);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeServersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D2B255D3-9736-5169-B488-C735A8BBCD79
   */
  requestId?: string;
  servers?: DescribeServersResponseBodyServers;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      servers: 'Servers',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      servers: DescribeServersResponseBodyServers,
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.servers && typeof (this.servers as any).validate === 'function') {
      (this.servers as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

