// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosEventAreaRequest extends $dara.Model {
  /**
   * @remarks
   * The event type of the attack event to query. Valid values:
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
   * The attacked IP Address of Anti-DDoS Proxy instance of Anti-DDoS Pro and Anti-DDoS Premium.
   * 
   * This parameter is required.
   * 
   * @example
   * 203.XX.XX.199
   */
  ip?: string;
  /**
   * @remarks
   * The number of data entries to return. Unit: entries.
   * 
   * @example
   * 100
   */
  range?: number;
  /**
   * @remarks
   * The start timestamp of the event to query. Unit: seconds.
   * 
   * > You can call [DescribeDDosAllEventList](https://help.aliyun.com/document_detail/188604.html) to query the start time of all events.
   * 
   * This parameter is required.
   * 
   * @example
   * 1598948471
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      eventType: 'EventType',
      ip: 'Ip',
      range: 'Range',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventType: 'string',
      ip: 'string',
      range: 'number',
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

