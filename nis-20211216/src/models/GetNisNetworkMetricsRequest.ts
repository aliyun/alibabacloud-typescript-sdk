// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNisNetworkMetricsRequestDimensions extends $dara.Model {
  /**
   * @remarks
   * The name of the filter condition.
   * 
   * @example
   * instanceId
   */
  name?: string;
  /**
   * @remarks
   * The value of the filter condition.
   * 
   * @example
   * eip-sample*
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetNisNetworkMetricsRequest extends $dara.Model {
  /**
   * @remarks
   * Explicitly passes the member account IDs.
   */
  accountIds?: string[];
  /**
   * @remarks
   * The start time in **ms**, in the **UNIX** timestamp format. If not specified, the last 1 hour is queried by default. The earliest start time can be 7 days ago.
   * 
   * @example
   * 1638239092000
   */
  beginTime?: number;
  /**
   * @remarks
   * The metric query parameter set for specific services. For metric descriptions in each scenario, see [GetNisNetworkMetrics](https://help.aliyun.com/document_detail/2833348.html).
   * 
   * This parameter is required.
   * 
   * @example
   * [{"name":"ResourceId","value":"vbr-uf6axy35jnyxbzenr6ai0"},{"name":"Direction","value":"out"}]
   */
  dimensions?: GetNisNetworkMetricsRequestDimensions[];
  /**
   * @remarks
   * The end time in **ms**, in the **UNIX** timestamp format. If not specified, the last 1 hour is queried by default. If only BeginTime is specified, the 1 hour after BeginTime is queried. The end time can be at most 24 hours after the start time.
   * 
   * @example
   * 1684373700099
   */
  endTime?: number;
  /**
   * @remarks
   * The metric name. Valid values:
   * 
   * -   bps: bits per second.
   * -   pps: packets per second.
   * -   rtt: the round-trip time (RTT) when a TCP connection is established.
   * -   RetransmitRate: the retransmission rate.
   * -   RatelimitDropPps: the rate of packets dropped due to throttling.
   * -   ActiveSessionCount: the number of concurrent sessions.
   * -   NewSessionPerSecond: the number of new sessions per second.
   * -   BandwidthUtilization: the bandwidth utilization.
   * -   passRate: the inspection pass rate.
   * > If no RTT data is available within the selected time range, it is because the connection is a persistent connection and the initial connection establishment was not triggered during this period.
   * 
   * This parameter is required.
   * 
   * @example
   * bps
   */
  metricName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shenzhen
   */
  regionNo?: string;
  /**
   * @remarks
   * The type of Alibaba Cloud network resource used for traffic forwarding. Valid values:
   * 
   * - AccessInternetIpV4: all Alibaba Cloud public IPv4 addresses.
   * - AccessInternetIpV4Limited: all Alibaba Cloud public IPv4 addresses subject to region-based throttling.
   * - ElasticIP: Elastic IP addresses (EIPs) (IPv4).
   * - PublicIpEcs: static public IP addresses assigned to ECS instances (IPv4).
   * - PublicIpClb: static public IP addresses assigned to CLB instances (IPv4).
   * - NAT: Internet access traffic through SNAT.
   * - TR: traffic flowing through Cloud Enterprise Network (CEN) transit routers.
   * - TRAttachment: traffic flowing through CEN network instances, including intra-region and inter-region connections. Intra-region connections have both inbound and outbound directions, while inter-region connections have only the outbound direction.
   * - VBR: traffic flowing through virtual border routers (VBRs).
   * - GA: traffic flowing through Global Accelerator (GA).
   * - IntranetProbing: internal network quality probing data.
   * - NisInspectionHistoryReportScore: inspection history scores.
   * 
   * This parameter is required.
   * 
   * @example
   * IntranetProbing
   */
  resourceType?: string;
  /**
   * @remarks
   * The sorting method. Default value: TimestampAscending. Valid values:
   * 
   * - TimestampAscending: sorts in ascending order of time.
   * - TimestampDescending: sorts in descending order of time.
   * 
   * @example
   * TimestampAscending
   */
  scanBy?: string;
  /**
   * @remarks
   * The data aggregation granularity in minutes. If not specified, it is automatically selected based on the query time span: 5 minutes for a query time span of less than 1 hour, 1 hour for a query time span of 1 hour to 5 days, and 1 day for a query time span of more than 5 days.
   * 
   * @example
   * 5
   */
  stepMinutes?: number;
  /**
   * @remarks
   * Specifies whether to use the multi-account access mode. This parameter is reserved and not supported.
   * 
   * @example
   * false
   */
  useCrossAccount?: boolean;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      beginTime: 'BeginTime',
      dimensions: 'Dimensions',
      endTime: 'EndTime',
      metricName: 'MetricName',
      regionNo: 'RegionNo',
      resourceType: 'ResourceType',
      scanBy: 'ScanBy',
      stepMinutes: 'StepMinutes',
      useCrossAccount: 'UseCrossAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: { 'type': 'array', 'itemType': 'string' },
      beginTime: 'number',
      dimensions: { 'type': 'array', 'itemType': GetNisNetworkMetricsRequestDimensions },
      endTime: 'number',
      metricName: 'string',
      regionNo: 'string',
      resourceType: 'string',
      scanBy: 'string',
      stepMinutes: 'number',
      useCrossAccount: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.accountIds)) {
      $dara.Model.validateArray(this.accountIds);
    }
    if(Array.isArray(this.dimensions)) {
      $dara.Model.validateArray(this.dimensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

