// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeHanaRetentionSettingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * @example
   * cl-0003jyv******fsku5m
   */
  clusterId?: string;
  /**
   * @remarks
   * The return code. A value of 200 indicates that the request is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * Q01
   */
  databaseName?: string;
  /**
   * @remarks
   * Indicates whether backups are permanently retained. Valid values:
   * 
   * - true: Backups are permanently retained.
   * - false: Backups are not permanently retained and are retained for the number of days specified by RetentionDays.
   * 
   * @example
   * false
   */
  disabled?: boolean;
  /**
   * @remarks
   * The returned message. If the request is successful, successful is returned. If the request fails, an error message is returned.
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
   * 280DD872-EE25-52E8-9CB4-491067173DD0
   */
  requestId?: string;
  /**
   * @remarks
   * The number of days for which backups are retained. If Disabled is set to false, backups are retained for the number of days specified by this parameter.
   * 
   * @example
   * 3650
   */
  retentionDays?: number;
  /**
   * @remarks
   * The policy for updating the retention period. Valid format: `I|{startTime}|{interval}`, which indicates that the retention period is updated at an interval of {interval} starting from {startTime}.
   * 
   * - startTime: the start time of the backup. The value is a UNIX timestamp. Unit: seconds.
   * - interval: the ISO 8601 time interval. For example, PT1H indicates an interval of one hour, and P1D indicates an interval of one day.
   * 
   * @example
   * I|0|P1D
   */
  schedule?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * @example
   * v-0006wkn7******zkn
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      code: 'Code',
      databaseName: 'DatabaseName',
      disabled: 'Disabled',
      message: 'Message',
      requestId: 'RequestId',
      retentionDays: 'RetentionDays',
      schedule: 'Schedule',
      success: 'Success',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      code: 'string',
      databaseName: 'string',
      disabled: 'boolean',
      message: 'string',
      requestId: 'string',
      retentionDays: 'number',
      schedule: 'string',
      success: 'boolean',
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

