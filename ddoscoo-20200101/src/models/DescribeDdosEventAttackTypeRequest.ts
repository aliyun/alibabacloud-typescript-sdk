// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosEventAttackTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the attack event to query. Valid values:
   * 
   * - **defense**: volumetric attack scrubbing events.
   * - **blackhole**: volumetric attack blackhole filtering events.
   * 
   * This parameter is required.
   * 
   * @example
   * defense
   */
  eventType?: string;
  /**
   * @remarks
   * The attacked IP Address of Anti-DDoS Proxy instance.
   * 
   * This parameter is required.
   * 
   * @example
   * 203.***.***.199
   */
  ip?: string;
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
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventType: 'string',
      ip: 'string',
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

