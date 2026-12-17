// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePvtzStatisticsHistoryRequestNetworkParams extends $dara.Model {
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The VPC ID. The unique identifier of the VPC.
   * 
   * @example
   * vpc-bp1hneq5pcy2gv87op0uf
   */
  vpcId?: string;
  /**
   * @remarks
   * The VPC owner.
   * 
   * @example
   * 1634808626233933
   */
  vpcOwner?: string;
  /**
   * @remarks
   * The VPC type. Valid values:
   * 
   * - STANDARD: standard VPC.
   * 
   * - EDS: EDS workspace VPC.
   * 
   * @example
   * STANDARD
   */
  vpcType?: string;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      vpcId: 'VpcId',
      vpcOwner: 'VpcOwner',
      vpcType: 'VpcType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      vpcId: 'string',
      vpcOwner: 'string',
      vpcType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePvtzStatisticsHistoryRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The end time (timestamp).
   * 
   * @example
   * 1571673600000
   */
  endTimestamp?: string;
  /**
   * @remarks
   * The statistics module.
   * 
   * @example
   * Statistics module (AUTH\FORWARD)
   */
  module?: string;
  /**
   * @remarks
   * The network parameters.
   */
  networkParams?: DescribePvtzStatisticsHistoryRequestNetworkParams[];
  /**
   * @remarks
   * The DNS response code.
   * 
   * @example
   * 0
   */
  rcode?: string;
  /**
   * @remarks
   * The service region.
   * 
   * @example
   * cn-hangzhou
   */
  serverRegion?: string;
  /**
   * @remarks
   * The start time (timestamp).
   * 
   * @example
   * 1516779348000
   */
  startTimestamp?: string;
  /**
   * @remarks
   * The collection statistics type.
   * 
   * @example
   * PROTOCOL: statistics on DNS requests by UDP and TCP protocols (only for global domain name statistics).
   * FORWARD: forwarded resolution volume, including the number of successful resolutions, failed resolutions, and total resolutions.
   * RECURSION: recursive resolution volume, including the number of successful resolutions, failed resolutions, and total resolutions.
   * QTYPE: distribution of DNS request record types, such as A, AAAA, CNAME, and MX.
   * RCODE: statistics on DNS negative responses.
   * SUCCESS_RATIO: average resolution success rate (resolution success rate = number of valid responses matching the requested record type (QTYPE) / total number of resolutions).
   * LATENCY: average DNS resolution latency (ms), which refers to the average time taken by Alibaba Cloud DNS servers from receiving a DNS query request to generating and returning a resolution response.
   * REQUEST: statistics on DNS request volume, showing the QPS query trend
   */
  statisticalType?: string;
  /**
   * @remarks
   * The zone name.
   * 
   * @example
   * host.local
   */
  zoneName?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      endTimestamp: 'EndTimestamp',
      module: 'Module',
      networkParams: 'NetworkParams',
      rcode: 'Rcode',
      serverRegion: 'ServerRegion',
      startTimestamp: 'StartTimestamp',
      statisticalType: 'StatisticalType',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      endTimestamp: 'string',
      module: 'string',
      networkParams: { 'type': 'array', 'itemType': DescribePvtzStatisticsHistoryRequestNetworkParams },
      rcode: 'string',
      serverRegion: 'string',
      startTimestamp: 'string',
      statisticalType: 'string',
      zoneName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.networkParams)) {
      $dara.Model.validateArray(this.networkParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

