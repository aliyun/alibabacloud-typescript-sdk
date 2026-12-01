// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The client agent port.
   * 
   * @example
   * 9080
   */
  agentPort?: number;
  /**
   * @remarks
   * The client version.
   * 
   * @example
   * 3.7.3
   */
  agentVersion?: string;
  /**
   * @remarks
   * The alias.
   * 
   * @example
   * bsdewmpci_rz
   */
  alias?: string;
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
   * The connection status.
   * 
   * @example
   * connected
   */
  connectionStatus?: string;
  /**
   * @remarks
   * Indicates whether the instance is in a consistent state.
   * 
   * @example
   * false
   */
  consistent?: boolean;
  /**
   * @remarks
   * The number of CPU cores.
   * 
   * @example
   * 4
   */
  cpu?: number;
  /**
   * @remarks
   * The recovery point policy.
   */
  crashConsistentPointPolicy?: string;
  /**
   * @remarks
   * The disk list.
   * 
   * @example
   * [{\"id\":\"0\",\"boot\":true,\"size\":500363689984}]
   */
  disks?: string;
  /**
   * @remarks
   * The error cause.
   * 
   * @example
   * cdr.console.plugin.failed_to_connect
   */
  errno?: string;
  /**
   * @remarks
   * The completed size of full replication, in bytes.
   * 
   * @example
   * 3285276688384
   */
  fullSyncCurrentSize?: number;
  /**
   * @remarks
   * The progress percentage of full replication.
   * 
   * @example
   * 17
   */
  fullSyncProgress?: number;
  /**
   * @remarks
   * The start time of full replication.
   * 
   * @example
   * 0
   */
  fullSyncStartTime?: number;
  /**
   * @remarks
   * The total size of full replication, in bytes.
   * 
   * @example
   * 365072220160
   */
  fullSyncTotalSize?: number;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * iZ2ze0jazgwtuxettbk1ywZ
   */
  hostname?: string;
  /**
   * @remarks
   * The start time of incremental replication.
   * 
   * @example
   * 0
   */
  incrementalSyncStartTime?: number;
  /**
   * @remarks
   * The IP address of the protected server.
   * 
   * @example
   * 30.42.105.6
   */
  ipAddress?: string;
  /**
   * @remarks
   * The time when the latest recovery point was created.
   * 
   * @example
   * 1661419052
   */
  latestRecoveryPointTime?: string;
  /**
   * @remarks
   * The memory size.
   * 
   * @example
   * 8589934591
   */
  memory?: number;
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
   * The supported operations.
   * 
   * @example
   * "{\"Resynchronize\":true,\"TestFailover\":true,\"TestCleanup\":true,\"ChangeRecoveryPoint\":true,\"UnregisterServer\":true,\"ReversedEnableReplication\":true,\"ReversedDisableReplication\":true,\"DisableReplication\":true,\"CommitFailover\":true,\"RestartServer\":true,\"UpgradeServer\":true,\"ForcedFailover\":true,\"RepairReplication\":true,\"EnableReplication\":true,\"TriggerReversedRegister\":true,\"SetupAgent\":true,\"TriggerRegister\":true,\"CollectSupportBundle\":true,\"Failback\":true}"
   */
  operations?: string;
  /**
   * @remarks
   * The source instance ID.
   * 
   * @example
   * i-bp19axn91irnsi9204xg
   */
  originalInstanceId?: string;
  /**
   * @remarks
   * The operating system details.
   * 
   * @example
   * CentOS;7.9.2009
   */
  osDetail?: string;
  /**
   * @remarks
   * The operating system type.
   * 
   * @example
   * linux
   */
  osType?: string;
  /**
   * @remarks
   * The ID of the primary site.
   * 
   * @example
   * si-0001jntih0phb0i2w1ya
   */
  primarySiteId?: string;
  /**
   * @remarks
   * The ID of the failover instance.
   * 
   * @example
   * i-bp19axn91irnsi9204xg
   */
  recoveredInstanceId?: string;
  /**
   * @remarks
   * The IP address of the failover instance.
   * 
   * @example
   * 192.168.2.2
   */
  recoveredIpAddress?: string;
  /**
   * @remarks
   * The number of CPU cores of the failover instance.
   * 
   * @example
   * 4
   */
  recoveryCpu?: number;
  /**
   * @remarks
   * The performance level of the ESSD used by the drill or failover instance.
   * 
   * @example
   * PL1
   */
  recoveryEssdPerformanceLevel?: string;
  /**
   * @remarks
   * The name of the instance used for failover.
   * 
   * @example
   * HDR_Recovery-sr-000bzkmmlwghq3soqry2
   */
  recoveryInstanceName?: string;
  /**
   * @remarks
   * The instance type used for failover.
   * 
   * @example
   * ecs.c5.2xlarge
   */
  recoveryInstanceType?: string;
  /**
   * @remarks
   * The manually configured IP address of the failover instance.
   * 
   * @example
   * 192.168.2.2
   */
  recoveryIpAddress?: string;
  /**
   * @remarks
   * The memory size of the instance used for failover.
   * 
   * @example
   * 4294967296
   */
  recoveryMemory?: number;
  /**
   * @remarks
   * The vSwitch ID of the failover instance.
   * 
   * @example
   * vsw-uf61v3bg6r790ir22jqv4
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * The content of the script executed after the failover instance is started.
   * 
   * @example
   * echo \"127.0.0.1 kubernetes.docker.internal\" >> /etc/hosts
   */
  recoveryPostScriptContent?: string;
  /**
   * @remarks
   * The type of the script executed after the drill instance is started. Valid value: SHELL.
   * 
   * @example
   * SHELL
   */
  recoveryPostScriptType?: string;
  /**
   * @remarks
   * Specifies whether the drill instance retains the IP address of the source server. The vSwitch where the drill is performed must contain the corresponding CIDR block.
   * 
   * @example
   * false
   */
  recoveryReserveIp?: boolean;
  /**
   * @remarks
   * Specifies whether DHCP is used to automatically assign an IP address during recovery.
   * 
   * @example
   * false
   */
  recoveryUseDhcp?: boolean;
  /**
   * @remarks
   * Specifies whether ESSDs are used as the cloud disk type for the failover instance.
   * 
   * @example
   * false
   */
  recoveryUseEssd?: boolean;
  /**
   * @remarks
   * Specifies whether standard SSDs are used as the cloud disk type for the failover instance.
   * 
   * @example
   * false
   */
  recoveryUseSsd?: boolean;
  /**
   * @remarks
   * The infrastructure ID of the destination site.
   * 
   * @example
   * is-000bzkmmlwgibbduuoff
   */
  replicationInfrastructureId?: string;
  /**
   * @remarks
   * The infrastructure type used for replication.
   * 
   * @example
   * aliyun
   */
  replicationInfrastructureType?: string;
  /**
   * @remarks
   * The vSwitch ID of the replication network.
   * 
   * @example
   * vsw-bp1g0s2u3b2kbn46kiy53
   */
  replicationNetwork?: string;
  /**
   * @remarks
   * Specifies whether DHCP is used for replication.
   * 
   * @example
   * false
   */
  replicationUseDhcp?: boolean;
  /**
   * @remarks
   * Specifies whether ESSDs are used for the shadow instance.
   * 
   * @example
   * false
   */
  replicationUseEssd?: boolean;
  /**
   * @remarks
   * Specifies whether the source server is used for reverse replication.
   * 
   * @example
   * false
   */
  replicationUseOriginalInstance?: boolean;
  /**
   * @remarks
   * Specifies whether standard SSDs are used for the shadow instance.
   * 
   * @example
   * false
   */
  replicationUseSsd?: boolean;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * BBCC4082-98DF-5804-96C6-0E74C37C5867
   */
  requestId?: string;
  /**
   * @remarks
   * The recovery point objective, in seconds.
   * 
   * @example
   * 45
   */
  rpo?: number;
  /**
   * @remarks
   * The ID of the secondary site.
   * 
   * @example
   * si-000imvpcegvbh6i5kd2u
   */
  secondarySiteId?: string;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * @example
   * sr-0005qxusucbiip0g6t93
   */
  serverId?: string;
  /**
   * @remarks
   * The gateway version of the primary site.
   * 
   * @example
   * 3.7.3
   */
  sourceGatewayVersion?: string;
  /**
   * @remarks
   * The instance status.
   * 
   * @example
   * replicating
   */
  status?: string;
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
   * The gateway version of the destination.
   * 
   * @example
   * i-bp13zgzv13am2n2z92lb
   */
  targetGatewayVersion?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * t-0004ka624vrza82g46ne
   */
  taskId?: string;
  /**
   * @remarks
   * The status of disaster recovery drills.
   * 
   * @example
   * testFailovered
   */
  testFailoverStatus?: string;
  /**
   * @remarks
   * The ID of the instance used for disaster recovery drills.
   * 
   * @example
   * i-bp13zgzv13am2n2z92lb
   */
  testRecoveredInstanceId?: string;
  /**
   * @remarks
   * The name of the instance used for disaster recovery drills.
   * 
   * @example
   * HDR_Recovery-sr-000c2rz7q8tak59pt6sw
   */
  testRecoveredInstanceName?: string;
  /**
   * @remarks
   * The IP address of the instance used for disaster recovery drills.
   * 
   * @example
   * 192.168.2.2
   */
  testRecoveredIpAddress?: string;
  static names(): { [key: string]: string } {
    return {
      agentPort: 'AgentPort',
      agentVersion: 'AgentVersion',
      alias: 'Alias',
      code: 'Code',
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
      ipAddress: 'IpAddress',
      latestRecoveryPointTime: 'LatestRecoveryPointTime',
      memory: 'Memory',
      message: 'Message',
      operations: 'Operations',
      originalInstanceId: 'OriginalInstanceId',
      osDetail: 'OsDetail',
      osType: 'OsType',
      primarySiteId: 'PrimarySiteId',
      recoveredInstanceId: 'RecoveredInstanceId',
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
      requestId: 'RequestId',
      rpo: 'Rpo',
      secondarySiteId: 'SecondarySiteId',
      serverId: 'ServerId',
      sourceGatewayVersion: 'SourceGatewayVersion',
      status: 'Status',
      success: 'Success',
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
      code: 'string',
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
      ipAddress: 'string',
      latestRecoveryPointTime: 'string',
      memory: 'number',
      message: 'string',
      operations: 'string',
      originalInstanceId: 'string',
      osDetail: 'string',
      osType: 'string',
      primarySiteId: 'string',
      recoveredInstanceId: 'string',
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
      requestId: 'string',
      rpo: 'number',
      secondarySiteId: 'string',
      serverId: 'string',
      sourceGatewayVersion: 'string',
      status: 'string',
      success: 'boolean',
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

