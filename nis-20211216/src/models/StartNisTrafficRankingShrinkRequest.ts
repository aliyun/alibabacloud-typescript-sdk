// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartNisTrafficRankingShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The start timestamp of the query, in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1638239092000
   */
  beginTime?: number;
  /**
   * @remarks
   * The network traffic direction based on Alibaba Cloud resources.
   * 
   * In: inbound traffic to the destination resource.
   * Out: outbound traffic from the destination resource.
   * 
   * - VPC flow log scenario (TrafficScenario = VpcFlowLogAll or VpcFlowLogInternet):
   *   - In: inbound traffic to the ENI.
   *   - Out: outbound traffic from the ENI.
   * 
   * - TR flow log scenario (TrafficScenario = TRFlowLog):
   *   - In: inbound traffic to the transit router.
   *   - Out: outbound traffic from the transit router.
   * 
   * - Internet Shared Bandwidth metric analysis scenario (TrafficScenario = CbwpMetric):
   *   - In: inbound traffic to the EIP.
   *   - Out: outbound traffic from the EIP.
   * 
   * This parameter is required.
   * 
   * @example
   * Out
   */
  direction?: string;
  /**
   * @remarks
   * The end timestamp of the query, in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684373700099
   */
  endTime?: number;
  /**
   * @remarks
   * The filter conditions used to perform focused network traffic analysis.
   */
  filterShrink?: string;
  /**
   * @remarks
   * The dimensions based on which traffic is aggregated and sorted.
   */
  groupByShrink?: string;
  /**
   * @remarks
   * The language. Valid values: zh-CN and en-US.
   * 
   * @example
   * zh-CN
   */
  language?: string;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. If this is the first query or no subsequent query is required, you do not need to specify this parameter. If a subsequent query is required, set this parameter to the NextToken value returned by the previous API call.
   * 
   * @example
   * 2A07PfBPlzmmNi/75Qca9SK73UfY48/+WBiREjfVfXqMQxtV8XckOg5lk7F2bhC+
   */
  nextToken?: string;
  /**
   * @remarks
   * You can rank traffic by the following metrics based on the TrafficScenario parameter:
   * 
   * - TrafficScenario = VpcFlowLogAll or VpcFlowLogInternet (VPC flow log scenario):
   *   - Bytes: bandwidth.
   *   - Packets: number of packets.
   *   - RoundTripTime: TCP RTT.
   * 
   * - TrafficScenario = TRFlowLog (TR flow log scenario):
   *   - Bytes: bandwidth.
   *   - Packets: number of packets.
   *   - PacketsLostNoRoute: packet loss due to missing routing.
   *   - PacketsLostBlackhole: packet loss due to blackhole routing.
   *   - PacketsLostTTLExpired: packet loss due to TTL timeout.
   *   - BytesIncrease: bandwidth increase.
   *   - BytesIncreaseRatio: bandwidth increase ratio.
   * 
   * - TrafficScenario = CbwpMetric (Internet Shared Bandwidth metric analysis scenario):
   *   - Bytes: bandwidth.
   *   - Packets: number of packets.
   * 
   * This parameter is required.
   * 
   * @example
   * Bytes
   */
  orderBy?: string;
  /**
   * @remarks
   * The region where the resource is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionNo?: string;
  /**
   * @remarks
   * The sorting order for network traffic analysis. Valid values:
   * - ASC: Ascending order.
   * - DESC: Descending order.
   * 
   * @example
   * Desc
   */
  sort?: string;
  /**
   * @remarks
   * The storage bucket precision property.
   * 
   * The storage bucket precision is used to query the specified storage aggregation epoch. It supports high precision (such as 1 minute) or long epoch (such as 1 day). The specific precision is determined by the network traffic analysis sampling interval of high-precision traffic statistics or long-epoch traffic statistics when creating or editing a network traffic analysis analyzer.
   * 
   * - The storage precisions supported by the tuples corresponding to the network traffic analysis analyzer are:
   *   - `1`: Minutes (1 minute).
   *   - `10`: Minutes (10 minutes).
   *   - `60`: Minutes (60 minutes, or 1 hour).
   *   - `1440`: Minutes (1440 minutes, or 1 day).
   * 
   * - The storage bucket precision is active for two typical purposes:
   *   - High-precision traffic statistics: such as 1-minute, 10-minute, or 60-minute aggregation.
   *   - Long-epoch traffic statistics: such as 1440-minute (1-day) aggregation.
   * 
   * - When querying, pass a value to this field to specify the storage aggregation epoch to query. Examples:
   *   - Pass `10`: Query short-epoch data with a 10-minute aggregation granularity.
   *   - Pass `1440`: Query long-epoch data with a 1-day aggregation granularity.
   * 
   * @example
   * 10
   */
  storageInterval?: number;
  /**
   * @remarks
   * The number of entries to return for the traffic sorting query. You can specify a custom number. If this parameter is not specified, all traffic data that meets the specified conditions is sorted and analyzed within the performance support range of network traffic analysis data.
   * 
   * @example
   * 10
   */
  topN?: number;
  /**
   * @remarks
   * The ID of the network traffic analysis analyzer.
   * 
   * This parameter is required.
   * 
   * @example
   * nta-262****ca07f
   */
  trafficAnalyzerId?: string;
  /**
   * @remarks
   * The supported analysis scenarios: 
   * 
   * - All VPC flow log analysis
   * - Public network VPC flow log analysis
   * - All transit router (TR) flow log analysis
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
   * Based on the TrafficScenario parameter:
   * 
   * - VpcFlowLogAll or VpcFlowLog: required. This parameter is used to specify a specific storage aggregation view, which corresponds to the storage aggregation property configured in the network traffic analysis analyzer.
   * 
   * - TRFlowLog or CbwpMetric: optional. The dimension is automatically adapted based on the storage aggregation property of the network traffic analysis analyzer.
   * 
   * @example
   * Tuple1
   */
  tupleDimension?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      direction: 'Direction',
      endTime: 'EndTime',
      filterShrink: 'Filter',
      groupByShrink: 'GroupBy',
      language: 'Language',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderBy: 'OrderBy',
      regionNo: 'RegionNo',
      sort: 'Sort',
      storageInterval: 'StorageInterval',
      topN: 'TopN',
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
      groupByShrink: 'string',
      language: 'string',
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      regionNo: 'string',
      sort: 'string',
      storageInterval: 'number',
      topN: 'number',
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

