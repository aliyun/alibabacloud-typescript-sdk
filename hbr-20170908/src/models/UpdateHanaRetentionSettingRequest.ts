// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateHanaRetentionSettingRequest extends $dara.Model {
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-00024vyjj******srrq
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
   * Specifies whether backups are permanently retained.
   * 
   * - true: Backups are permanently retained.
   * - false: Backups are not permanently retained and are retained for the number of days specified by RetentionDays.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  disabled?: boolean;
  /**
   * @remarks
   * The number of days for which backups are retained. If Disabled is set to false, backups are retained for the number of days specified by this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 90
   */
  retentionDays?: number;
  /**
   * @remarks
   * The policy for updating the retention period. Valid format: `I|{startTime}|{interval}`. This indicates that the retention period is updated at an interval of {interval} starting from {startTime}.
   * 
   * - startTime: the start time of the backup, which is a UNIX timestamp in seconds.
   * - interval: the ISO 8601 time interval. For example, PT1H indicates an interval of one hour, and P1D indicates an interval of one day.
   * 
   * This parameter is required.
   * 
   * @example
   * I|0|P1D
   */
  schedule?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * This parameter is required.
   * 
   * @example
   * v-000fb0v2ly******k6
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      databaseName: 'DatabaseName',
      disabled: 'Disabled',
      retentionDays: 'RetentionDays',
      schedule: 'Schedule',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      databaseName: 'string',
      disabled: 'boolean',
      retentionDays: 'number',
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

