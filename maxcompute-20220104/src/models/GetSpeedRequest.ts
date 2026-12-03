// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSpeedRequest extends $dara.Model {
  /**
   * @remarks
   * The end time for statistics collection. If interval is set to DAY, statistics are collected by date, and the first 10 characters of the value must be in the yyyy-MM-dd format. If interval is set to HOUR, the value must be in the yyyy-MM-ddTHH:mm:ss format, with the date and time separated by the letter T.
   * 
   * This parameter is required.
   * 
   * @example
   * 2025-01-20T00:00:00
   */
  end?: string;
  /**
   * @remarks
   * The statistical granularity. Valid values:
   * - DAY: Collects statistics by day.
   * - HOUR: Collects statistics by hour.
   * Default value: DAY. The value is case-insensitive.
   * 
   * @example
   * DAY
   */
  interval?: string;
  /**
   * @remarks
   * The start time for statistics collection. If interval is set to DAY, statistics are collected by date, and the first 10 characters of the value must be in the yyyy-MM-dd format. If interval is set to HOUR, the value must be in the yyyy-MM-ddTHH:mm:ss format, with the date and time separated by the letter T.
   * 
   * This parameter is required.
   * 
   * @example
   * 2025-01-01T00:00:00
   */
  start?: string;
  static names(): { [key: string]: string } {
    return {
      end: 'end',
      interval: 'interval',
      start: 'start',
    };
  }

  static types(): { [key: string]: any } {
    return {
      end: 'string',
      interval: 'string',
      start: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

