// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityCdrExtendDTO extends $dara.Model {
  /**
   * @remarks
   * The protection instance ID used to filter the results. If this parameter is specified and no results are found, the ProtectionInstanceNotExist error code is returned.
   * 
   * @example
   * pi-0007l1j3pd3vpljjlpv3
   */
  protectionInstanceId?: string;
  /**
   * @remarks
   * The number of vCPUs of the ECS instance at the disaster recovery site.
   * 
   * @example
   * 2
   */
  recoveryCpu?: number;
  /**
   * @remarks
   * The cloud disk category of the ECS instance at the disaster recovery site. Valid values: cloud, cloud_efficiency, cloud_ssd, cloud_pperf, cloud_sperf, cloud_essd, local_ssd_pro, local_hdd_pro, ephemeral, and ephemeral_ssd.
   * 
   * @example
   * cloud_essd
   */
  recoveryDiskCategory?: string;
  /**
   * @remarks
   * The elastic IP address (EIP) instance ID attached to the ECS instance at the disaster recovery site. This field is empty if no EIP is specified.
   * 
   * @example
   * eip-0007l1j3pd3vpljjlpv3
   */
  recoveryEipAddressId?: string;
  /**
   * @remarks
   * The name of the ECS instance at the disaster recovery site.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  recoveryInstanceName?: string;
  /**
   * @remarks
   * The instance type of the ECS instance at the disaster recovery site.
   * 
   * @example
   * ecs.c6.large
   */
  recoveryInstanceType?: string;
  /**
   * @remarks
   * The memory size of the ECS instance at the disaster recovery site, in MB.
   * 
   * @example
   * 2048
   */
  recoveryMemory?: number;
  /**
   * @remarks
   * The ID of the recovery point.
   * 
   * @example
   * rp-0007l1j3pd3vpljjlpv3
   */
  recoveryPointId?: string;
  /**
   * @remarks
   * The time of the recovery point. The value is a UNIX timestamp in seconds (UTC).
   * 
   * @example
   * 1680016800
   */
  recoveryPointTime?: number;
  /**
   * @remarks
   * The content of the script to execute after recovery. This field is empty if the script type is NONE.
   * 
   * @example
   * #!/bin/sh
   * echo hello
   */
  recoveryPostScriptContent?: string;
  /**
   * @remarks
   * The type of script to execute after the ECS instance at the disaster recovery site is recovered. Valid values:
   * - NONE: No script is executed.
   * - BAT: Windows batch script.
   * - POWERSHELL: PowerShell script.
   * - SHELL: Shell script.
   * 
   * @example
   * SHELL
   */
  recoveryPostScriptType?: string;
  /**
   * @remarks
   * The ID of the storage set at the disaster recovery site.
   * 
   * @example
   * ss-0007l1j3pd3vpljjlpv3
   */
  recoveryStorageSetId?: string;
  /**
   * @remarks
   * The number of partitions in the storage set at the disaster recovery site.
   * 
   * @example
   * 2
   */
  recoveryStorageSetPartitionNumber?: number;
  /**
   * @remarks
   * Specifies whether to reuse the original ECS instance at the production site for replication. Valid values:
   * - true: Reuses the original instance.
   * - false: Creates a new disaster recovery instance.
   */
  replicationUseOriginalInstance?: boolean;
  static names(): { [key: string]: string } {
    return {
      protectionInstanceId: 'ProtectionInstanceId',
      recoveryCpu: 'RecoveryCpu',
      recoveryDiskCategory: 'RecoveryDiskCategory',
      recoveryEipAddressId: 'RecoveryEipAddressId',
      recoveryInstanceName: 'RecoveryInstanceName',
      recoveryInstanceType: 'RecoveryInstanceType',
      recoveryMemory: 'RecoveryMemory',
      recoveryPointId: 'RecoveryPointId',
      recoveryPointTime: 'RecoveryPointTime',
      recoveryPostScriptContent: 'RecoveryPostScriptContent',
      recoveryPostScriptType: 'RecoveryPostScriptType',
      recoveryStorageSetId: 'RecoveryStorageSetId',
      recoveryStorageSetPartitionNumber: 'RecoveryStorageSetPartitionNumber',
      replicationUseOriginalInstance: 'ReplicationUseOriginalInstance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protectionInstanceId: 'string',
      recoveryCpu: 'number',
      recoveryDiskCategory: 'string',
      recoveryEipAddressId: 'string',
      recoveryInstanceName: 'string',
      recoveryInstanceType: 'string',
      recoveryMemory: 'number',
      recoveryPointId: 'string',
      recoveryPointTime: 'number',
      recoveryPostScriptContent: 'string',
      recoveryPostScriptType: 'string',
      recoveryStorageSetId: 'string',
      recoveryStorageSetPartitionNumber: 'number',
      replicationUseOriginalInstance: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityEvents extends $dara.Model {
  /**
   * @remarks
   * The error code or status code corresponding to the event. For ALARM events, this is the HDR business error code. For other event types, this field may be empty.
   * 
   * @example
   * hdr.replicaGroup.ReplicaGroupInInvalidStatus
   */
  code?: string;
  /**
   * @remarks
   * The event type. Valid values:
   * - ALARM: Alert event.
   * - SET_IMAGE_ID: Set recovery image.
   * - SET_INSTANCE_TYPE: Set recovery instance type.
   * - RECEIVE_META_DATA: Receive instance metadata.
   * - SET_USER_AKSK: Set access credentials.
   * 
   * @example
   * ALARM
   */
  eventType?: string;
  /**
   * @remarks
   * The event level. Valid values:
   * - CRITICAL: Critical.
   * - WARNING: Warning.
   * - INFO: Information.
   * 
   * @example
   * CRITICAL
   */
  level?: string;
  /**
   * @remarks
   * The event detail parameters in JSON string format. The content varies depending on the event type.
   * 
   * @example
   * {}
   */
  param?: string;
  /**
   * @remarks
   * The ID of the resource associated with the event. The target resource varies depending on the event type.
   * 
   * @example
   * pi-0007l1j3pd3vpljjlpv3
   */
  relationId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      eventType: 'EventType',
      level: 'Level',
      param: 'Param',
      relationId: 'RelationId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      eventType: 'string',
      level: 'string',
      param: 'string',
      relationId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityFailoverStrategy extends $dara.Model {
  /**
   * @remarks
   * The custom user data of the ECS instance at the disaster recovery site, which must be Base64-encoded. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * ZWNobyBoZWxsbyBlY3Mh
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityReplicationStrategy extends $dara.Model {
  /**
   * @remarks
   * The application consistency policy. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * app
   */
  appConsistencyPolicy?: string;
  /**
   * @remarks
   * The consistency type. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * crash
   */
  consistentType?: string;
  /**
   * @remarks
   * The crash consistency policy. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * crash
   */
  crashConsistencyPolicy?: string;
  static names(): { [key: string]: string } {
    return {
      appConsistencyPolicy: 'AppConsistencyPolicy',
      consistentType: 'ConsistentType',
      crashConsistencyPolicy: 'CrashConsistencyPolicy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appConsistencyPolicy: 'string',
      consistentType: 'string',
      crashConsistencyPolicy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntity extends $dara.Model {
  /**
   * @remarks
   * The actual RPO, in seconds.
   * 
   * @example
   * 900
   */
  actualRpo?: number;
  /**
   * @remarks
   * The list of operations that can be executed on the protection instance. This list is determined by the protection instance status and the drill status. The values are the enumeration names of ProtectionInstanceAction. Common values include enableReplication (start replication), disableReplication (stop replication), testFailover (drill switch), testCleanup (drill cleanup), forcedFailover (forced fault switch), commitFailover (commit fault switch), failback (fault switchback), commitFailback (commit fault switchback), changeRecoveryPoint (change recovery point), reversedEnableReplication (start reverse replication), restart (restart), and unregister (unregister). An empty array is returned if no operations can be executed.
   */
  allowActions?: string[];
  /**
   * @remarks
   * The extended information for continuous replication disaster recovery (hdr_cdp). This field is empty for cloud disk asynchronous replication (hdr_ebs).
   */
  cdrExtendDTO?: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityCdrExtendDTO;
  /**
   * @remarks
   * Indicates whether release protection is enabled for the production instance. Valid values:
   * - true: Release protection is enabled. The protection instance cannot be removed from the protection group.
   * - false: Release protection is disabled.
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The current replication direction. Valid values:
   * - FORWARD: Forward replication from the production site to the disaster recovery site.
   * - REVERSED: Reverse replication from the disaster recovery site to the production site.
   * 
   * @example
   * FORWARD
   */
  direction?: string;
  /**
   * @remarks
   * The number of protected cloud disks.
   * 
   * @example
   * 2
   */
  diskCount?: number;
  /**
   * @remarks
   * The total capacity of the protected cloud disks, in GB.
   * 
   * @example
   * 100
   */
  diskSize?: number;
  /**
   * @remarks
   * The billing type of the disaster recovery site.
   * 
   * @example
   * PostPaid
   */
  drChargeType?: string;
  /**
   * @remarks
   * The ECS instance ID at the disaster recovery site.
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  drInstanceId?: string;
  /**
   * @remarks
   * The name of the ECS instance at the disaster recovery site.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  drInstanceName?: string;
  /**
   * @remarks
   * The drill ECS instance ID at the disaster recovery site.
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  drillInstanceId?: string;
  /**
   * @remarks
   * The name of the drill ECS instance at the disaster recovery site.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  drillInstanceName?: string;
  /**
   * @remarks
   * The drill ECS instance status. Valid values:
   * - testFailovering: Drill switch in progress.
   * - testFailovered: Drill switch completed.
   * - testFailoverError: Drill switch failed.
   * - testCleanuping: Drill cleanup in progress.
   * - testCleanupError: Drill cleanup failed.
   * This field is empty if no drill has been performed.
   * 
   * @example
   * testFailovered
   */
  drillStatus?: string;
  /**
   * @remarks
   * **[Deprecated]** Use ProtectionInstanceId instead.
   * 
   * @example
   * pi-0007l1j3pd3vpljjlpv3
   */
  entityId?: string;
  /**
   * @remarks
   * The error code. This field is returned when the protection instance is in an abnormal state and is used to locate faults in the replication task.
   * 
   * @example
   * hdr.replicaGroup.ReplicaGroupInInvalidStatus
   */
  errno?: string;
  /**
   * @remarks
   * The list of events for the protection instance, which records recent alerts and configuration change events for the instance. An empty array is returned if no events exist.
   */
  events?: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityEvents[];
  /**
   * @remarks
   * The expected recovery point objective (RPO), in seconds.
   * 
   * @example
   * 900
   */
  expectRpo?: number;
  /**
   * @remarks
   * The recovery policy. This field is returned only for continuous replication disaster recovery (hdr_cdp) and is empty for cloud disk asynchronous replication (hdr_ebs).
   */
  failoverStrategy?: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityFailoverStrategy;
  /**
   * @remarks
   * The size of replicated data, in bytes.
   * 
   * @example
   * 900000
   */
  fullSyncCurrentSize?: number;
  /**
   * @remarks
   * The progress of full replication, as an integer percentage ranging from 0 to 100. This field is returned only when the instance is in the full replication state.
   * 
   * @example
   * 90
   */
  fullSyncProgress?: number;
  /**
   * @remarks
   * The start time of full replication. The value is a UNIX timestamp in seconds (UTC). This field is returned only when the instance is in the full replication state.
   * 
   * @example
   * 1680016800
   */
  fullSyncStartTime?: number;
  /**
   * @remarks
   * The total size of full replication, in bytes.
   * 
   * @example
   * 10244444
   */
  fullSyncTotalSize?: number;
  /**
   * @remarks
   * The protection group ID used to filter the results.
   * 
   * @example
   * pg-0006k0i2oc2uokiikou2
   */
  groupId?: string;
  /**
   * @remarks
   * The billing type of the production site.
   * 
   * @example
   * PostPaid
   */
  productChargeType?: string;
  /**
   * @remarks
   * The ECS instance ID at the production site, which is the protected instance.
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  productInstanceId?: string;
  /**
   * @remarks
   * The name of the ECS instance at the production site.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  productInstanceName?: string;
  /**
   * @remarks
   * The protection instance ID used to filter the results. If this parameter is specified and no results are found, the ProtectionInstanceNotExist error code is returned.
   * 
   * @example
   * pi-0007l1j3pd3vpljjlpv3
   */
  protectionInstanceId?: string;
  /**
   * @remarks
   * **[Deprecated]** Use DrInstanceId instead.
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  recoveredInstanceId?: string;
  /**
   * @remarks
   * **[Deprecated]** Use DrInstanceName instead.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  recoveredInstanceName?: string;
  /**
   * @remarks
   * The replication health status. Valid values:
   * - healthy: Normal.
   * 
   * @example
   * healthy
   */
  replicationHealth?: string;
  /**
   * @remarks
   * The replication instance ID at the disaster recovery site. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  replicationInstanceId?: string;
  /**
   * @remarks
   * The name of the replication instance at the disaster recovery site. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  replicationInstanceName?: string;
  /**
   * @remarks
   * The replication policy. This field is returned only for continuous replication disaster recovery (hdr_cdp) and is empty for cloud disk asynchronous replication (hdr_ebs).
   */
  replicationStrategy?: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityReplicationStrategy;
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  /**
   * @remarks
   * **[Deprecated]** Use ProductInstanceId instead.
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  sourceInstanceId?: string;
  /**
   * @remarks
   * **[Deprecated]** Use ProductInstanceName instead.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  sourceInstanceName?: string;
  /**
   * @remarks
   * The time when protection was enabled. The value is a UNIX timestamp in seconds (UTC).
   * 
   * @example
   * 1680016800
   */
  startProtectTimestamp?: string;
  /**
   * @remarks
   * The protection instance status. Valid values:
   * - preparing: Preparing.
   * - agentInstalling: Installing the agent.
   * - agentInstalled: Agent installed.
   * - agentInstallError: Agent installation failed.
   * - registering: Registering.
   * - registered: Registered.
   * - registerError: Registration failed.
   * - initialized: Initialized.
   * - enableReplicating: Starting replication.
   * - enableReplicatingError: Failed to start replication.
   * - initialFullSync: Performing full replication.
   * - replicating: Performing incremental replication.
   * - replicatingError: Replication fault.
   * - disableReplicating: Stopping replication.
   * - disableReplicatingError: Failed to stop replication.
   * - failovering: Fault switch in progress.
   * - failovered: Fault switch completed.
   * - failoverError: Fault switch failed.
   * - committing: Committing.
   * - committed: Committed.
   * - commitError: Commit failed.
   * - failbackCommitting: Committing fault switchback.
   * - failbackCommitError: Fault switchback commit failed.
   * - reversedRegistering: Performing reverse registration.
   * - reversedRegistered: Reverse registration completed.
   * - reversedRegisterError: Reverse registration failed.
   * - reversedInitialized: Reverse initialization completed.
   * - reversedEnableReplicating: Starting reverse replication.
   * - reversedEnableReplicatingError: Failed to start reverse replication.
   * - reversedInitialFullSync: Performing reverse full replication.
   * - reversedReplicating: Performing reverse incremental replication.
   * - reversedReplicatingError: Reverse replication fault.
   * - reversedDisableReplicating: Stopping reverse replication.
   * - reversedDisableReplicatingError: Failed to stop reverse replication.
   * - failbacking: Performing fault switchback.
   * - failbacked: Fault switchback completed.
   * - failbackError: Fault switchback failed.
   * - unregistering: Unregistering.
   * - unregisterError: Unregistration failed.
   * - repairReplicating: Repairing replication.
   * - repairReplicatingError: Replication repair failed.
   * 
   * @example
   * replicating
   */
  status?: string;
  /**
   * @remarks
   * The recovery instance ID at the disaster recovery site. This field is returned only for continuous replication disaster recovery (hdr_cdp) and is empty for cloud disk asynchronous replication (hdr_ebs).
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  targetInstanceId?: string;
  /**
   * @remarks
   * The name of the recovery instance at the disaster recovery site. This field is returned only for continuous replication disaster recovery (hdr_cdp).
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  targetInstanceName?: string;
  /**
   * @remarks
   * The ID of the task that is currently being executed on the protection instance. This field is empty if no task is being executed.
   * 
   * @example
   * t-000kyewg2qg82ywwy28g
   */
  taskId?: string;
  /**
   * @remarks
   * **[Deprecated]** Use DrillInstanceId instead.
   * 
   * @example
   * i-0007l1j3pd3vpljjlpv3
   */
  testRecoveredInstanceId?: string;
  /**
   * @remarks
   * **[Deprecated]** Use DrillInstanceName instead.
   * 
   * @example
   * iZ0007l1j3pd3vpljjZ
   */
  testRecoveredInstanceName?: string;
  /**
   * @remarks
   * The instance protection type. This field is not used in the current version and the returned value has no business meaning.
   * 
   * @example
   * type
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      actualRpo: 'ActualRpo',
      allowActions: 'AllowActions',
      cdrExtendDTO: 'CdrExtendDTO',
      deletionProtection: 'DeletionProtection',
      direction: 'Direction',
      diskCount: 'DiskCount',
      diskSize: 'DiskSize',
      drChargeType: 'DrChargeType',
      drInstanceId: 'DrInstanceId',
      drInstanceName: 'DrInstanceName',
      drillInstanceId: 'DrillInstanceId',
      drillInstanceName: 'DrillInstanceName',
      drillStatus: 'DrillStatus',
      entityId: 'EntityId',
      errno: 'Errno',
      events: 'Events',
      expectRpo: 'ExpectRpo',
      failoverStrategy: 'FailoverStrategy',
      fullSyncCurrentSize: 'FullSyncCurrentSize',
      fullSyncProgress: 'FullSyncProgress',
      fullSyncStartTime: 'FullSyncStartTime',
      fullSyncTotalSize: 'FullSyncTotalSize',
      groupId: 'GroupId',
      productChargeType: 'ProductChargeType',
      productInstanceId: 'ProductInstanceId',
      productInstanceName: 'ProductInstanceName',
      protectionInstanceId: 'ProtectionInstanceId',
      recoveredInstanceId: 'RecoveredInstanceId',
      recoveredInstanceName: 'RecoveredInstanceName',
      replicationHealth: 'ReplicationHealth',
      replicationInstanceId: 'ReplicationInstanceId',
      replicationInstanceName: 'ReplicationInstanceName',
      replicationStrategy: 'ReplicationStrategy',
      sitePairId: 'SitePairId',
      sourceInstanceId: 'SourceInstanceId',
      sourceInstanceName: 'SourceInstanceName',
      startProtectTimestamp: 'StartProtectTimestamp',
      status: 'Status',
      targetInstanceId: 'TargetInstanceId',
      targetInstanceName: 'TargetInstanceName',
      taskId: 'TaskId',
      testRecoveredInstanceId: 'TestRecoveredInstanceId',
      testRecoveredInstanceName: 'TestRecoveredInstanceName',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualRpo: 'number',
      allowActions: { 'type': 'array', 'itemType': 'string' },
      cdrExtendDTO: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityCdrExtendDTO,
      deletionProtection: 'boolean',
      direction: 'string',
      diskCount: 'number',
      diskSize: 'number',
      drChargeType: 'string',
      drInstanceId: 'string',
      drInstanceName: 'string',
      drillInstanceId: 'string',
      drillInstanceName: 'string',
      drillStatus: 'string',
      entityId: 'string',
      errno: 'string',
      events: { 'type': 'array', 'itemType': DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityEvents },
      expectRpo: 'number',
      failoverStrategy: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityFailoverStrategy,
      fullSyncCurrentSize: 'number',
      fullSyncProgress: 'number',
      fullSyncStartTime: 'number',
      fullSyncTotalSize: 'number',
      groupId: 'string',
      productChargeType: 'string',
      productInstanceId: 'string',
      productInstanceName: 'string',
      protectionInstanceId: 'string',
      recoveredInstanceId: 'string',
      recoveredInstanceName: 'string',
      replicationHealth: 'string',
      replicationInstanceId: 'string',
      replicationInstanceName: 'string',
      replicationStrategy: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntityReplicationStrategy,
      sitePairId: 'string',
      sourceInstanceId: 'string',
      sourceInstanceName: 'string',
      startProtectTimestamp: 'string',
      status: 'string',
      targetInstanceId: 'string',
      targetInstanceName: 'string',
      taskId: 'string',
      testRecoveredInstanceId: 'string',
      testRecoveredInstanceName: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.allowActions)) {
      $dara.Model.validateArray(this.allowActions);
    }
    if(this.cdrExtendDTO && typeof (this.cdrExtendDTO as any).validate === 'function') {
      (this.cdrExtendDTO as any).validate();
    }
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    if(this.failoverStrategy && typeof (this.failoverStrategy as any).validate === 'function') {
      (this.failoverStrategy as any).validate();
    }
    if(this.replicationStrategy && typeof (this.replicationStrategy as any).validate === 'function') {
      (this.replicationStrategy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionEntitiesResponseBodyProtectionEntities extends $dara.Model {
  /**
   * @remarks
   * The list of protection instances.
   */
  protectionEntity?: DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntity[];
  static names(): { [key: string]: string } {
    return {
      protectionEntity: 'ProtectionEntity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protectionEntity: { 'type': 'array', 'itemType': DescribeProtectionEntitiesResponseBodyProtectionEntitiesProtectionEntity },
    };
  }

  validate() {
    if(Array.isArray(this.protectionEntity)) {
      $dara.Model.validateArray(this.protectionEntity);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionEntitiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code or status code corresponding to the event. For ALARM events, this is the HDR business error code. For other event types, this field may be empty.
   * 
   * @example
   * hdr.replicaGroup.ReplicaGroupInInvalidStatus
   */
  code?: string;
  /**
   * @remarks
   * The returned message. The value is successful if the call succeeds, or an error description if the call fails.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The current page number for paging in the paged query. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging Settings for the number of entries per page in the paged query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The protection instances.
   */
  protectionEntities?: DescribeProtectionEntitiesResponseBodyProtectionEntities;
  /**
   * @remarks
   * The request ID. This ID is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the response to an API error based on the Code and Message fields.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records that meet the query conditions.
   * 
   * @example
   * 21
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      protectionEntities: 'ProtectionEntities',
      requestId: 'RequestId',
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
      protectionEntities: DescribeProtectionEntitiesResponseBodyProtectionEntities,
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.protectionEntities && typeof (this.protectionEntities as any).validate === 'function') {
      (this.protectionEntities as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

