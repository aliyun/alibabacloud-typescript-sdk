// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OtsDetail } from "./OtsDetail";


export class UpdateBackupPlanRequestRule extends $dara.Model {
  /**
   * @remarks
   * The backup type. Valid value: **COMPLETE**, which specifies a full backup.
   * 
   * @example
   * COMPLETE
   */
  backupType?: string;
  /**
   * @remarks
   * The ID of the destination region for geo-redundant backups.
   * 
   * @example
   * cn-shanghai
   */
  destinationRegionId?: string;
  /**
   * @remarks
   * The retention period of geo-redundant backups in days.
   * 
   * @example
   * 7
   */
  destinationRetention?: number;
  /**
   * @remarks
   * Specifies whether the policy is disabled.
   * 
   * @example
   * false
   */
  disabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable cross-region replication.
   * 
   * @example
   * false
   */
  doCopy?: boolean;
  /**
   * @remarks
   * The retention period of backups in days. The minimum value is 1.
   * 
   * @example
   * 7
   */
  retention?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * rule-test-name
   */
  ruleName?: string;
  /**
   * @remarks
   * The backup policy. Valid format: I|{startTime}|{interval}. This format specifies that a backup job is executed at an interval of {interval} starting from {startTime}. Backup jobs for past time are not executed. If the previous backup job is not completed, the next backup job is not triggered. For example, I|1631685600|P1D specifies that a backup is performed every day starting from 2021-09-15 14:00:00.
   * 
   * startTime: The start time of the backup. The value is a UNIX timestamp in seconds. interval: The ISO 8601 time interval. For example, PT1H specifies an interval of one hour. P1D specifies an interval of one day.
   * 
   * @example
   * I|1631685600|P1D
   */
  schedule?: string;
  static names(): { [key: string]: string } {
    return {
      backupType: 'BackupType',
      destinationRegionId: 'DestinationRegionId',
      destinationRetention: 'DestinationRetention',
      disabled: 'Disabled',
      doCopy: 'DoCopy',
      retention: 'Retention',
      ruleName: 'RuleName',
      schedule: 'Schedule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupType: 'string',
      destinationRegionId: 'string',
      destinationRetention: 'number',
      disabled: 'boolean',
      doCopy: 'boolean',
      retention: 'number',
      ruleName: 'string',
      schedule: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateBackupPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the incremental file synchronization list. This parameter is required only for synchronization.
   * 
   * @example
   * {"dataSourceId": "ds-123456789", "path": "/changelist"}
   */
  changeListPath?: string;
  /**
   * @remarks
   * The details of the ECS instance backup. The value is a JSON string.
   * 
   * * snapshotGroup: Specifies whether to use a consistent snapshot group. This is valid only when all cloud disks of the instance are ESSDs.
   * * appConsistent: Specifies whether to use application consistency. This parameter must be used together with the preScriptPath and postScriptPath parameters.
   * * preScriptPath: The path of the pre-freeze script.
   * * postScriptPath: The path of the post-thaw script.
   * 
   * @example
   * {\"EnableFsFreeze\":true,\"appConsistent\":false,\"postScriptPath\":\"\",\"preScriptPath\":\"\",\"snapshotGroup\":true,\"timeoutInSeconds\":60}
   */
  detail?: { [key: string]: any };
  /**
   * @remarks
   * The edition type. Valid values: BASIC and STANDARD. Default value: STANDARD.
   * 
   * @example
   * STANDARD
   */
  edition?: string;
  /**
   * @remarks
   * The paths to be excluded from backup. All files in the specified paths are not backed up. This parameter is required only when **SourceType** is set to **ECS_FILE**. The value can be up to 255 characters in length.
   * 
   * @example
   * ["/var", "/proc"]
   */
  exclude?: string;
  /**
   * @remarks
   * The paths to be backed up. All files in the specified paths are backed up. This parameter is required only when **SourceType** is set to **ECS_FILE**. The value can be up to 255 characters in length.
   * 
   * @example
   * ["/home/alice/*.pdf", "/home/bob/*.txt"]
   */
  include?: string;
  /**
   * @remarks
   * Specifies whether to retain at least one backup version. Valid values:
   * - 0: does not retain.
   * - 1: retains.
   * 
   * @example
   * 1
   */
  keepLatestSnapshots?: number;
  /**
   * @remarks
   * Specifies whether to use Volume Shadow Copy Service (VSS) to define backup paths for Windows. This parameter is required only when **SourceType** is set to **ECS_FILE**.
   * 
   * - This feature is supported only for Windows ECS instances.
   * - If data in the backup source changes and you need to ensure consistency between the backup data and the source data, set this parameter to `["UseVSS":true]`.
   * - If you use VSS, you cannot back up multiple file folders at the same time.
   * 
   * @example
   * {"UseVSS":false}
   */
  options?: string;
  /**
   * @remarks
   * The details of the Tablestore instance.
   */
  otsDetail?: OtsDetail;
  /**
   * @remarks
   * The backup path.
   */
  path?: string[];
  /**
   * @remarks
   * The ID of the backup plan.
   * 
   * This parameter is required.
   * 
   * @example
   * plan-20211***735
   */
  planId?: string;
  /**
   * @remarks
   * The name of the backup plan.
   * 
   * @example
   * planname
   */
  planName?: string;
  /**
   * @remarks
   * The backup prefix. This parameter is required only when **SourceType** is set to **OSS**. After this parameter is specified, only objects whose names match the prefix are backed up.
   * 
   * @example
   * oss-prefix
   */
  prefix?: string;
  /**
   * @remarks
   * The retention period of backups in days. The minimum value is 1.
   * 
   * @example
   * 7
   */
  retention?: number;
  /**
   * @remarks
   * The rules of the backup plan.
   */
  rule?: UpdateBackupPlanRequestRule[];
  /**
   * @remarks
   * The backup policy. Valid format: `I|{startTime}|{interval}`. This format specifies that a backup job is executed at an interval of `{interval}` starting from `{startTime}`. Backup jobs for past time are not compensated. If the previous backup job is not completed, the next backup job is not triggered. For example, `I|1631685600|P1D` specifies that a backup is performed every day starting from 2021-09-15 14:00:00.
   * 
   * - **startTime**: The start time of the backup. The value is a UNIX timestamp in seconds.
   * - **interval**: The ISO 8601 time interval. For example, PT1H specifies an interval of one hour. P1D specifies an interval of one day.
   * 
   * @example
   * I|1602673264|P1D
   */
  schedule?: string;
  /**
   * @remarks
   * The type of the data source. Valid values:
   * 
   * - **ECS_FILE**: ECS files.
   * - **OSS**: Alibaba Cloud OSS.
   * - **NAS**: Alibaba Cloud NAS.
   * - **OTS**: Alibaba Cloud Tablestore.
   * - **UDM_ECS**: ECS instances.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * The throttling for backup traffic. This parameter is required only when **SourceType** is set to **ECS_FILE**. Throttling helps you control the traffic of backup files during peak hours to prevent impacts on normal business. The format is `{start}|{end}|{bandwidth}`. Multiple throttling configurations are separated by vertical bars (|), and the configured time periods cannot overlap.
   * 
   * - **start**: The start hour.
   * - **end**: The end hour.
   * - **bandwidth**: The bandwidth limit in KB/s.
   * 
   * @example
   * 0:24:5120
   */
  speedLimit?: string;
  /**
   * @remarks
   * Specifies whether to update the source paths when the source paths are empty. Valid values:
   * 
   * - true: updates the source paths based on the paths defined in this operation.
   * - false: does not update the source paths. The backup continues based on the paths specified when the backup plan was created.
   * 
   * @example
   * false
   */
  updatePaths?: boolean;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-0006******q
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      changeListPath: 'ChangeListPath',
      detail: 'Detail',
      edition: 'Edition',
      exclude: 'Exclude',
      include: 'Include',
      keepLatestSnapshots: 'KeepLatestSnapshots',
      options: 'Options',
      otsDetail: 'OtsDetail',
      path: 'Path',
      planId: 'PlanId',
      planName: 'PlanName',
      prefix: 'Prefix',
      retention: 'Retention',
      rule: 'Rule',
      schedule: 'Schedule',
      sourceType: 'SourceType',
      speedLimit: 'SpeedLimit',
      updatePaths: 'UpdatePaths',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeListPath: 'string',
      detail: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      edition: 'string',
      exclude: 'string',
      include: 'string',
      keepLatestSnapshots: 'number',
      options: 'string',
      otsDetail: OtsDetail,
      path: { 'type': 'array', 'itemType': 'string' },
      planId: 'string',
      planName: 'string',
      prefix: 'string',
      retention: 'number',
      rule: { 'type': 'array', 'itemType': UpdateBackupPlanRequestRule },
      schedule: 'string',
      sourceType: 'string',
      speedLimit: 'string',
      updatePaths: 'boolean',
      vaultId: 'string',
    };
  }

  validate() {
    if(this.detail) {
      $dara.Model.validateMap(this.detail);
    }
    if(this.otsDetail && typeof (this.otsDetail as any).validate === 'function') {
      (this.otsDetail as any).validate();
    }
    if(Array.isArray(this.path)) {
      $dara.Model.validateArray(this.path);
    }
    if(Array.isArray(this.rule)) {
      $dara.Model.validateArray(this.rule);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

