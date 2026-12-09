// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHanaBackupPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The backup prefix.
   * 
   * @example
   * DIFF_DATA_BACKUP
   */
  backupPrefix?: string;
  /**
   * @remarks
   * The backup type. Valid values:
   * * COMPLETE: full backup.
   * * INCREMENTAL: incremental backup.
   * * DIFFERENTIAL: differential backup.
   * 
   * This parameter is required.
   * 
   * @example
   * COMPLETE
   */
  backupType?: string;
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-00024vyjj9******v
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * This parameter is required.
   * 
   * @example
   * SYSTEMDB
   */
  databaseName?: string;
  /**
   * @remarks
   * The name of the backup plan.
   * 
   * This parameter is required.
   * 
   * @example
   * plan-20220110-113108
   */
  planName?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmvnf22m7itha
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The backup policy. Valid format: `I|{startTime}|{interval}`. This format specifies that a backup job is executed at an interval of {interval} starting from {startTime}. Missed backup jobs are not compensated. If the previous backup job is not completed, the next backup job is not triggered. For example, `I|1631685600|P1D` specifies that a backup is performed every day starting from 14:00:00 on September 15, 2021.
   * 
   * * startTime: The start time of the backup. The value is a UNIX timestamp in seconds.
   * * interval: The time interval in ISO 8601 format. For example, PT1H specifies an interval of one hour, and P1D specifies an interval of one day.
   * 
   * This parameter is required.
   * 
   * @example
   * I|1602673264|P1D
   */
  schedule?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * This parameter is required.
   * 
   * @example
   * v-0002pcwhdn******wmi
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      backupPrefix: 'BackupPrefix',
      backupType: 'BackupType',
      clusterId: 'ClusterId',
      databaseName: 'DatabaseName',
      planName: 'PlanName',
      resourceGroupId: 'ResourceGroupId',
      schedule: 'Schedule',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupPrefix: 'string',
      backupType: 'string',
      clusterId: 'string',
      databaseName: 'string',
      planName: 'string',
      resourceGroupId: 'string',
      schedule: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

