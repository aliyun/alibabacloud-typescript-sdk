// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosAllEventListRequest extends $dara.Model {
  /**
   * @remarks
   * The end of the time range to query. DDoS attack events that occurred before **EndTime** are queried. Specify a UNIX timestamp. Unit: seconds.
   * > EndTime can specify only events within the last three months.
   * 
   * This parameter is required.
   * 
   * @example
   * 1640966399
   */
  endTime?: number;
  /**
   * @remarks
   * The type of DDoS attack event to query. Valid values:
   * 
   * - **web-cc**: web resource exhaustion attack.
   * - **cc**: connection flood attack.
   * - **defense**: volumetric attack (scrubbing event).
   * - **blackhole**: volumetric attack (blackhole filtering event).
   * 
   * You can specify multiple types. Separate them with commas (,).
   * 
   * If you do not set this parameter, attack events of all types are queried.
   * 
   * @example
   * defense
   */
  eventType?: string;
  /**
   * @remarks
   * The IP address of the Anti-DDoS Pro or Anti-DDoS Premium instance to query.
   * 
   * @example
   * 192.168.1.1
   */
  ip?: string;
  /**
   * @remarks
   * The page number to return in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of attack events to return on each page in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The beginning of the time range to query. DDoS attack events that occurred after **StartTime** are queried. Specify a UNIX timestamp. Unit: seconds.
   * > StartTime can specify only events within the last three months.
   * 
   * This parameter is required.
   * 
   * @example
   * 1609430400
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      eventType: 'EventType',
      ip: 'Ip',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      eventType: 'string',
      ip: 'string',
      pageNumber: 'number',
      pageSize: 'number',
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

