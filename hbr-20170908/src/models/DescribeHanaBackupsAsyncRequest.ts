// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHanaBackupsAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-00098******yuqvu
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * BPD
   */
  databaseName?: string;
  /**
   * @remarks
   * Specifies whether to include differential backups. Valid values:
   * - true: Includes differential backups.
   * - false: Does not include differential backups.
   * 
   * @example
   * false
   */
  includeDifferential?: boolean;
  /**
   * @remarks
   * Specifies whether to include incremental backups. Valid values:
   * - true: Includes incremental backups.
   * - false: Does not include incremental backups.
   * 
   * @example
   * true
   */
  includeIncremental?: boolean;
  /**
   * @remarks
   * Specifies whether to include log backups. Valid values:
   * - true: Includes log backups.
   * - false: Does not include log backups.
   * 
   * @example
   * true
   */
  includeLog?: boolean;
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
   * The recovery mode. Valid values:
   * - **RECOVERY_TO_MOST_RECENT**: Most recent time. Restores the database to the most recent available state from backups.
   * - **RECOVERY_TO_POINT_IN_TIME**: Point in time. Restores the database to a specific point in time.
   * - **RECOVERY_TO_SPECIFIC_BACKUP**: Specific backup. Restores the database to a specified database backup.
   * - **RECOVERY_TO_LOG_POSITION**: Log position. Restores the database to a specified log position.
   * 
   * @example
   * RECOVERY_TO_SPECIFIC_BACKUP
   */
  mode?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Minimum value: 1. Maximum value: 99. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The point in time to which you want to restore the database. This parameter is valid only when the Mode parameter is set to **RECOVERY_TO_POINT_IN_TIME**. The system restores the database to the state closest to this point in time.
   * 
   * @example
   * 1649851200
   */
  recoveryPointInTime?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmz7mced2ldhy
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The name of the source system. This parameter specifies the name of the source database to restore. Format: `Source database name@SID`.
   * 
   * @example
   * P01@HP1
   */
  source?: string;
  /**
   * @remarks
   * The source SAP HANA instance ID.
   * 
   * @example
   * cl-0000g3m******5cj
   */
  sourceClusterId?: string;
  /**
   * @remarks
   * Specifies whether to perform cross-instance recovery. Valid values:
   * - true: Performs cross-instance recovery.
   * - false: Does not perform cross-instance recovery.
   * 
   * @example
   * true
   */
  systemCopy?: boolean;
  /**
   * @remarks
   * Specifies whether to use Backint. Valid values:
   * - true: Uses Backint.
   * - false: Does not use Backint.
   * 
   * @example
   * false
   */
  useBackint?: boolean;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-000270c******pi81
   */
  vaultId?: string;
  /**
   * @remarks
   * The ID of the volume to restore. This parameter is valid only when the Mode parameter is set to **RECOVERY_TO_LOG_POSITION**.
   * 
   * @example
   * 0
   */
  volumeId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      databaseName: 'DatabaseName',
      includeDifferential: 'IncludeDifferential',
      includeIncremental: 'IncludeIncremental',
      includeLog: 'IncludeLog',
      logPosition: 'LogPosition',
      mode: 'Mode',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      recoveryPointInTime: 'RecoveryPointInTime',
      resourceGroupId: 'ResourceGroupId',
      source: 'Source',
      sourceClusterId: 'SourceClusterId',
      systemCopy: 'SystemCopy',
      useBackint: 'UseBackint',
      vaultId: 'VaultId',
      volumeId: 'VolumeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      databaseName: 'string',
      includeDifferential: 'boolean',
      includeIncremental: 'boolean',
      includeLog: 'boolean',
      logPosition: 'number',
      mode: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      recoveryPointInTime: 'number',
      resourceGroupId: 'string',
      source: 'string',
      sourceClusterId: 'string',
      systemCopy: 'boolean',
      useBackint: 'boolean',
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

