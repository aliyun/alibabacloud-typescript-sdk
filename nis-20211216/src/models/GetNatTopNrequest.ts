// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNatTopNRequest extends $dara.Model {
  /**
   * @remarks
   * The start timestamp in milliseconds for the metric query. If **EndTime** is not specified, the query returns data at the point in time specified by **BeginTime**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1638239092000
   */
  beginTime?: number;
  /**
   * @remarks
   * The end timestamp in milliseconds for the metric query. The maximum difference between **BeginTime** and **EndTime** cannot exceed 24 hours, which is **86400000** milliseconds.
   * 
   * @example
   * 1638239093000
   */
  endTime?: number;
  /**
   * @remarks
   * The IP address for which to query monitoring metrics. If the Ip parameter is specified, you do not need to specify **TopN** or **OrderBy**.
   * 
   * @example
   * 192.168.156.101
   */
  ip?: string;
  /**
   * @remarks
   * The instance ID of the NAT gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * ngw-sample***
   */
  natGatewayId?: string;
  /**
   * @remarks
   * The metric used to rank the real-time SNAT forwarding data of the NAT gateway. Valid values:
   * -  **InBps**: inbound traffic. Unit: bit/s.
   * -  **OutBps**: outbound traffic. Unit: bit/s.
   * -  **InPps**: inbound packet rate. Unit: packets per second.
   * -  **OutPps**: outbound packet rate. Unit: packets per second.
   * -  **NewSessionPerSecond**: New Connections. Unit: connections per second.
   * -  **ActiveSessionCount**: Concurrent Connections. Unit: connections.
   * 
   * @example
   * InBps
   */
  orderBy?: string;
  /**
   * @remarks
   * The region ID of the NAT gateway instance.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The number of entries to return for the real-time SNAT forwarding data rankings of the NAT gateway. Valid values: **1 to 100**. Default value: **10**.
   * 
   * @example
   * 10
   */
  topN?: number;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      endTime: 'EndTime',
      ip: 'Ip',
      natGatewayId: 'NatGatewayId',
      orderBy: 'OrderBy',
      regionId: 'RegionId',
      topN: 'TopN',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      endTime: 'number',
      ip: 'string',
      natGatewayId: 'string',
      orderBy: 'string',
      regionId: 'string',
      topN: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

