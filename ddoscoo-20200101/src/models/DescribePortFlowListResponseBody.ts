// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePortFlowListResponseBodyPortFlowList extends $dara.Model {
  /**
   * @remarks
   * The attack bandwidth. Unit: bit/s.
   * 
   * @example
   * 0
   */
  attackBps?: number;
  /**
   * @remarks
   * The attack packet forwarding rate. Unit: pps.
   * 
   * @example
   * 0
   */
  attackPps?: number;
  /**
   * @remarks
   * The inbound bandwidth. Unit: bit/s.
   * 
   * @example
   * 2176000
   */
  inBps?: number;
  /**
   * @remarks
   * The inbound packet forwarding rate. Unit: pps.
   * 
   * @example
   * 2934
   */
  inPps?: number;
  /**
   * @remarks
   * The index number of the returned data.
   * 
   * @example
   * 0
   */
  index?: number;
  /**
   * @remarks
   * The outbound bandwidth. Unit: bit/s.
   * 
   * @example
   * 4389
   */
  outBps?: number;
  /**
   * @remarks
   * The outbound packet forwarding rate. Unit: pps.
   * 
   * @example
   * 5
   */
  outPps?: number;
  /**
   * @remarks
   * The source location of the access traffic. Valid values:
   * - **cn**: the Chinese mainland.
   * - **alb-ap-northeast-1-gf-x**: Japan.
   * - **alb-ap-southeast-gf-x**: Singapore.
   * - **alb-cn-hongkong-gf-x**: Hong Kong (China).
   * - **alb-eu-central-1-gf-x**: Germany.
   * - **alb-us-west-1-gf-x**: US West.
   * 
   * > Values other than **cn** are available only for Anti-DDoS Pro and Anti-DDoS Premium (**RegionId** is **ap-southeast-1**).
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The destination bandwidth rate limiting. Unit: bit/s.
   * 
   * @example
   * 0
   */
  slaBpsDropBps?: number;
  /**
   * @remarks
   * The destination bandwidth packet forwarding rate. Unit: pps.
   * 
   * @example
   * 0
   */
  slaBpsDropPps?: number;
  /**
   * @remarks
   * The destination concurrent connections rate limiting. Unit: bit/s.
   * 
   * @example
   * 0
   */
  slaConnDropBps?: number;
  /**
   * @remarks
   * The destination concurrent connections packet forwarding rate. Unit: pps.
   * 
   * @example
   * 0
   */
  slaConnDropPps?: number;
  /**
   * @remarks
   * The destination new connections rate limiting. Unit: bit/s.
   * 
   * @example
   * 0
   */
  slaCpsDropBps?: number;
  /**
   * @remarks
   * The destination new connections packet forwarding rate. Unit: pps.
   * 
   * @example
   * 0
   */
  slaCpsDropPps?: number;
  /**
   * @remarks
   * The destination packets rate limiting. Unit: bit/s.
   * 
   * @example
   * 0
   */
  slaPpsDropBps?: number;
  /**
   * @remarks
   * The destination packets packet forwarding rate. Unit: pps.
   * 
   * @example
   * 0
   */
  slaPpsDropPps?: number;
  /**
   * @remarks
   * The statistics time. The value is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1582992000
   */
  time?: number;
  static names(): { [key: string]: string } {
    return {
      attackBps: 'AttackBps',
      attackPps: 'AttackPps',
      inBps: 'InBps',
      inPps: 'InPps',
      index: 'Index',
      outBps: 'OutBps',
      outPps: 'OutPps',
      region: 'Region',
      slaBpsDropBps: 'SlaBpsDropBps',
      slaBpsDropPps: 'SlaBpsDropPps',
      slaConnDropBps: 'SlaConnDropBps',
      slaConnDropPps: 'SlaConnDropPps',
      slaCpsDropBps: 'SlaCpsDropBps',
      slaCpsDropPps: 'SlaCpsDropPps',
      slaPpsDropBps: 'SlaPpsDropBps',
      slaPpsDropPps: 'SlaPpsDropPps',
      time: 'Time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackBps: 'number',
      attackPps: 'number',
      inBps: 'number',
      inPps: 'number',
      index: 'number',
      outBps: 'number',
      outPps: 'number',
      region: 'string',
      slaBpsDropBps: 'number',
      slaBpsDropPps: 'number',
      slaConnDropBps: 'number',
      slaConnDropPps: 'number',
      slaCpsDropBps: 'number',
      slaCpsDropPps: 'number',
      slaPpsDropBps: 'number',
      slaPpsDropPps: 'number',
      time: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePortFlowListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The traffic data.
   */
  portFlowList?: DescribePortFlowListResponseBodyPortFlowList[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * FFC77501-BDF8-4BC8-9BF5-B295FBC3189B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      portFlowList: 'PortFlowList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      portFlowList: { 'type': 'array', 'itemType': DescribePortFlowListResponseBodyPortFlowList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.portFlowList)) {
      $dara.Model.validateArray(this.portFlowList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

