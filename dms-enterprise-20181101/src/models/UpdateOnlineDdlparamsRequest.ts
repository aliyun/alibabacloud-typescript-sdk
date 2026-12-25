// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateOnlineDDLParamsRequest extends $dara.Model {
  /**
   * @remarks
   * The cleanup strategy for the original table after table cutover is completed. Valid values:
   * - DROP: Automatically deletes the invalidated original table.
   * - MOVE: Moves the invalidated original table to the test database for manual cleanup.
   * - NOTHING: Retains the invalidated original table in the original database for manual cleanup.
   * 
   * @example
   * DROP
   */
  cleanStrategy?: string;
  /**
   * @remarks
   * The full copy strategy. Valid values:
   * - AUTO: DMS dynamically adjusts the single copy size based on database performance. Do not specify CopyChunkSize at the same time.
   * - RUNNING: Copies data at a specified fixed size. You must specify CopyChunkSize at the same time.
   * 
   * @example
   * RUNNING
   */
  copyChunkMode?: string;
  /**
   * @remarks
   * The number of rows for a single full copy. Pass this parameter as a string of an integer. Valid values: 1 to 60000. Set this parameter only when CopyChunkMode is set to RUNNING, and you must specify this parameter together with CopyChunkMode. A larger number of rows per copy usually shortens the full copy time but has a greater impact on your business.
   * 
   * @example
   * 1000
   */
  copyChunkSize?: string;
  /**
   * @remarks
   * The number of retries when table cutover fails. Pass this parameter as a string of an integer. Valid values: 1 to 30.
   * 
   * @example
   * 3
   */
  cutoverFailRetryTimes?: string;
  /**
   * @remarks
   * The lock timeout period during table cutover, in seconds. Pass this parameter as a string of an integer. Valid values: 1 to 30.
   * 
   * @example
   * 2
   */
  cutoverLockTimeSeconds?: string;
  /**
   * @remarks
   * The end time of the table cutover time window, in the HH:mm:ss format. You must specify this parameter together with CutoverWindowStartTime. The end time must be later than the start time by at least 30 minutes. Cross-day windows are not supported.
   * 
   * @example
   * 13:00:00
   */
  cutoverWindowEndTime?: string;
  /**
   * @remarks
   * The start time of the table cutover time window, in the HH:mm:ss format. You must specify this parameter together with CutoverWindowEndTime. The end time must be later than the start time by at least 30 minutes. Cross-day windows are not supported. After the task meets the cutover conditions, the cutover is performed only within the specified window.
   * 
   * @example
   * 12:00:00
   */
  cutoverWindowStartTime?: string;
  /**
   * @remarks
   * The task details ID of the lock-free structure change SQL statement. Pass this parameter as a numeric string. You can call ListDBTaskSQLJobDetail to obtain this parameter. This parameter is the same as the JobDetailId in GetOnlineDDLProgress.
   * 
   * This parameter is required.
   * 
   * @example
   * 15***
   */
  jobDetailId?: string;
  /**
   * @remarks
   * The DMS tenant ID. You can view the tenant information by clicking the avatar in the upper-right corner of the DMS console. If this parameter is not specified, the default tenant to which the current caller belongs is used.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      cleanStrategy: 'CleanStrategy',
      copyChunkMode: 'CopyChunkMode',
      copyChunkSize: 'CopyChunkSize',
      cutoverFailRetryTimes: 'CutoverFailRetryTimes',
      cutoverLockTimeSeconds: 'CutoverLockTimeSeconds',
      cutoverWindowEndTime: 'CutoverWindowEndTime',
      cutoverWindowStartTime: 'CutoverWindowStartTime',
      jobDetailId: 'JobDetailId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cleanStrategy: 'string',
      copyChunkMode: 'string',
      copyChunkSize: 'string',
      cutoverFailRetryTimes: 'string',
      cutoverLockTimeSeconds: 'string',
      cutoverWindowEndTime: 'string',
      cutoverWindowStartTime: 'string',
      jobDetailId: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

