// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TimeTrigger extends $dara.Model {
  /**
   * @remarks
   * The end timestamp. Unit: milliseconds.
   * 
   * @example
   * 1639714800000
   */
  endTime?: number;
  /**
   * @remarks
   * The period of time during which the system retries after a scheduled task fails to be triggered. Unit: seconds. Valid values: 0 to 3600.
   * 
   * @example
   * 600
   */
  launchExpirationTime?: number;
  /**
   * @remarks
   * The time when the scaling rule is executed. This parameter is required. The value is a string in the HH:MM format.
   * 
   * This parameter is required.
   * 
   * @example
   * 17:30
   */
  launchTime?: string;
  /**
   * @remarks
   * The execution type of the time-based rule. Valid values:
   * - DAILY: repeats daily.
   * - WEEKLY: repeats weekly.
   * - MONTHLY: repeats monthly.
   * 
   * @example
   * WEEKLY
   */
  recurrenceType?: string;
  /**
   * @remarks
   * The recurrence value of the scheduled task. The specific value depends on the RecurrenceType setting.
   * - If RecurrenceType is set to DAILY, you can specify only one value. Valid values: 1 to 31.
   * - If RecurrenceType is set to WEEKLY, you can specify multiple values separated by commas (,). MON, TUE, WED, THU, FRI, SAT, and SUN represent Monday through Sunday. For example, MON,FRI,SUN represents Monday, Friday, and Sunday.
   * - If RecurrenceType is set to MONTHLY, the format is A-B or A,B. Valid values of A and B: 1 to 31. If you use the A-B format, B must be greater than A.
   * 
   * @example
   * MON,FRI,SUN
   */
  recurrenceValue?: string;
  /**
   * @remarks
   * The start timestamp. This parameter is required. Unit: milliseconds.
   * 
   * @example
   * 1639714800000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      launchExpirationTime: 'LaunchExpirationTime',
      launchTime: 'LaunchTime',
      recurrenceType: 'RecurrenceType',
      recurrenceValue: 'RecurrenceValue',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      launchExpirationTime: 'number',
      launchTime: 'string',
      recurrenceType: 'string',
      recurrenceValue: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

