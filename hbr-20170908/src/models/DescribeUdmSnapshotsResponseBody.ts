// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUdmSnapshotsResponseBodySnapshotsDetail extends $dara.Model {
  /**
   * @remarks
   * The consistency level.
   * 
   * @example
   * CRASH
   */
  consistentLevel?: string;
  /**
   * @remarks
   * Indicates whether the system cloud disk is included.
   * 
   * @example
   * true
   */
  containOsDisk?: boolean;
  /**
   * @remarks
   * The category of the source disk.
   * 
   * @example
   * cloud_essd
   */
  diskCategory?: string;
  /**
   * @remarks
   * The name of the disk.
   * 
   * @example
   * /dev/xvdb
   */
  diskDevName?: string;
  /**
   * @remarks
   * The mapping between devices and restore point IDs.
   * 
   * @example
   * {
   *     "/dev/xvdb":"s-0000u7y6wm3v1e7hxh5a",					 
   *     "/dev/xvda":"s-0004bl6yr5pt89jjsv5a"
   * }
   */
  diskHbrSnapshotIdWithDeviceMap?: { [key: string]: any };
  /**
   * @remarks
   * The list of cloud disk IDs backed up by the restore point.
   */
  diskIdList?: string[];
  /**
   * @remarks
   * The reason for downgrade.
   * 
   * @example
   * HBR.NoRamRoleBound
   */
  downgradeReason?: string;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * iZbpxxxxxxxxxxxxxxxxe2Z
   */
  hostName?: string;
  /**
   * @remarks
   * The mapping between instance IDs and cloud disk IDs.
   * 
   * @example
   * {"i-bp1dlp0keohh7ids4uo6":"d-bp1e6427vhd320hifvs"}
   */
  instanceIdWithDiskIdListMap?: { [key: string]: any };
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * swh-hbr
   */
  instanceName?: string;
  /**
   * @remarks
   * The instance type of the source instance.
   * 
   * @example
   * ecs.c6.xlarge
   */
  instanceType?: string;
  /**
   * @remarks
   * Indicates whether the backup is created by the instant clone feature.
   * 
   * @example
   * false
   */
  instantAccess?: boolean;
  /**
   * @remarks
   * The list of snapshot IDs, which correspond one-to-one with DiskIdList.
   */
  nativeSnapshotIdList?: string[];
  /**
   * @remarks
   * The ID of the system cloud disk.
   * 
   * @example
   * d-bp1e6427vhd320hifvc
   */
  osDiskId?: string;
  /**
   * @remarks
   * The name of the operating system.
   * 
   * @example
   * Debian 10.10 64-bit (UEFI)
   */
  osName?: string;
  /**
   * @remarks
   * The English name of the operating system.
   * 
   * @example
   * Debian  11.1 64 bit
   */
  osNameEn?: string;
  /**
   * @remarks
   * The operating system type, such as Linux or Windows.
   * 
   * @example
   * windows
   */
  osType?: string;
  /**
   * @remarks
   * The performance level of the source disk.
   * 
   * @example
   * PL0
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The system platform.
   * 
   * @example
   * CentOS
   */
  platform?: string;
  /**
   * @remarks
   * The ID of the snapshot group.
   * 
   * @example
   * ssg-uf6856txcaq31uj***
   */
  snapshotGroupId?: string;
  /**
   * @remarks
   * Indicates whether the disk is a system cloud disk.
   * 
   * @example
   * true
   */
  systemDisk?: boolean;
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * BNSHSVR42 IPGUARD
   */
  vmName?: string;
  static names(): { [key: string]: string } {
    return {
      consistentLevel: 'ConsistentLevel',
      containOsDisk: 'ContainOsDisk',
      diskCategory: 'DiskCategory',
      diskDevName: 'DiskDevName',
      diskHbrSnapshotIdWithDeviceMap: 'DiskHbrSnapshotIdWithDeviceMap',
      diskIdList: 'DiskIdList',
      downgradeReason: 'DowngradeReason',
      hostName: 'HostName',
      instanceIdWithDiskIdListMap: 'InstanceIdWithDiskIdListMap',
      instanceName: 'InstanceName',
      instanceType: 'InstanceType',
      instantAccess: 'InstantAccess',
      nativeSnapshotIdList: 'NativeSnapshotIdList',
      osDiskId: 'OsDiskId',
      osName: 'OsName',
      osNameEn: 'OsNameEn',
      osType: 'OsType',
      performanceLevel: 'PerformanceLevel',
      platform: 'Platform',
      snapshotGroupId: 'SnapshotGroupId',
      systemDisk: 'SystemDisk',
      vmName: 'VmName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consistentLevel: 'string',
      containOsDisk: 'boolean',
      diskCategory: 'string',
      diskDevName: 'string',
      diskHbrSnapshotIdWithDeviceMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      diskIdList: { 'type': 'array', 'itemType': 'string' },
      downgradeReason: 'string',
      hostName: 'string',
      instanceIdWithDiskIdListMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      instanceName: 'string',
      instanceType: 'string',
      instantAccess: 'boolean',
      nativeSnapshotIdList: { 'type': 'array', 'itemType': 'string' },
      osDiskId: 'string',
      osName: 'string',
      osNameEn: 'string',
      osType: 'string',
      performanceLevel: 'string',
      platform: 'string',
      snapshotGroupId: 'string',
      systemDisk: 'boolean',
      vmName: 'string',
    };
  }

  validate() {
    if(this.diskHbrSnapshotIdWithDeviceMap) {
      $dara.Model.validateMap(this.diskHbrSnapshotIdWithDeviceMap);
    }
    if(Array.isArray(this.diskIdList)) {
      $dara.Model.validateArray(this.diskIdList);
    }
    if(this.instanceIdWithDiskIdListMap) {
      $dara.Model.validateMap(this.instanceIdWithDiskIdListMap);
    }
    if(Array.isArray(this.nativeSnapshotIdList)) {
      $dara.Model.validateArray(this.nativeSnapshotIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeUdmSnapshotsResponseBodySnapshots extends $dara.Model {
  /**
   * @remarks
   * The actual size of the snapshot. Unit: bytes.
   * 
   * @example
   * 600
   */
  actualBytes?: string;
  /**
   * @remarks
   * The advanced retention type. This parameter is valid only for backups with advanced retention. Valid values:
   * 
   * - **WEEKLY**: Weekly advanced retention backup.
   * - **MONTHLY**: Monthly advanced retention backup.
   * - **YEARLY**: Yearly advanced retention backup.
   * 
   * @example
   * WEEKLY
   */
  advancedRetentionType?: string;
  /**
   * @remarks
   * The archive error message.
   * 
   * @example
   * InternalError
   */
  archiveErrorMessage?: string;
  /**
   * @remarks
   * The archive status.
   * 
   * @example
   * ARCHIVED
   */
  archiveStatus?: string;
  /**
   * @remarks
   * The time when the archive is triggered.
   * 
   * @example
   * 1763373304
   */
  archiveTriggerTime?: number;
  /**
   * @remarks
   * The backup type. A value of **COMPLETE** indicates a full backup.
   * 
   * @example
   * COMPLETE
   */
  backupType?: string;
  /**
   * @remarks
   * The total size of the data source. Unit: bytes.
   * 
   * @example
   * 1000
   */
  bytesTotal?: number;
  /**
   * @remarks
   * Indicates whether the cloud disk backup point can be deleted. This parameter is valid only when SourceType is set to UDM_ECS_DISK.
   * 
   * @example
   * false
   * 
   * **if can be null:**
   * true
   */
  canBeDeleted?: boolean;
  /**
   * @remarks
   * The completion time of the backup snapshot. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1646895666
   */
  completeTime?: number;
  /**
   * @remarks
   * The time when the backup snapshot was created.
   * 
   * @example
   * 1607436917
   */
  createTime?: number;
  /**
   * @remarks
   * The creation time of the backup snapshot. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1642496679
   */
  createdTime?: number;
  /**
   * @remarks
   * The snapshot details.
   */
  detail?: DescribeUdmSnapshotsResponseBodySnapshotsDetail;
  /**
   * @remarks
   * The ID of the cloud disk or local disk.
   * 
   * @example
   * d-2ze86h5fga5rfwxxa8ef
   */
  diskId?: string;
  /**
   * @remarks
   * The expiration time of the backup.
   * 
   * @example
   * 1640334062
   */
  expireTime?: number;
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * @example
   * i-bp1f0pe78dxizrsdcgxd
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the backup job.
   * 
   * @example
   * job-00030j3chkt******2
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the snapshot.
   * 
   * @example
   * s-00047mg17p26x*****b
   */
  nativeSnapshotId?: string;
  /**
   * @remarks
   * The snapshot information.
   * 
   * @example
   * {
   * 					"sourceDiskId":"d-bp17misjuy636t82v7b0",
   * 					"lastModifiedTime":"2022-03-09T11:35:12Z",
   * 					"snapshotSN":"64588-429372675-857161235",
   * 					"snapshotId":"s-bp1fbtwv3e6xr6wpe9e0",
   * 					"creationTime":"2022-03-09T11:31:12Z",
   * 					"snapshotType":"user",
   * 					"usage":"none",
   * 					"description":"",
   * 					"sourceStorageType":"disk",
   * 					"tags":[
   * 						{
   * 							"tagValue":"job-0007e0wqjl0imbrtkmnm",
   * 							"tagKey":"HBR JobId"
   * 						}
   * 					],
   * 					"productCode":"",
   * 					"encrypted":false,
   * 					"sourceDiskType":"system",
   * 					"retentionDays":30,
   * 					"snapshotName":"Created-from-HBR-job:job-0007e0wqjl0imbrtkmnm",
   * 					"kMSKeyId":"",
   * 					"progress":"100%",
   * 					"category":"standard",
   * 					"sourceDiskSize":"20",
   * 					"status":"accomplished"
   * 				}
   */
  nativeSnapshotInfo?: string;
  /**
   * @remarks
   * The hash value of the parent snapshot.
   * 
   * @example
   * f2fe..
   */
  parentSnapshotHash?: string;
  /**
   * @remarks
   * The prefix of the snapshot.
   * 
   * @example
   * example/
   */
  prefix?: string;
  /**
   * @remarks
   * The timestamp of the snapshot. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1642496679
   */
  realSnapshotTime?: number;
  /**
   * @remarks
   * The retention period of the snapshot. Unit: days.
   * 
   * @example
   * 7
   */
  retention?: number;
  /**
   * @remarks
   * The hash value of the snapshot.
   * 
   * @example
   * f2fe...
   */
  snapshotHash?: string;
  /**
   * @remarks
   * The ID of the backup snapshot.
   * 
   * @example
   * s-00047mxg17p26*****b
   */
  snapshotId?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * 
   * - **UDM_ECS**: Instance backup.
   * - **UDM_ECS_DISK**: Cloud disk subtask for instance backup.
   * - **UDM_DISK**: Cloud disk backup.
   * 
   * @example
   * UDM_ECS
   */
  sourceType?: string;
  /**
   * @remarks
   * The start time of the snapshot. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1554347313
   */
  startTime?: number;
  /**
   * @remarks
   * The status of the backup snapshot job. Valid values:
   * 
   * - **COMPLETE**: Successful.
   * - **PARTIAL_COMPLETE**: Partially successful.
   * - **FAILED**: Failed.
   * 
   * @example
   * COMPLETE
   */
  status?: string;
  /**
   * @remarks
   * The update time of the backup snapshot. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1642496679
   */
  updatedTime?: number;
  static names(): { [key: string]: string } {
    return {
      actualBytes: 'ActualBytes',
      advancedRetentionType: 'AdvancedRetentionType',
      archiveErrorMessage: 'ArchiveErrorMessage',
      archiveStatus: 'ArchiveStatus',
      archiveTriggerTime: 'ArchiveTriggerTime',
      backupType: 'BackupType',
      bytesTotal: 'BytesTotal',
      canBeDeleted: 'CanBeDeleted',
      completeTime: 'CompleteTime',
      createTime: 'CreateTime',
      createdTime: 'CreatedTime',
      detail: 'Detail',
      diskId: 'DiskId',
      expireTime: 'ExpireTime',
      instanceId: 'InstanceId',
      jobId: 'JobId',
      nativeSnapshotId: 'NativeSnapshotId',
      nativeSnapshotInfo: 'NativeSnapshotInfo',
      parentSnapshotHash: 'ParentSnapshotHash',
      prefix: 'Prefix',
      realSnapshotTime: 'RealSnapshotTime',
      retention: 'Retention',
      snapshotHash: 'SnapshotHash',
      snapshotId: 'SnapshotId',
      sourceType: 'SourceType',
      startTime: 'StartTime',
      status: 'Status',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualBytes: 'string',
      advancedRetentionType: 'string',
      archiveErrorMessage: 'string',
      archiveStatus: 'string',
      archiveTriggerTime: 'number',
      backupType: 'string',
      bytesTotal: 'number',
      canBeDeleted: 'boolean',
      completeTime: 'number',
      createTime: 'number',
      createdTime: 'number',
      detail: DescribeUdmSnapshotsResponseBodySnapshotsDetail,
      diskId: 'string',
      expireTime: 'number',
      instanceId: 'string',
      jobId: 'string',
      nativeSnapshotId: 'string',
      nativeSnapshotInfo: 'string',
      parentSnapshotHash: 'string',
      prefix: 'string',
      realSnapshotTime: 'number',
      retention: 'number',
      snapshotHash: 'string',
      snapshotId: 'string',
      sourceType: 'string',
      startTime: 'number',
      status: 'string',
      updatedTime: 'number',
    };
  }

  validate() {
    if(this.detail && typeof (this.detail as any).validate === 'function') {
      (this.detail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeUdmSnapshotsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message. A value of successful is returned for successful calls, and an error message is returned for failed calls.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 51CDEECB-7001-51CC-94AC-2A0F2A4B71D2
   */
  requestId?: string;
  /**
   * @remarks
   * The collection of snapshot details.
   */
  snapshots?: DescribeUdmSnapshotsResponseBodySnapshots[];
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: Successful.
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of snapshots.
   * 
   * @example
   * 3
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      snapshots: 'Snapshots',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      snapshots: { 'type': 'array', 'itemType': DescribeUdmSnapshotsResponseBodySnapshots },
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.snapshots)) {
      $dara.Model.validateArray(this.snapshots);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

