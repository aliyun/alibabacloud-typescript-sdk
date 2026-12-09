// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OtsTableRestoreDetail } from "./OtsTableRestoreDetail";


export class CreateRestoreJobRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the RAM role created in the original account for the cross-account backup managed by the current account.
   * 
   * @example
   * BackupRole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The cross-account backup type. Valid values: 
   * - SELF_ACCOUNT: current account backup
   * - CROSS_ACCOUNT: cross-account backup
   * 
   * @example
   * SELF_ACCOUNT
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The ID of the original account for the cross-account backup managed by the current account.
   * 
   * @example
   * 158975xxxxx4625
   */
  crossAccountUserId?: number;
  /**
   * @remarks
   * The edition of Cloud Backup. Valid values:
   * - **STANDARD**: Standard Edition. This is the default value.
   * - **BASIC**: Basic Edition. Only ECS File Backup Essential Edition is supported.
   * 
   * @example
   * STANDARD
   */
  edition?: string;
  /**
   * @remarks
   * The paths to exclude from the restoration. All files in the specified paths are not restored. The value can be up to 255 characters in length.
   * 
   * @example
   * ["/var", "/proc"]
   */
  exclude?: string;
  /**
   * @remarks
   * The details of the restoration to the on-premises environment.
   */
  failbackDetail?: { [key: string]: any };
  /**
   * @remarks
   * The paths to restore. All files in the specified paths are restored. The value can be up to 255 characters in length.
   * 
   * @example
   * ["/home/alice/*.pdf", "/home/bob/*.txt"]
   */
  include?: string;
  /**
   * @remarks
   * Specifies whether the service invocation is invoked by Container Service. Default value: false.
   * 
   * @example
   * false
   */
  initiatedByAck?: boolean;
  /**
   * @remarks
   * The parameters of the restore job.
   * 
   * @example
   * {\"includes\":[],\"excludes\":[],\"conflictPolicy\":\"OVERWRITE_EXISTING\"}
   */
  options?: string;
  /**
   * @remarks
   * The details of the Tablestore instance.
   */
  otsDetail?: OtsTableRestoreDetail;
  /**
   * @remarks
   * The data source type of the restore destination. Valid values:
   *   - **ECS_FILE**: Restores data to ECS files.
   *   - **OSS**: Restores data to Alibaba Cloud OSS.
   *   - **NAS**: Restores data to Alibaba Cloud NAS.
   *   - **COMMON_FILE_SYSTEM**: Restores data to CPFS.
   *   - **OTS_TABLE**: Restores data to Alibaba Cloud Tablestore.
   *   - **UDM_ECS_ROLLBACK**: Restores data to an entire Alibaba Cloud ECS instance.
   *   - **CPFS**: Restores data to CPFS (agentless).
   * 
   * This parameter is required.
   * 
   * @example
   * ECS_FILE
   */
  restoreType?: string;
  /**
   * @remarks
   * The hash value of the backup snapshot.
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
   * s-********************
   */
  snapshotId?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   *   - **ECS_FILE**: Restores ECS files.
   *   - **OSS**: Restores data from Alibaba Cloud OSS.
   *   - **NAS**: Restores data from Alibaba Cloud NAS.
   *   - **COMMON_FILE_SYSTEM**: Restores data from CPFS with agent-based backup.
   *   - **OTS_TABLE**: Restores data from Alibaba Cloud Tablestore.
   *   - **UDM_ECS**: Restores data from an entire Alibaba Cloud ECS instance.
   *   - **CPFS**: Restores data from CPFS with agentless backup.
   * 
   * This parameter is required.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * The name of the OSS bucket at the restore destination. This parameter is valid only when **RestoreType** is set to **OSS**.
   * 
   * @example
   * hbr-backup-oss
   */
  targetBucket?: string;
  /**
   * @remarks
   * The details of the destination container for the restoration.
   * 
   * @example
   * {\"host\":\"k8s-node1\",\"hostPrefix\":\"/var/lib/kubelet/pods/4acb31fe-8577-40ff-bc8c-eccabd835f73/volumes/kubernetes.io~csi/pvc-b050b00e-ef17-4792-aab1-1642355cf1f4/mount\",\"pvPath\":\"/\"}
   */
  targetContainer?: string;
  /**
   * @remarks
   * The ID of the destination container cluster for the restoration.
   * 
   * @example
   * cc-000amjsc7o1h9506oob7
   */
  targetContainerClusterId?: string;
  /**
   * @remarks
   * The creation time of the file system at the restore destination. This parameter is valid only when **RestoreType** is set to **NAS**. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1554347313
   */
  targetCreateTime?: number;
  /**
   * @remarks
   * The ID of the file system at the restore destination. This parameter is valid only when **RestoreType** is set to **NAS** or **CPFS**.
   * 
   * @example
   * 005494
   */
  targetFileSystemId?: string;
  /**
   * @remarks
   * The instance ID of the ECS instance at the recover destination. This parameter is valid only when **RestoreType** is set to **ECS_FILE**.
   * 
   * @example
   * i-*********************
   */
  targetInstanceId?: string;
  /**
   * @remarks
   * The name of the destination Tablestore instance for the restoration.
   * 
   * @example
   * instancename
   */
  targetInstanceName?: string;
  /**
   * @remarks
   * The file path at the restore destination. This parameter is valid only when **RestoreType** is set to **ECS_FILE**.
   * 
   * @example
   * C:\
   */
  targetPath?: string;
  /**
   * @remarks
   * The object prefix at the restore destination. This parameter is valid only when **RestoreType** is set to **OSS**.
   * 
   * @example
   * hbr
   */
  targetPrefix?: string;
  /**
   * @remarks
   * The name of the destination Tablestore table for the restoration.
   * 
   * @example
   * tablename
   */
  targetTableName?: string;
  /**
   * @remarks
   * The point in time to which Tablestore data is restored. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1642496881
   */
  targetTime?: number;
  /**
   * @remarks
   * The details of the full-copy backup. This parameter is valid only when SourceType is set to UDM_ECS. The value is a JSON string. The details to be passed vary based on the value of RestoreType:
   * - **UDM_ECS_DISK**: ECS cloud disk cloning.
   *   - **targetInstanceId**: string. Required. Instance ID of the destination ECS instance to which the cloned cloud disk is to be mounted.
   *   - **diskCategory**: string. Required. The type of the destination cloud disk.
   *   - **diskPerformanceLevel**: string. The performance level of the cloud disk. This parameter is valid when diskCategory is set to essd. Valid values: PL0, PL1, PL2, and PL3. Default value: PL1.
   * - **UDM_ECS_DISK_ROLLBACK**: ECS cloud disk restoration.
   *   - **sourceInstanceId**: string. Required. Instance ID of the source ECS instance.
   *   - **foreceRestore**: bool. Default value: false. Specifies whether to force the restoration. If foreceRestore is set to true and the backed-up cloud disk has been unmounted from the original ECS instance or mounted to a new ECS instance, the restore job still restores the cloud disk. Proceed with caution.
   *   - **bootAfterRestore**: bool. Default value: false. Specifies whether to start the ECS instance after the restoration.
   * - **UDM_ECS**: Entire ECS instance cloning.
   *   - **bootAfterRestore**: bool. Default value: false. Specifies whether to start the ECS instance after the restoration.
   *   - **diskCategory**: string. Required. The type of the destination cloud disk.
   *   - **diskPerformanceLevel**: string. The performance level of the cloud disk. This parameter is valid when diskCategory is set to essd. Valid values: PL0, PL1, PL2, and PL3. Default value: PL1.
   *   - **instanceType**: string. Required. The instance type of the destination ECS instance.
   *   - **restoredNetwork**: string. Required. The vSwitch ID of the destination ECS instance.
   *   - **securityGroup**: string. Required. The security group ID of the destination ECS instance.
   *   - **restoredName**: string. Required. The name of the destination ECS instance.
   *   - **restoredHostName**: string. Required. The hostname of the destination ECS instance.
   *   - **allocatePublicIp**: bool. Default value: false. Specifies whether to assign a public IP address to the destination ECS instance.
   *   - **privateIpAddress**: string. The internal IP address of the destination ECS instance. If this parameter is not specified, an IP address is randomly assigned by using DHCP.
   * - **UDM_ECS_ROLLBACK**: Entire ECS instance restoration.
   *   - **sourceInstanceId**: string. Required. Instance ID of the source ECS instance.
   *   - **forceRestore**: bool. Default value: false. Specifies whether to force the restoration. If forceRestore is set to true and the backed-up cloud disk has been unmounted from the original ECS instance or mounted to a new ECS instance, the restore job still restores the cloud disk. Proceed with caution.
   *   - **bootAfterRestore**: bool. Default value: false. Specifies whether to start the ECS instance after the restoration.
   * 
   * @example
   * {"sourceInstanceId":"i-uf62te6pm3iwsyxyz66q","bootAfterRestore":false}
   */
  udmDetail?: { [key: string]: any };
  /**
   * @remarks
   * The destination region for the restoration. This parameter is valid only when **SourceType** is set to **UDM_ECS**.
   * 
   * @example
   * cn-shanghai
   */
  udmRegionId?: string;
  /**
   * @remarks
   * The ID of the backup vault to which the backup snapshot belongs.
   * 
   * @example
   * v-*********************
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
      edition: 'Edition',
      exclude: 'Exclude',
      failbackDetail: 'FailbackDetail',
      include: 'Include',
      initiatedByAck: 'InitiatedByAck',
      options: 'Options',
      otsDetail: 'OtsDetail',
      restoreType: 'RestoreType',
      snapshotHash: 'SnapshotHash',
      snapshotId: 'SnapshotId',
      sourceType: 'SourceType',
      targetBucket: 'TargetBucket',
      targetContainer: 'TargetContainer',
      targetContainerClusterId: 'TargetContainerClusterId',
      targetCreateTime: 'TargetCreateTime',
      targetFileSystemId: 'TargetFileSystemId',
      targetInstanceId: 'TargetInstanceId',
      targetInstanceName: 'TargetInstanceName',
      targetPath: 'TargetPath',
      targetPrefix: 'TargetPrefix',
      targetTableName: 'TargetTableName',
      targetTime: 'TargetTime',
      udmDetail: 'UdmDetail',
      udmRegionId: 'UdmRegionId',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crossAccountRoleName: 'string',
      crossAccountType: 'string',
      crossAccountUserId: 'number',
      edition: 'string',
      exclude: 'string',
      failbackDetail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      include: 'string',
      initiatedByAck: 'boolean',
      options: 'string',
      otsDetail: OtsTableRestoreDetail,
      restoreType: 'string',
      snapshotHash: 'string',
      snapshotId: 'string',
      sourceType: 'string',
      targetBucket: 'string',
      targetContainer: 'string',
      targetContainerClusterId: 'string',
      targetCreateTime: 'number',
      targetFileSystemId: 'string',
      targetInstanceId: 'string',
      targetInstanceName: 'string',
      targetPath: 'string',
      targetPrefix: 'string',
      targetTableName: 'string',
      targetTime: 'number',
      udmDetail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      udmRegionId: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    if(this.failbackDetail) {
      $dara.Model.validateMap(this.failbackDetail);
    }
    if(this.otsDetail && typeof (this.otsDetail as any).validate === 'function') {
      (this.otsDetail as any).validate();
    }
    if(this.udmDetail) {
      $dara.Model.validateMap(this.udmDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

