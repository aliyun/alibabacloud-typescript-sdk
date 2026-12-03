// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeElasticQpsRequest extends $dara.Model {
  /**
   * @remarks
   * The end of the query time range, specified as a UNIX timestamp in seconds.
   * 
   * > The timestamp must be the start of a minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684339200
   */
  endTime?: number;
  /**
   * @remarks
   * The sampling interval, in seconds. The value must be a multiple of 60. The default value is 60.
   * 
   * @example
   * 60
   */
  interval?: string;
  /**
   * @remarks
   * The IP address of the Anti-DDoS instance to query.
   * 
   * @example
   * 203.107.XX.XX
   */
  ip?: string;
  /**
   * @remarks
   * The service region. Valid values:
   * 
   * - **cn**: Chinese mainland.
   * 
   * - **cn-hongkong**: Outside Chinese mainland.
   * 
   * This parameter is required.
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The start of the query time range, specified as a UNIX timestamp in seconds.
   * 
   * > The timestamp must be the start of a minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684252800
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      interval: 'Interval',
      ip: 'Ip',
      region: 'Region',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      interval: 'string',
      ip: 'string',
      region: 'string',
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

