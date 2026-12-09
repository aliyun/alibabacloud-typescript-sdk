// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionGroupsResponseBodyProtectionGroupsProtectionGroupEvents extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success. A numeric string indicates the corresponding error code upon failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The event type. Valid values: ALARM, SET_IMAGE_ID, SET_INSTANCE_TYPE, RECEIVE_META_DATA, and SET_USER_AKSK.
   * 
   * @example
   * ALARM
   */
  eventType?: string;
  /**
   * @remarks
   * The level of the event. Valid values:
   * - CRITICAL: Critical.
   * - WARNING: Warning.
   * - INFO: Info.
   * 
   * @example
   * CRITICAL
   */
  level?: string;
  /**
   * @remarks
   * The event detail parameters in JSON string format.
   * 
   * @example
   * {}
   */
  param?: string;
  /**
   * @remarks
   * The ID of the associated resource.
   * 
   * @example
   * pg-0000000000001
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

export class DescribeProtectionGroupsResponseBodyProtectionGroupsProtectionGroup extends $dara.Model {
  /**
   * @remarks
   * The list of active operations that can be executed on the site pair. CreateProtectionGroup is returned only when the site pair has secondary zone mappings, vSwitch mappings, and security group mappings. Otherwise, an empty array is returned.
   */
  allowActions?: string[];
  /**
   * @remarks
   * The creation time in ISO 8601 format.
   * 
   * @example
   * 2026-10-15T03:37:11Z
   */
  createTime?: string;
  /**
   * @remarks
   * The current replication direction. Valid values:
   * - FORWARD: Forward replication.
   * - REVERSED: Reverse replication.
   * 
   * @example
   * FORWARD
   */
  direction?: string;
  /**
   * @remarks
   * The ID of the storage set at the production site.
   * 
   * @example
   * ss-000000000002
   */
  drStorageSetId?: string;
  /**
   * @remarks
   * The name of the storage set at the disaster recovery site.
   * 
   * @example
   * ssCluster2
   */
  drStorageSetName?: string;
  /**
   * @remarks
   * The ID of the drill group.
   * 
   * @example
   * dpg-000r5l3n9xnf953359fn
   */
  drillGroupId?: string;
  /**
   * @remarks
   * The error code returned when an exception occurs in the protection group. The error code is an i18n key. Tested values in the production environment include hdr.replicaGroup.ReplicaGroupInInvalidStatus and hdr.replicaGroup.ReplicaGroupNotExist.
   * 
   * @example
   * hdr.replicaGroup.ReplicaGroupInInvalidStatus
   */
  errorCode?: string;
  /**
   * @remarks
   * The parameters attached to the error code in JSON string format. These parameters are used to fill placeholders in the error message.
   * 
   * @example
   * {"replicaGroupId":"pg-0007l1j3pd3vpljjlpv3","status":"invalid"}
   */
  errorParams?: string;
  /**
   * @remarks
   * The list of events for the protection group. The events are stored as JSON strings in the database and deserialized upon output.
   */
  events?: DescribeProtectionGroupsResponseBodyProtectionGroupsProtectionGroupEvents[];
  /**
   * @remarks
   * The progress of full replication as an integer percentage. Valid values: 0 to 100. This parameter is returned only when the protection group is in the full replication state.
   * 
   * @example
   * 90
   */
  fullSyncProgress?: number;
  /**
   * @remarks
   * The estimated remaining time for full replication in seconds. Maximum value: 86400. This parameter is returned only when the protection group is in the full replication state.
   * 
   * @example
   * 22
   */
  fullSyncRemainingTime?: number;
  /**
   * @remarks
   * The start time of full replication. The value is a UNIX timestamp in seconds (UTC). This parameter is returned only when the protection group is in the full replication state.
   * 
   * @example
   * 1680016800
   */
  fullSyncStartTime?: number;
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * @example
   * pg-0006k0i2oc2uokiikou2
   */
  groupId?: string;
  /**
   * @remarks
   * The actual recovery time objective (RTO) of the most recent failover or failback in seconds.
   * 
   * @example
   * 180
   */
  lastRto?: number;
  /**
   * @remarks
   * The time of the latest recovery point. The value is a UNIX timestamp in seconds (UTC).
   * 
   * @example
   * 1788488333
   */
  latestRecoveryPoint?: number;
  /**
   * @remarks
   * The name of the protection group. The name must be 2 to 128 characters in length.
   * 
   * @example
   * PG-hkg-example
   */
  name?: string;
  /**
   * @remarks
   * The number of production instances added to the protection group.
   * 
   * @example
   * 1
   */
  numberOfEntities?: number;
  /**
   * @remarks
   * The zone ID of the production site.
   * 
   * @example
   * cn-hongkong-d
   */
  primaryZoneId?: string;
  /**
   * @remarks
   * The ID of the storage set at the production site.
   * 
   * @example
   * ss-000000000001
   */
  productStorageSetId?: string;
  /**
   * @remarks
   * The name of the storage set at the production site.
   * 
   * @example
   * ssCluster1
   */
  productStorageSetName?: string;
  /**
   * @remarks
   * The actual current RPO of the protection group in seconds. Minimum value: 5.
   * 
   * @example
   * 300
   */
  realRpo?: number;
  /**
   * @remarks
   * The maximum replication bandwidth in Mbit/s. Valid values: 80 to 640. The value must be a multiple of 8. Default value: 640.
   * 
   * @example
   * 640
   */
  replicaBandwidth?: number;
  /**
   * @remarks
   * Specifies whether replication is enabled. This parameter is derived from the status of the protection group. Valid values:
   * - false: Replication is not enabled. The protection group is in the initial, addingEntities, addingEntitiesError, removingEntities, or removingEntitiesError state. You can call EnableReplicationForGroup to start replication.
   * - true: Replication is enabled. The protection group is in other states, indicating that the replication relationship is established. This includes states such as starting replication, performing full replication, performing incremental replication, replication error, stopping replication, and states related to failover and reverse replication.
   * 
   * @example
   * true
   */
  replicationEnabled?: boolean;
  /**
   * @remarks
   * The expected recovery point objective (RPO) of the protection group in seconds. Valid values: 120 to 604800. Default value in the production environment: 900.
   * 
   * @example
   * 900
   */
  rpo?: number;
  /**
   * @remarks
   * The zone ID of the disaster recovery site.
   * 
   * @example
   * cn-hongkong-c
   */
  secondaryZoneId?: string;
  /**
   * @remarks
   * The site pair ID.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  /**
   * @remarks
   * The status of the protection group. Valid values:
   * - initial: Initializing.
   * - addingEntities: Adding instances.
   * - addingEntitiesError: Failed to add instances.
   * - removingEntities: Removing instances.
   * - removingEntitiesError: Failed to remove instances.
   * - enableReplicating: Starting replication.
   * - enableReplicatingError: Failed to start replication.
   * - disableReplicating: Stopping replication.
   * - disableReplicatingError: Failed to stop replication.
   * - fullReplicating: Performing full replication.
   * - replicating: Performing incremental replication.
   * - replicatingError: Replication error.
   * - failovering: Performing failover.
   * - failoverError: Failover error.
   * - failovered: Failover completed.
   * - committing: Confirming failover.
   * - commitError: Failover confirmation error.
   * - committed: Failover confirmation completed.
   * - reversedRegistering: Performing reverse registration (continuous replication only).
   * - reversedRegistered: Reverse registration completed (continuous replication only).
   * - reversedRegisterError: Reverse registration error (continuous replication only).
   * - reversedFullReplicating: Performing reverse full replication.
   * - reversedReplicatingError: Reverse replication error.
   * - reversedReplicating: Performing reverse incremental replication.
   * - reversedEnableReplicating: Starting reverse replication.
   * - reversedEnableReplicatingError: Failed to start reverse replication.
   * - reversedDisableReplicating: Stopping reverse replication.
   * - reversedDisableReplicatingError: Failed to stop reverse replication.
   * - failbacking: Performing failback.
   * - failbacked: Failback completed.
   * - failbackError: Failback failed.
   * 
   * @example
   * initial
   */
  status?: string;
  /**
   * @remarks
   * The ID of the task. This parameter is returned when a task is being executed for the protection group. If no task is being executed, this parameter is empty.
   * 
   * @example
   * t-000kyewg2qg82ywwy28g
   */
  taskId?: string;
  /**
   * @remarks
   * The total number of target instances created on the disaster recovery side for the protection group.
   * 
   * @example
   * 1
   */
  totalTargetInstances?: number;
  static names(): { [key: string]: string } {
    return {
      allowActions: 'AllowActions',
      createTime: 'CreateTime',
      direction: 'Direction',
      drStorageSetId: 'DrStorageSetId',
      drStorageSetName: 'DrStorageSetName',
      drillGroupId: 'DrillGroupId',
      errorCode: 'ErrorCode',
      errorParams: 'ErrorParams',
      events: 'Events',
      fullSyncProgress: 'FullSyncProgress',
      fullSyncRemainingTime: 'FullSyncRemainingTime',
      fullSyncStartTime: 'FullSyncStartTime',
      groupId: 'GroupId',
      lastRto: 'LastRto',
      latestRecoveryPoint: 'LatestRecoveryPoint',
      name: 'Name',
      numberOfEntities: 'NumberOfEntities',
      primaryZoneId: 'PrimaryZoneId',
      productStorageSetId: 'ProductStorageSetId',
      productStorageSetName: 'ProductStorageSetName',
      realRpo: 'RealRpo',
      replicaBandwidth: 'ReplicaBandwidth',
      replicationEnabled: 'ReplicationEnabled',
      rpo: 'Rpo',
      secondaryZoneId: 'SecondaryZoneId',
      sitePairId: 'SitePairId',
      status: 'Status',
      taskId: 'TaskId',
      totalTargetInstances: 'TotalTargetInstances',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowActions: { 'type': 'array', 'itemType': 'string' },
      createTime: 'string',
      direction: 'string',
      drStorageSetId: 'string',
      drStorageSetName: 'string',
      drillGroupId: 'string',
      errorCode: 'string',
      errorParams: 'string',
      events: { 'type': 'array', 'itemType': DescribeProtectionGroupsResponseBodyProtectionGroupsProtectionGroupEvents },
      fullSyncProgress: 'number',
      fullSyncRemainingTime: 'number',
      fullSyncStartTime: 'number',
      groupId: 'string',
      lastRto: 'number',
      latestRecoveryPoint: 'number',
      name: 'string',
      numberOfEntities: 'number',
      primaryZoneId: 'string',
      productStorageSetId: 'string',
      productStorageSetName: 'string',
      realRpo: 'number',
      replicaBandwidth: 'number',
      replicationEnabled: 'boolean',
      rpo: 'number',
      secondaryZoneId: 'string',
      sitePairId: 'string',
      status: 'string',
      taskId: 'string',
      totalTargetInstances: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.allowActions)) {
      $dara.Model.validateArray(this.allowActions);
    }
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionGroupsResponseBodyProtectionGroups extends $dara.Model {
  /**
   * @remarks
   * The list of protection groups.
   */
  protectionGroup?: DescribeProtectionGroupsResponseBodyProtectionGroupsProtectionGroup[];
  static names(): { [key: string]: string } {
    return {
      protectionGroup: 'ProtectionGroup',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protectionGroup: { 'type': 'array', 'itemType': DescribeProtectionGroupsResponseBodyProtectionGroupsProtectionGroup },
    };
  }

  validate() {
    if(Array.isArray(this.protectionGroup)) {
      $dara.Model.validateArray(this.protectionGroup);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionGroupsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success. A numeric string indicates the corresponding error code upon failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message. A value of successful indicates success. An error description indicates failure.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the current page in a paging query. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The Settings of the number of entries per page in a paging query. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The protection groups.
   */
  protectionGroups?: DescribeProtectionGroupsResponseBodyProtectionGroups;
  /**
   * @remarks
   * The ID of the request. The ID is generated and passed through by the POP gateway for troubleshooting.
   * 
   * @example
   * 01A20C92-85F8-8883-9741-74FFCEA51C9B
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. If the value is false, the gateway maps the response to an API error based on the Code and Message parameters.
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
      protectionGroups: 'ProtectionGroups',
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
      protectionGroups: DescribeProtectionGroupsResponseBodyProtectionGroups,
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.protectionGroups && typeof (this.protectionGroups as any).validate === 'function') {
      (this.protectionGroups as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

