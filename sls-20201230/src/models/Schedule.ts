// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Schedule extends $dara.Model {
  /**
   * @remarks
   * The cron expression when the scheduling type is Cron.
   * 
   * @example
   * 0/5 * * * *
   */
  cronExpression?: string;
  /**
   * @remarks
   * The delayed execution time for scheduled tasks, in seconds.
   * 
   * @example
   * 4
   */
  delay?: number;
  /**
   * @remarks
   * The fixed interval when the scheduling type is FixedRate.
   * 
   * @example
   * 60s
   */
  interval?: string;
  /**
   * @remarks
   * Specifies whether the scheduled task is executed immediately.
   * 
   * @example
   * false
   */
  runImmediately?: boolean;
  /**
   * @remarks
   * The time zone of the cron expression. Default value: empty, which indicates UTC+8.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The scheduling type. Valid values: FixedRate and Cron.
   * 
   * This parameter is required.
   * 
   * @example
   * FixedRate
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      cronExpression: 'cronExpression',
      delay: 'delay',
      interval: 'interval',
      runImmediately: 'runImmediately',
      timeZone: 'timeZone',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronExpression: 'string',
      delay: 'number',
      interval: 'string',
      runImmediately: 'boolean',
      timeZone: 'string',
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

