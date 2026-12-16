// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddOrUpdateAutoFixConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the configuration applies to all assets. Valid values:
   * - **0**: no. The configuration applies only to the assets specified by Uuids.
   * - **1**: yes.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  allUuid?: number;
  /**
   * @remarks
   * The idempotency parameter.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the automatic fix configuration.
   * 
   * @example
   * 12345
   */
  configId?: string;
  /**
   * @remarks
   * Specifies whether the automatic fix configuration is enabled. Valid values:
   * - **0**: disabled
   * - **1**: enabled
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  enable?: number;
  /**
   * @remarks
   * The priority levels of the vulnerabilities to be fixed. Separate multiple levels with commas (,). Valid values:
   * - **asap**: high
   * - **later**: medium
   * - **nntf**: low
   * 
   * @example
   * asap,later,nntf
   */
  necessity?: string;
  /**
   * @remarks
   * Specifies whether to create a snapshot before the fix. Valid values:
   * - **0**: no
   * - **1**: yes
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  needSnapshot?: number;
  /**
   * @remarks
   * The unit of the fix cycle. Valid values:
   * - **day**: days
   * - **week**: weeks
   * Default value: day.
   * 
   * @example
   * day
   */
  periodUnit?: string;
  /**
   * @remarks
   * The list of vulnerability rules for automatic fixes. The value is a JSON string. Array elements include type (vulnerability type) and name (vulnerability name).
   * 
   * @example
   * [{"type":"cve","name":"anolisos:8.4:ANSA-2022:0001"}]
   */
  rules?: string;
  /**
   * @remarks
   * The name of the snapshot to be created when the fix operation is executed.
   * 
   * @example
   * sas_fix_2024-12-04
   */
  snapshotName?: string;
  /**
   * @remarks
   * The retention period in days for the snapshot created before the fix.
   * 
   * @example
   * 7
   */
  snapshotTime?: number;
  /**
   * @remarks
   * The start time of the automatic fix task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1657244824669
   */
  startTime?: number;
  /**
   * @remarks
   * The end hour of the daily execution window for the fix task. Valid values: 0 to 24. Default value: 24.
   * 
   * @example
   * 24
   */
  targetEndTime?: number;
  /**
   * @remarks
   * The start hour of the daily execution window for the fix task. Valid values: 0 to 24. Default value: 0.
   * 
   * @example
   * 0
   */
  targetStartTime?: number;
  /**
   * @remarks
   * The type of the automatic fix task. Valid values:
   * - **cron**: periodic task
   * - **once**: one-time task
   * 
   * @example
   * cron
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      allUuid: 'AllUuid',
      clientToken: 'ClientToken',
      configId: 'ConfigId',
      enable: 'Enable',
      necessity: 'Necessity',
      needSnapshot: 'NeedSnapshot',
      periodUnit: 'PeriodUnit',
      rules: 'Rules',
      snapshotName: 'SnapshotName',
      snapshotTime: 'SnapshotTime',
      startTime: 'StartTime',
      targetEndTime: 'TargetEndTime',
      targetStartTime: 'TargetStartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allUuid: 'number',
      clientToken: 'string',
      configId: 'string',
      enable: 'number',
      necessity: 'string',
      needSnapshot: 'number',
      periodUnit: 'string',
      rules: 'string',
      snapshotName: 'string',
      snapshotTime: 'number',
      startTime: 'number',
      targetEndTime: 'number',
      targetStartTime: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

