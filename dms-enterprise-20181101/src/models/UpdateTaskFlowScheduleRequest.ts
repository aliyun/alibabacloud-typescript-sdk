// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskFlowScheduleRequest extends $dara.Model {
  /**
   * @remarks
   * The start time of timed scheduling. The task flow is not scheduled before this point in time.
   * 
   * @example
   * CronBeginDate_test
   */
  cronBeginDate?: string;
  /**
   * @remarks
   * The end time of timed scheduling. The task flow is not scheduled after this point in time.
   * 
   * @example
   * CronEndDate_test
   */
  cronEndDate?: string;
  /**
   * @remarks
   * The cron expression for timed scheduling.
   * 
   * @example
   * CronStr_test
   */
  cronStr?: string;
  /**
   * @remarks
   * The scheduling cycle type. Valid values:
   * - **HOUR**: hourly scheduling
   * - **DAY**: daily scheduling
   * - **WEEK**: weekly scheduling
   * - **MONTH**: monthly scheduling
   * 
   * @example
   * HOUR
   */
  cronType?: string;
  /**
   * @remarks
   * The task flow ID, which is the unique identifier of the task flow.
   * 
   * This parameter is required.
   * 
   * @example
   * 7***
   */
  dagId?: number;
  /**
   * @remarks
   * The event scheduling configuration in JSON string format.
   * 
   * This parameter is required.
   * 
   * @example
   * ScheduleParam_test
   */
  scheduleParam?: string;
  /**
   * @remarks
   * Specifies whether to enable scheduling.
   * 
   * - **true**
   * - **false**
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  scheduleSwitch?: boolean;
  /**
   * @remarks
   * The tenant ID.
   * > Move the pointer over the profile picture in the upper-right corner of the console to view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The time zone setting. Default value: Asia/Shanghai (UTC+8).
   * 
   * @example
   * Asia/Shanghai
   */
  timeZoneId?: string;
  /**
   * @remarks
   * The trigger type. Valid values:
   * - **Cron**: timed scheduling
   * - **Event**: event-triggered
   * 
   * This parameter is required.
   * 
   * @example
   * Event
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      cronBeginDate: 'CronBeginDate',
      cronEndDate: 'CronEndDate',
      cronStr: 'CronStr',
      cronType: 'CronType',
      dagId: 'DagId',
      scheduleParam: 'ScheduleParam',
      scheduleSwitch: 'ScheduleSwitch',
      tid: 'Tid',
      timeZoneId: 'TimeZoneId',
      triggerType: 'TriggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronBeginDate: 'string',
      cronEndDate: 'string',
      cronStr: 'string',
      cronType: 'string',
      dagId: 'number',
      scheduleParam: 'string',
      scheduleSwitch: 'boolean',
      tid: 'number',
      timeZoneId: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

