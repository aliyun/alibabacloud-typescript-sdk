// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateHanaBackupPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The backup prefix.
   * 
   * @example
   * COMPLETE_DATA_BACKUP
   */
  backupPrefix?: string;
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-0005dhe******f38
   */
  clusterId?: string;
  /**
   * @remarks
   * The ID of the backup plan.
   * 
   * This parameter is required.
   * 
   * @example
   * pl-000br3cm4dqvmtph7cul
   */
  planId?: string;
  /**
   * @remarks
   * The name of the backup plan.
   * 
   * @example
   * plan-20211109-162411
   */
  planName?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmze36euddwjq
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The backup policy. Valid format: `I|{startTime}|{interval}`. This format specifies that a backup job is executed at an interval of {interval} starting from {startTime}. Missed backup jobs are not compensated. If the previous backup job is not completed, the next backup job is not triggered. For example, `I|1631685600|P1D` specifies that a backup is performed every day starting from 14:00:00 on September 15, 2021.
   * 
   * * startTime: the start time of the backup. The value is a UNIX timestamp in seconds.
   * * interval: the ISO 8601 time interval. For example, PT1H specifies an interval of one hour, and P1D specifies an interval of one day.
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
   * v-0000rcw******5c6
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      backupPrefix: 'BackupPrefix',
      clusterId: 'ClusterId',
      planId: 'PlanId',
      planName: 'PlanName',
      resourceGroupId: 'ResourceGroupId',
      schedule: 'Schedule',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupPrefix: 'string',
      clusterId: 'string',
      planId: 'string',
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

