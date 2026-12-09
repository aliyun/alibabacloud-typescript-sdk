// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBackupJobRequest extends $dara.Model {
  /**
   * @remarks
   * The backup type. This parameter is required when SourceType is set to UDM_ECS. Valid values:
   * * **COMPLETE**: full backup.
   * 
   * @example
   * COMPLETE
   */
  backupType?: string;
  /**
   * @remarks
   * Not required.
   * 
   * @example
   * ""
   */
  clusterId?: string;
  /**
   * @remarks
   * Not required.
   * 
   * @example
   * ""
   */
  containerClusterId?: string;
  /**
   * @remarks
   * Not required.
   * 
   * @example
   * ""
   */
  containerResources?: string;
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
   * - SELF_ACCOUNT: backup within the current account.
   * - CROSS_ACCOUNT: cross-account backup.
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
   * 158975xxxxxx4625
   */
  crossAccountUserId?: number;
  /**
   * @remarks
   * The details of the backup job. This parameter is required when **SourceType** is set to **UDM_ECS**.
   * The value is a JSON character string.
   * 
   * * doCopy: Specifies whether to enable cross-region replication.
   * * destinationRegionId: The destination region for cross-region replication.
   * * destinationRetention: The retention period of copy backup points for cross-region replication.
   * * diskIdList: The IDs of the cloud disks to be backed up. If this parameter is left empty, all cloud disks are backed up.
   * * snapshotGroup: Specifies whether to use a consistent snapshot group. This takes effect only when all cloud disks of the instance are ESSDs.
   * * appConsistent: Specifies whether to enable application consistency. This parameter must be used together with the preScriptPath and postScriptPath parameters.
   * * preScriptPath: The path of the pre-freeze script.
   * * postScriptPath: The path of the post-thaw script.
   * * enableWriters: This parameter is required only when **AppConsistent** is set to **true**. Specifies whether to configure the Settings for application-consistent snapshots. Default value: true.
   *   * true: creates an application-consistent snapshot.
   *   * false: creates a file system-consistent snapshot.
   * * enableFsFreeze: This parameter is required only when **AppConsistent** is set to **true**. Specifies whether to use the FsFreeze mechanism of Linux to ensure read consistency of the file system before an application-consistent snapshot is created. Default value: true.
   * * timeoutSeconds: This parameter is required only when **AppConsistent** is set to **true**. The I/O freeze timeout period. Default value: 30. Unit: seconds.
   * 
   * @example
   * {
   *     "doCopy": false,
   *     "destinationRegionId": "",
   *     "destinationRetention": null,
   *     "diskIdList": [],
   *     "snapshotGroup": false,
   *     "appConsistent": false,
   *     "enableWriters": true,
   *     "preScriptPath": "",
   *     "postScriptPath": "",
   *     "enableFsFreeze": true,
   *     "timeoutInSeconds": 60
   * }
   */
  detail?: { [key: string]: any };
  /**
   * @remarks
   * The paths to be excluded from the backup. All files in the specified paths are not backed up. This parameter does not take effect when **SourceType** is set to **UDM_ECS**. The value can be up to 255 characters in length.
   * 
   * @example
   * ["/var", "/proc"]
   */
  exclude?: string;
  /**
   * @remarks
   * The paths to be backed up. All files in the specified paths are backed up. This parameter does not take effect when **SourceType** is set to **UDM_ECS**. The value can be up to 255 characters in length.
   * 
   * @example
   * ["/home/alice/*.pdf", "/home/bob/*.txt"]
   */
  include?: string;
  /**
   * @remarks
   * Set this parameter to false or leave it empty.
   * 
   * @example
   * false
   */
  initiatedByAck?: boolean;
  /**
   * @remarks
   * The ECS instance ID. This parameter is required when **SourceType** is set to **UDM_ECS**.
   * 
   * @example
   * i-bp1xxxxxxxxxxxxxxysm
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the backup job.
   * 
   * @example
   * k8s-backup-infra-20220131150046-hbr
   */
  jobName?: string;
  /**
   * @remarks
   * Not required.
   * 
   * @example
   * {}
   */
  options?: string;
  /**
   * @remarks
   * The retention period of the backup. Unit: days. Valid values: 1 to 364635, which is approximately 999 years. A value of -1 indicates that the backup never expires. If you set this parameter to 0 or other invalid values, the request is rejected and a BadRequest error is returned.
   * 
   * @example
   * 15
   */
  retention?: number;
  /**
   * @remarks
   * The type of the data source. Valid values:
   *   - **UDM_ECS**: full backup of an ECS instance.
   * 
   * This parameter is required.
   * 
   * @example
   * UDM_ECS
   */
  sourceType?: string;
  /**
   * @remarks
   * The throttling for backup traffic. This parameter does not take effect when **SourceType** is set to **UDM_ECS**. The format is `{start}|{end}|{bandwidth}`. Separate multiple throttling configurations with vertical bars (|). The time periods of different configurations cannot overlap.
   * 
   * - **start**: The start hour.
   * - **end**: The end hour.
   * - **bandwidth**: The bandwidth limit. Unit: KB/s.
   * 
   * @example
   * 0|24|1024
   */
  speedLimit?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * This parameter is not required when SourceType is set to UDM_ECS.
   * 
   * @example
   * v-000xxxxxxxxxxxxxxy1v
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      backupType: 'BackupType',
      clusterId: 'ClusterId',
      containerClusterId: 'ContainerClusterId',
      containerResources: 'ContainerResources',
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
      detail: 'Detail',
      exclude: 'Exclude',
      include: 'Include',
      initiatedByAck: 'InitiatedByAck',
      instanceId: 'InstanceId',
      jobName: 'JobName',
      options: 'Options',
      retention: 'Retention',
      sourceType: 'SourceType',
      speedLimit: 'SpeedLimit',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupType: 'string',
      clusterId: 'string',
      containerClusterId: 'string',
      containerResources: 'string',
      crossAccountRoleName: 'string',
      crossAccountType: 'string',
      crossAccountUserId: 'number',
      detail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      exclude: 'string',
      include: 'string',
      initiatedByAck: 'boolean',
      instanceId: 'string',
      jobName: 'string',
      options: 'string',
      retention: 'number',
      sourceType: 'string',
      speedLimit: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    if(this.detail) {
      $dara.Model.validateMap(this.detail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

