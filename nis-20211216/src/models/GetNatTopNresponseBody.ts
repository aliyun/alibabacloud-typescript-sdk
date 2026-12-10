// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNatTopNResponseBodyNatGatewayTopN extends $dara.Model {
  /**
   * @remarks
   * The number of Concurrent Connections.
   * 
   * @example
   * 8
   */
  activeSessionCount?: number;
  /**
   * @remarks
   * The inbound traffic. Unit: bit/s.
   * 
   * @example
   * 100
   */
  inBps?: number;
  /**
   * @remarks
   * A reserved field. Not currently in use.
   * 
   * @example
   * 10
   */
  inFlowPerMinute?: number;
  /**
   * @remarks
   * The inbound packet rate. Unit: packets per second.
   * 
   * @example
   * 10
   */
  inPps?: number;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 192.168.156.101
   */
  ip?: string;
  /**
   * @remarks
   * The number of New Connections. Unit: connections per second.
   * 
   * @example
   * 2
   */
  newSessionPerSecond?: number;
  /**
   * @remarks
   * The outbound traffic. Unit: bit/s.
   * 
   * @example
   * 200
   */
  outBps?: number;
  /**
   * @remarks
   * A reserved field. Not currently in use.
   * 
   * @example
   * 10
   */
  outFlowPerMinute?: number;
  /**
   * @remarks
   * The outbound packet rate. Unit: packets per second.
   * 
   * @example
   * 20
   */
  outPps?: number;
  static names(): { [key: string]: string } {
    return {
      activeSessionCount: 'ActiveSessionCount',
      inBps: 'InBps',
      inFlowPerMinute: 'InFlowPerMinute',
      inPps: 'InPps',
      ip: 'Ip',
      newSessionPerSecond: 'NewSessionPerSecond',
      outBps: 'OutBps',
      outFlowPerMinute: 'OutFlowPerMinute',
      outPps: 'OutPps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeSessionCount: 'number',
      inBps: 'number',
      inFlowPerMinute: 'number',
      inPps: 'number',
      ip: 'string',
      newSessionPerSecond: 'number',
      outBps: 'number',
      outFlowPerMinute: 'number',
      outPps: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetNatTopNResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the Network Intelligence Service (NIS) feature is enabled. If the feature is not enabled, NatGatewayTopN returns empty.
   * - **true**: Enabled.
   * - **false**: Not enabled.
   * 
   * @example
   * true
   */
  isTopNOpen?: boolean;
  /**
   * @remarks
   * The array of real-time SNAT forwarding data rankings for the NAT gateway.
   */
  natGatewayTopN?: GetNatTopNResponseBodyNatGatewayTopN[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 77C512B5-12f3-f892-BD94-88A98271C1A0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      isTopNOpen: 'IsTopNOpen',
      natGatewayTopN: 'NatGatewayTopN',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isTopNOpen: 'boolean',
      natGatewayTopN: { 'type': 'array', 'itemType': GetNatTopNResponseBodyNatGatewayTopN },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.natGatewayTopN)) {
      $dara.Model.validateArray(this.natGatewayTopN);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

