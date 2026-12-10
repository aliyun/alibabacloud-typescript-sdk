// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNisTrafficMetricsRequestFilter extends $dara.Model {
  /**
   * @remarks
   * Based on the TupleDimension and TrafficScenario fields, the supported filter condition label keys are as follows:
   * 
   * - `TrafficScenario = VpcFlowLogAll` / `VpcFlowLogInternet` (VPC flow log scenarios):
   * 
   *   - When `TupleDimension` is 1-tuple, the following keys are supported:
   *     - `FlowAction`: The action type executed on the traffic after it matches the corresponding rule or policy. Required. Single value only.
   *     - `VpcId`: The VPC ID. Multiple values allowed.
   *     - `VSwitchId`: The vSwitch ID. Multiple values allowed.
   *     - `NetworkInterfaceId`: The network interface controller (NIC) ID. Multiple values allowed.
   *     - `EcsId`: The ECS instance ID. Multiple values allowed.
   *     - `CloudIp`: The cloud IP address. Multiple values allowed.
   * 
   *   - When `TupleDimension` is 2-tuple, the following keys are supported:
   *     - `FlowAction`: The action type executed on the traffic after it matches the corresponding rule or policy. Required. Single value only.
   *     - `VpcId`: The VPC ID. Multiple values allowed.
   *     - `VSwitchId`: The vSwitch ID. Multiple values allowed.
   *     - `NetworkInterfaceId`: The network interface controller (NIC) ID. Multiple values allowed.
   *     - `EcsId`: The ECS instance ID. Multiple values allowed.
   *     - `SourceIp`: The source IP address. Multiple values allowed.
   *     - `DestinationIp`: The destination IP address. Multiple values allowed.
   *     - `TrafficPath`: The traffic path. Multiple values allowed.
   * 
   *   - When `TupleDimension` is 5-tuple, the following keys are supported:
   *     - `FlowAction`: The action type executed on the traffic after it matches the corresponding rule or policy. Required. Single value only.
   *     - `VpcId`: The VPC ID. Multiple values allowed.
   *     - `VSwitchId`: The vSwitch ID. Multiple values allowed.
   *     - `NetworkInterfaceId`: The network interface controller (NIC) ID. Multiple values allowed.
   *     - `EcsId`: The ECS instance ID. Multiple values allowed.
   *     - `SourceIp`: The source IP address.
   *     - `DestinationIp`: The destination IP address.
   *     - `TrafficPath`: The traffic path. Multiple values allowed.
   *     - `SourcePort`: The source port. Multiple values allowed.
   *     - `DestinationPort`: The destination port. Multiple values allowed.
   *     - `Protocol`: The network protocol. Multiple values allowed.
   * 
   *   - In the VPC Internet scenario (`TrafficScenario = VpcFlowLogInternet`), when filtering by the Internet location, the following additional keys are supported:
   *     - `ClientCountry`: Filters the network traffic analysis scope by country. Multiple values allowed.
   *     - `ClientCity`: Filters the network traffic analysis scope by city. Multiple values allowed.
   *     - `ClientAsn`: Filters the network traffic analysis scope by ASN. Multiple values allowed.
   *     - `ClientIsp`: Filters the network traffic analysis scope by client ISP. Multiple values allowed.
   * 
   *   - In VPC scenarios, filtering by traffic metrics is supported:
   *     - `MinBytes`: The minimum traffic volume for sorting, in bytes. Single value only.
   *     - `MaxBytes`: The maximum traffic volume for sorting, in bytes. Single value only.
   *     - `MinRoundTripTime`: The minimum RTT for sorting, in milliseconds. Single value only.
   *     - `MaxRoundTripTime`: The maximum RTT for sorting, in milliseconds. Single value only.
   *     - `MinPackages`: The minimum number of packets for sorting. Single value only.
   *     - `MaxPackages`: The maximum number of packets for sorting. Single value only.
   * 
   * ---
   * 
   * - `TrafficScenario = TRFlowlog` (Transit router flow log scenario):
   * 
   *   - When querying 2-tuple or adaptively using 2-tuple, the following keys are supported:
   *     - `TransitRouterAttachmentId`: The network instance connection ID. Required. Single value only.
   *     - `TransitRouterPairAttachmentId`: The peer transit router connection ID. Multiple values allowed.
   *     - `TransitRouterId`: The transit router instance ID. Multiple values allowed.
   *     - `SourceIp`: The source IP address. Single value only when Operator is like. Multiple values allowed otherwise.
   *     - `DestinationIp`: The destination IP address. Single value only when Operator is like. Multiple values allowed otherwise.
   *     - `Dscp`: The differentiated services code point. Multiple values allowed.
   * 
   *   - When querying 5-tuple or adaptively using 5-tuple, the following additional keys are supported on top of the 2-tuple keys:
   *     - `Protocol`: The network protocol. Multiple values allowed.
   *     - `SourcePort`: The source port. Multiple values allowed.
   *     - `DestinationPort`: The destination port. Multiple values allowed.
   * 
   *   - In `non-transit router cross-region scenarios`, the following additional keys are supported:
   *     - `TransitRouterSourceResourceId`: The source network instance ID. Multiple values allowed.
   *     - `TransitRouterDestinationResourceId`: The destination network instance ID. Multiple values allowed.
   * 
   *   - In `VPC connection traffic scenarios`, the following additional keys are supported:
   *     - `TransitRouterSourceNetworkInterface`: The source transit routing network interface controller (NIC). Multiple values allowed.
   *     - `TransitRouterDestinationNetworkInterface`: The destination transit routing network interface controller (NIC). Multiple values allowed.
   * 
   *   - In transit router scenarios, filtering by traffic metrics is supported:
   *     - `MinBytes`: The minimum traffic volume for sorting, in bytes. Single value only.
   *     - `MaxBytes`: The maximum traffic volume for sorting, in bytes. Single value only.
   *     - `MinPackages`: The minimum number of packets for sorting. Single value only.
   *     - `MaxPackages`: The maximum number of packets for sorting. Single value only.
   *     - `MinPacketsLostNoRoute`: The minimum no-route packet loss count. Single value only.
   *     - `MinPacketsLostBlackhole`: The minimum blackhole route packet loss count. Single value only.
   *     - `MinPacketsLostTTLExpired`: The minimum TTL timeout packet loss count. Single value only.
   *     - `MaxPacketsLostNoRoute`: The maximum no-route packet loss count. Single value only.
   *     - `MaxPacketsLostBlackhole`: The maximum blackhole route packet loss count. Single value only.
   *     - `MaxPacketsLostTTLExpired`: The maximum TTL timeout packet loss count. Single value only.
   * 
   * ---
   * 
   * - `TrafficScenario = CbwpMetric` (Internet Shared Bandwidth metric analysis scenario):
   * 
   *   - Filtering by conditions supports the following keys:
   *     - `PublicIpAddress`: The public IP address of the bound EIP. Single value only when Operator is like. Multiple values allowed otherwise.
   *     - `BindingResourceType`: The resource type of the instance bound to the EIP. Multiple values allowed.
   *     - `BindingResourceId`: The resource ID of the instance bound to the EIP. Multiple values allowed.
   *     - `CbwpId`: The Internet Shared Bandwidth plan ID. Required. Single value only.
   *     - `InstanceId`: The EIP ID bound to the Internet Shared Bandwidth plan. Multiple values allowed.
   * 
   *   - In Internet Shared Bandwidth scenarios, filtering by traffic metrics is supported:
   *     - `MinBytes`: The minimum traffic volume for sorting, in bytes. Single value only.
   *     - `MaxBytes`: The maximum traffic volume for sorting, in bytes. Single value only.
   *     - `MinPackages`: The minimum number of packets for sorting. Single value only.
   *     - `MaxPackages`: The maximum number of packets for sorting. Single value only.
   * 
   * @example
   * NetworkInterfaceId
   */
  key?: string;
  /**
   * @remarks
   * The filter operator.
   * - Transit router and Internet Shared Bandwidth scenarios:
   *   - Defaults to in if not specified.
   *   - like indicates prefix matching and only one Value can be passed.
   * - VPC scenarios:
   *   - This parameter is currently ignored and uniformly processed as IN.
   * 
   * @example
   * in
   */
  operator?: string;
  /**
   * @remarks
   * The filter value corresponding to the filter key type.
   * 
   * Based on the `TupleDimension` and `TrafficScenario` fields, the supported values are as follows:
   * 
   * - `TrafficScenario = VpcFlowLogAll` / `VpcFlowLogInternet` (VPC flow log scenarios)
   * 
   *   - When the key is `FlowAction`, the value enumerations are:
   *     - `ACCEPT` (default is `Accept`): Traffic allowed by security groups and network ACLs.
   *     - `REJECT`: Traffic denied by security groups and network ACLs.
   * 
   * - `TrafficScenario = TRFlowlog` (Transit router flow log scenario)
   * 
   *   - When the key is `TransitRouterAttachmentId`, it is required, and the corresponding value is also required (specify a specific VPC connection, VPN connection, VBR connection, ECR connection, cross-region connection, or network instance connection ID).
   * 
   * - `TrafficScenario = CbwpMetric` (Internet Shared Bandwidth metric analysis scenario)
   * 
   *   - When the key is `CbwpId`, it is required, and the corresponding value is also required (specify a specific Internet Shared Bandwidth plan ID).
   */
  value?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      operator: 'Operator',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      operator: 'string',
      value: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetNisTrafficMetricsRequest extends $dara.Model {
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
  filter?: GetNisTrafficMetricsRequestFilter[];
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
      filter: 'Filter',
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
      filter: { 'type': 'array', 'itemType': GetNisTrafficMetricsRequestFilter },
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
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

