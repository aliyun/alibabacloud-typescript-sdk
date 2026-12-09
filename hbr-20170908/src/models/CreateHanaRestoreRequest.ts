// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHanaRestoreRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup.
   * 
   * @example
   * 1645628400235
   */
  backupId?: number;
  /**
   * @remarks
   * The backup prefix.
   * 
   * This parameter is required.
   * 
   * @example
   * COMPLETE_DATA_BACKUP_2022_05_02_15_39
   */
  backupPrefix?: string;
  /**
   * @remarks
   * Specifies whether to check the availability of differential and log backups. If you enable this option, the system checks whether the required differential and log backups are available at the beginning of the restore job. If a differential or log backup is missing, the restore job stops before any data is changed.
   * 
   * @example
   * false
   */
  checkAccess?: boolean;
  /**
   * @remarks
   * Specifies whether to initialize the log area. If you do not want to restore the log segments that reside in the log area, set this parameter to false. After the restore job is complete, log entries are deleted from the log area.
   * 
   * @example
   * false
   */
  clearLog?: boolean;
  /**
   * @remarks
   * The instance ID of the SAP HANA instance to be recovered.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-000fbrs5******ka9w
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the database to be restored.
   * 
   * This parameter is required.
   * 
   * @example
   * TS2
   */
  databaseName?: string;
  /**
   * @remarks
   * The log position. This parameter is valid only when the Mode parameter is set to **RECOVERY_TO_LOG_POSITION**.
   * 
   * @example
   * 0
   */
  logPosition?: number;
  /**
   * @remarks
   * The client ID of the primary HANA node.
   * 
   * @example
   * c-000ii8tzv**********
   */
  masterClientId?: string;
  /**
   * @remarks
   * The restore mode. Valid values:
   * - **RECOVERY_TO_MOST_RECENT**: Most recent time. Restores the database to the most recent available state from backups.
   * - **RECOVERY_TO_POINT_IN_TIME**: Point in time. Restores the database to a specific point in time.
   * - **RECOVERY_TO_SPECIFIC_BACKUP**: Specific backup. Restores the database to a specific database backup.
   * - **RECOVERY_TO_LOG_POSITION**: Log position. Restores the database to a specific log position.
   * 
   * This parameter is required.
   * 
   * @example
   * RECOVERY_TO_POINT_IN_TIME
   */
  mode?: string;
  /**
   * @remarks
   * The point in time to which you want to restore the database. This parameter is valid only when the Mode parameter is set to **RECOVERY_TO_POINT_IN_TIME**. The system restores the database to the state closest to this time.
   * 
   * @example
   * 1635315505
   */
  recoveryPointInTime?: number;
  /**
   * @remarks
   * The SIDAdmin account, which is a system account created by SAP HANA.
   * 
   * @example
   * DB
   */
  sidAdmin?: string;
  /**
   * @remarks
   * The name of the source system. This parameter specifies the name of the source database to be restored. The format is `Source database name@SID`.
   * 
   * @example
   * HNP@HNP
   */
  source?: string;
  /**
   * @remarks
   * The source SAP HANA instance ID.
   * 
   * @example
   * cl-000ii8tzv******xm0t
   */
  sourceClusterId?: string;
  /**
   * @remarks
   * Specifies whether to perform a cross-instance restore.
   * 
   * @example
   * false
   */
  systemCopy?: boolean;
  /**
   * @remarks
   * Specifies whether to search for backups from the catalog. This parameter is valid only when the Mode parameter is set to **RECOVERY_TO_SPECIFIC_BACKUP**. If you do not use the catalog, you must specify a backup prefix. Cloud Backup restores the database based on the backup prefix.
   * 
   * @example
   * false
   */
  useCatalog?: boolean;
  /**
   * @remarks
   * Specifies whether to use differential backups. Select this option if you want to use differential or incremental backups for the restore job. If you choose to perform the restore job without using differential or incremental backups, log backups are used.
   * 
   * @example
   * true
   */
  useDelta?: boolean;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-000************yqr
   */
  vaultId?: string;
  /**
   * @remarks
   * The ID of the volume to be restored. This parameter is valid only when the Mode parameter is set to **RECOVERY_TO_LOG_POSITION**.
   * 
   * @example
   * 0
   */
  volumeId?: number;
  static names(): { [key: string]: string } {
    return {
      backupId: 'BackupId',
      backupPrefix: 'BackupPrefix',
      checkAccess: 'CheckAccess',
      clearLog: 'ClearLog',
      clusterId: 'ClusterId',
      databaseName: 'DatabaseName',
      logPosition: 'LogPosition',
      masterClientId: 'MasterClientId',
      mode: 'Mode',
      recoveryPointInTime: 'RecoveryPointInTime',
      sidAdmin: 'SidAdmin',
      source: 'Source',
      sourceClusterId: 'SourceClusterId',
      systemCopy: 'SystemCopy',
      useCatalog: 'UseCatalog',
      useDelta: 'UseDelta',
      vaultId: 'VaultId',
      volumeId: 'VolumeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupId: 'number',
      backupPrefix: 'string',
      checkAccess: 'boolean',
      clearLog: 'boolean',
      clusterId: 'string',
      databaseName: 'string',
      logPosition: 'number',
      masterClientId: 'string',
      mode: 'string',
      recoveryPointInTime: 'number',
      sidAdmin: 'string',
      source: 'string',
      sourceClusterId: 'string',
      systemCopy: 'boolean',
      useCatalog: 'boolean',
      useDelta: 'boolean',
      vaultId: 'string',
      volumeId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

