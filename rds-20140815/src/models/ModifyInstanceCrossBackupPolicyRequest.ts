// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceCrossBackupPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the global cross-region backup switch for both data and log backups. Valid values:
   * * **0**: disables the global cross-region backup switch.
   * * **1**: enables the global cross-region backup switch.
   * 
   * >When you enable cross-region backup, you must specify the destination region ID.
   * 
   * @example
   * 1
   */
  backupEnabled?: string;
  /**
   * @remarks
   * The ID of the destination region for cross-region backups.
   * 
   * @example
   * cn-shanghai
   */
  crossBackupRegion?: string;
  /**
   * @remarks
   * The retention type for cross-region backups. Valid value: **1**, which indicates that all backups are retained.
   * 
   * @example
   * 1
   */
  crossBackupType?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to enable cross-region log backup. Valid values:
   * * **0**: disables cross-region log backup.
   * * **1**: enables cross-region log backup.
   * 
   * >You can configure this parameter only when the global cross-region backup switch is enabled.
   * 
   * @example
   * 1
   */
  logBackupEnabled?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the source instance. You can call the DescribeRegions operation to query region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The retention method for cross-region backups. Valid value: **1**, which indicates that backups are retained based on a specified retention period.
   * 
   * @example
   * 1
   */
  retentType?: number;
  /**
   * @remarks
   * The retention period of cross-region backups. Valid values: **7** to **1825**. Unit: days.
   * 
   * @example
   * 7
   */
  retention?: number;
  static names(): { [key: string]: string } {
    return {
      backupEnabled: 'BackupEnabled',
      crossBackupRegion: 'CrossBackupRegion',
      crossBackupType: 'CrossBackupType',
      DBInstanceId: 'DBInstanceId',
      logBackupEnabled: 'LogBackupEnabled',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      retentType: 'RetentType',
      retention: 'Retention',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupEnabled: 'string',
      crossBackupRegion: 'string',
      crossBackupType: 'string',
      DBInstanceId: 'string',
      logBackupEnabled: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      retentType: 'number',
      retention: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

