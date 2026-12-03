// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDoSEventsResponseBodyDDoSEvents extends $dara.Model {
  /**
   * @remarks
   * The bandwidth of the attack traffic. Unit: Mbps.
   * 
   * @example
   * 0
   */
  bps?: number;
  /**
   * @remarks
   * The time when the attack ended. This is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1583933330
   */
  endTime?: number;
  /**
   * @remarks
   * The type of the attack event. Valid values:
   * 
   * - **defense**: scrubbing events.
   * 
   * - **blackhole**: blackhole filtering events.
   * 
   * @example
   * blackhole
   */
  eventType?: string;
  /**
   * @remarks
   * The attacked IP address.
   * 
   * @example
   * 203.***.***.132
   */
  ip?: string;
  /**
   * @remarks
   * The attacked port.
   * 
   * @example
   * 80
   */
  port?: string;
  /**
   * @remarks
   * The packet forwarding rate of the attack traffic. Unit: pps.
   * 
   * @example
   * 0
   */
  pps?: number;
  /**
   * @remarks
   * The source location of the attack. Valid values:
   * 
   * - **cn**: the Chinese mainland.
   * 
   * - **alb-ap-northeast-1-gf-x**: Japan.
   * 
   * - **alb-ap-southeast-gf-x**: Singapore.
   * 
   * - **alb-cn-hongkong-gf-x**: Hong Kong (China).
   * 
   * - **alb-eu-central-1-gf-x**: Germany.
   * 
   * - **alb-us-west-1-gf-x**: US (West).
   * 
   * > Values other than **cn** are available only for the Anti-DDoS Premium service, for which the **RegionId** is **ap-southeast-1**.
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The time when the attack started. This is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1583933277
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      bps: 'Bps',
      endTime: 'EndTime',
      eventType: 'EventType',
      ip: 'Ip',
      port: 'Port',
      pps: 'Pps',
      region: 'Region',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bps: 'number',
      endTime: 'number',
      eventType: 'string',
      ip: 'string',
      port: 'string',
      pps: 'number',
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

export class DescribeDDoSEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * A list of DDoS attack events.
   */
  DDoSEvents?: DescribeDDoSEventsResponseBodyDDoSEvents[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0CA72AF5-1795-4350-8C77-50A448A2F334
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of attack events.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      DDoSEvents: 'DDoSEvents',
      requestId: 'RequestId',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DDoSEvents: { 'type': 'array', 'itemType': DescribeDDoSEventsResponseBodyDDoSEvents },
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.DDoSEvents)) {
      $dara.Model.validateArray(this.DDoSEvents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

