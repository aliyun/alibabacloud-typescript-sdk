// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNisTrafficMetricsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The start timestamp in milliseconds. If not specified, the default query range is the last 1 hour.
   * 
   * This parameter is required.
   * 
   * @example
   * 1638239092000
   */
  beginTime?: number;
  /**
   * @remarks
   * The direction of network traffic based on Alibaba Cloud resources. Valid values:
   * 
   * - In: The inbound traffic direction to the target resource.
   * - Out: The outbound traffic direction from the target resource.
   * 
   * This parameter is required.
   * 
   * @example
   * In
   */
  direction?: string;
  /**
   * @remarks
   * The end timestamp in milliseconds. If not specified, the default query range is the last 1 hour. If only BeginTime is specified, the query range is 1 hour after BeginTime.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684373700099
   */
  endTime?: number;
  /**
   * @remarks
   * Specifies the filter conditions for traffic to perform focused network traffic analysis.
   */
  filterShrink?: string;
  /**
   * @remarks
   * The maximum number of results to return. In VPC scenarios, this parameter specifies the paging size. In transit router and Internet Shared Bandwidth scenarios, this parameter specifies the SQL query limit. If not specified, the backend Settings default to 1440.
   * 
   * @example
   * 1440
   */
  maxResults?: number;
  /**
   * @remarks
   * The metric name.
   * Common parameters supported in network traffic analysis scenarios:
   * - bps: Bits per second.
   * - pps: Packets per second.
   * Parameters specific to the Internet scenario:
   * - rtt: The round-trip time when a TCP protocol connection is established.
   * - RetransmitRate: The retransmission rate.
   * Parameters specific to the area-level bandwidth scenario:
   * - RatelimitDropPps: The packet loss rate due to throttling.
   * - BandwidthUtilization: The bandwidth utilization.
   * Parameters specific to the NAT scenario:
   * - ActiveSessionCount: The number of concurrent sessions.
   * - NewSessionPerSecond: The number of new sessions per second.
   * 
   * This parameter is required.
   * 
   * @example
   * BandwidthUtilization
   */
  metricName?: string;
  /**
   * @remarks
   * The token for the next query. You do not need to specify this parameter for the first query or when no next query is required. If a next query is required, set this parameter to the NextToken value returned by the previous API invoke. This parameter is valid only in VPC scenarios and is not used in transit router and Internet Shared Bandwidth scenarios.
   * 
   * @example
   * f7zUd3gArYj/xjPttJo5L5dK0R+gSbfHElLqi8C2IPWMQxtV8XckOg5lk7F2bhC+
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionNo?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - TimestampAscending: Sorts in ascending order of time.
   * - TimestampDescending: Sorts in descending order of time.
   * 
   * @example
   * TimestampAscending
   */
  scanBy?: string;
  /**
   * @remarks
   * The time series data aggregation step, in minutes. The final query granularity takes the larger value between StepMinutes and the underlying storage granularity. The number of data points calculated as (EndTime-BeginTime)/StepMinutes cannot exceed 1440.
   * 
   * @example
   * 10
   */
  stepMinutes?: number;
  /**
   * @remarks
   * The storage bucket precision property.
   * 
   * The storage bucket precision is used to query a specified storage aggregation epoch. It supports high precision (such as 1 minute) or long epoch (such as 1 day) precision. The specific precision is determined by the network traffic analysis sampling interval of high-precision traffic statistics or long-epoch traffic statistics when creating or editing a network traffic analysis analyzer.
   * 
   * - The storage precisions supported by the tuples corresponding to the network traffic analysis analyzer are:
   *   - `1`: In minutes (1 minute).
   *   - `10`: In minutes (10 minutes).
   *   - `60`: In minutes (60 minutes, or 1 hour).
   *   - `1440`: In minutes (1440 minutes, or 1 day).
   * 
   * - The storage bucket precision can be active for two typical purposes:
   *   - High-precision traffic statistics: such as 1-minute, 10-minute, or 60-minute aggregation.
   *   - Long-epoch traffic statistics: such as 1440-minute (1-day) aggregation.
   * 
   * - Pass a value for this field during a query to specify the storage aggregation epoch to query. For example:
   *   - Pass `10`: Queries short-epoch data with a 10-minute aggregation granularity.
   *   - Pass `1440`: Queries long-epoch data with a 1-day aggregation granularity.
   * 
   * @example
   * 10
   */
  storageInterval?: number;
  /**
   * @remarks
   * The ID of the network traffic analysis analyzer.
   * 
   * This parameter is required.
   * 
   * @example
   * nta-e093cb80c7c047afbd1d
   */
  trafficAnalyzerId?: string;
  /**
   * @remarks
   * The supported analysis scenarios: 
   * 
   * - All VPC flow log analysis
   * - Internet VPC flow log analysis
   * - All transit router flow log analysis
   * - Internet Shared Bandwidth metric analysis
   * 
   * This parameter is required.
   * 
   * @example
   * VpcFlowLogAll
   */
  trafficScenario?: string;
  /**
   * @remarks
   * The traffic storage aggregation dimension.
   * 
   * Based on the TrafficScenario:
   * 
   * - VpcFlowLogAll/VpcFlowLog: Required. Used to specify a specific storage aggregation view for querying, which corresponds to the storage aggregation property configured in the network traffic analysis analyzer.
   * 
   * - TRFlowLog/CbwpMetric: Optional. Adapts automatically based on the storage aggregation property of the network traffic analysis analyzer.
   * 
   * @example
   * Tuple2
   */
  tupleDimension?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      direction: 'Direction',
      endTime: 'EndTime',
      filterShrink: 'Filter',
      maxResults: 'MaxResults',
      metricName: 'MetricName',
      nextToken: 'NextToken',
      regionNo: 'RegionNo',
      scanBy: 'ScanBy',
      stepMinutes: 'StepMinutes',
      storageInterval: 'StorageInterval',
      trafficAnalyzerId: 'TrafficAnalyzerId',
      trafficScenario: 'TrafficScenario',
      tupleDimension: 'TupleDimension',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      direction: 'string',
      endTime: 'number',
      filterShrink: 'string',
      maxResults: 'number',
      metricName: 'string',
      nextToken: 'string',
      regionNo: 'string',
      scanBy: 'string',
      stepMinutes: 'number',
      storageInterval: 'number',
      trafficAnalyzerId: 'string',
      trafficScenario: 'string',
      tupleDimension: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

