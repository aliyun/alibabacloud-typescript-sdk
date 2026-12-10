// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetNisNetworkRankingRequestFilter extends $dara.Model {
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
   * lb-2zxxxxz1d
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

export class GetNisNetworkRankingRequest extends $dara.Model {
  /**
   * @remarks
   * The explicitly passed RAM user IDs.
   */
  accountIds?: string[];
  /**
   * @remarks
   * The start timestamp. Unit: **ms**. If this parameter is not specified, the data of the last 1 hour is queried by default.
   * 
   * @example
   * 1684373600099
   */
  beginTime?: number;
  /**
   * @remarks
   * The traffic direction based on Alibaba Cloud resources. Valid values:
   * 
   * - in: inbound traffic to the resource.
   * - out: outbound traffic from the resource.
   * 
   * >Notice: For cross-region network traffic analysis, only outbound traffic is collected. Therefore, if you specify in, it is processed as out.
   * For intra-region and inter-region performance observability, the source or destination must be specified in the Filter parameter. Therefore, specifying Direction has no effect.
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  direction?: string;
  /**
   * @remarks
   * The end timestamp. Unit: **ms**. If this parameter is not specified, the data of the last 1 hour is queried by default. If only BeginTime is specified, the data of 1 hour after BeginTime is queried.
   * 
   * @example
   * 1684379093000
   */
  endTime?: number;
  /**
   * @remarks
   * The filter conditions for focused network traffic analysis.
   */
  filter?: GetNisNetworkRankingRequestFilter[];
  /**
   * @remarks
   * The dimension for metric ranking. Valid values in different scenarios:
   *  <br>Full flow data ranking analysis:
   * 
   * - Tuple1: 1-tuple. Provides full flow data ranking analysis at the cloud IP address granularity. 
   * - Tuple2: 2-tuple. Provides full flow data ranking analysis at the source and destination IP address granularity. 
   * - Tuple5: 5-tuple. Provides full flow data ranking analysis at the source and destination IP address, port, and protocol granularity.
   * 
   *  Traffic statistics ranking analysis: 
   * 
   * - Protocol: aggregates traffic by protocol type.
   * - SourcePort: aggregates traffic by source port.
   * - DestinationPort: aggregates traffic by destination port.
   * - InstanceId: aggregates traffic by cloud resource ID.
   * - IpPair: aggregates traffic by source and destination IP address pair.
   * - Country: aggregates traffic by client country.
   * - Province: aggregates traffic by client province.
   * - City: aggregates traffic by client city.
   * - ISP: aggregates traffic by client ISP.
   * - ASN: aggregates traffic by client ISP ASN.
   * - CityASN: aggregates traffic by client city and ISP ASN.
   * - RegionPair: aggregates traffic by CEN cross-region access.
   * 
   * Network access performance ranking analysis: 
   * 
   * - CountryIsp: ranks the performance of accessing the Internet from a specified region by country and ISP. 
   * - Province: ranks the performance of accessing domestic provinces from a specified region.
   * - ProvinceIsp: ranks the performance of accessing domestic provinces and ISPs from a specified region.
   * - RegionPair: ranks the cross-region mutual access performance in Alibaba Cloud. 
   * - ZonePair: ranks the mutual access performance between zones in a specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * Protocol
   */
  groupBy?: string;
  /**
   * @remarks
   * The metric for ranking Internet traffic. The value is case-sensitive. Valid values:
   *   
   * - bps: bits per second.
   * - pps: packets per second.
   * - ByteCount: total number of bytes.
   * - PacketCount: total number of packets.
   * - rtt: the RTT when a TCP connection is established.
   * - RetransmitRate: the retransmission rate.
   * - RatelimitDropPps: the packet drop rate due to throttling.
   * - ActiveSessionCount: the number of concurrent sessions.
   * - NewSessionPerSecond: the number of new sessions per second.
   * 
   * This parameter is required.
   * 
   * @example
   * bps
   */
  orderBy?: string;
  /**
   * @remarks
   * The region of the resource.
   * 
   * @example
   * cn-beijing
   */
  regionNo?: string;
  /**
   * @remarks
   * The type of Alibaba Cloud network resource used for traffic forwarding analysis. Valid values:
   * - AccessInternetIpV4: all Alibaba Cloud public IPv4 addresses.
   * - AccessInternetIpV4Limited: all Alibaba Cloud public IPv4 addresses subject to region-based throttling.
   * - ElasticIP: elastic IP addresses (EIPs) (IPv4).
   * - PublicIpEcs: static public IP addresses assigned to ECS instances (IPv4).
   * - PublicIpClb: static public IP addresses assigned to CLB instances (IPv4).
   * - NAT: outbound Internet traffic through SNAT.
   * - TR: traffic flowing through Cloud Enterprise Network (CEN) transit routers.
   * - TRAttachment: traffic flowing through CEN network instances, including intra-region and inter-region connections.
   * - VBR: traffic flowing through virtual border routers (VBRs).
   * - GA: traffic flowing through Global Accelerator (GA).
   * - InternetProbing: Internet probing quality data.
   * - IntranetProbing: internal network probing quality data.
   * 
   * This parameter is required.
   * 
   * @example
   * AccessInternetIpV4
   */
  resourceType?: string;
  /**
   * @remarks
   * The sort order. Default value: desc. Valid values:
   * 
   * - asc: ascending order.
   * - desc: descending order.
   * 
   * @example
   * desc
   */
  sort?: string;
  /**
   * @remarks
   * The number of top-ranked results to display. Default value: **10**, which indicates that the top 10 results are displayed by default. Maximum value: **100**.
   * 
   * @example
   * 10
   */
  topN?: number;
  /**
   * @remarks
   * Specifies whether to use the multi-account access mode. This parameter is reserved and currently not supported.
   * 
   * @example
   * false
   */
  useCrossAccount?: boolean;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      beginTime: 'BeginTime',
      direction: 'Direction',
      endTime: 'EndTime',
      filter: 'Filter',
      groupBy: 'GroupBy',
      orderBy: 'OrderBy',
      regionNo: 'RegionNo',
      resourceType: 'ResourceType',
      sort: 'Sort',
      topN: 'TopN',
      useCrossAccount: 'UseCrossAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: { 'type': 'array', 'itemType': 'string' },
      beginTime: 'number',
      direction: 'string',
      endTime: 'number',
      filter: { 'type': 'array', 'itemType': GetNisNetworkRankingRequestFilter },
      groupBy: 'string',
      orderBy: 'string',
      regionNo: 'string',
      resourceType: 'string',
      sort: 'string',
      topN: 'number',
      useCrossAccount: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.accountIds)) {
      $dara.Model.validateArray(this.accountIds);
    }
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

