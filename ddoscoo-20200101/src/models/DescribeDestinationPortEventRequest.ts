// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDestinationPortEventRequest extends $dara.Model {
  /**
   * @remarks
   * The attack event type to query. Valid values:
   * 
   * - **defense**: traffic scrubbing events for volumetric attacks.
   * - **blackhole**: blackhole filtering events for volumetric attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * defense
   */
  eventType?: string;
  /**
   * @remarks
   * The IP address of the attacker.
   * 
   * This parameter is required.
   * 
   * @example
   * 203.107.XX.XX
   */
  ip?: string;
  /**
   * @remarks
   * The number of destination ports to return. The ports are sorted in descending order based on the number of request packets. By default, the top **10** ports are returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  range?: number;
  /**
   * @remarks
   * The service region. Valid values:
   * - **cn**: the Chinese mainland.
   * - **cn-hongkong**: outside the Chinese mainland.
   * 
   * This parameter is required.
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in seconds.
   * 
   * > The time must be on the minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 1720059000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      eventType: 'EventType',
      ip: 'Ip',
      range: 'Range',
      region: 'Region',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventType: 'string',
      ip: 'string',
      range: 'number',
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

