// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePvtzStatisticsSummaryRequestNetworkParams extends $dara.Model {
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * VPC ID。
   * 
   * @example
   * vpc-bp1uvv79h1t8unnzdh3nq
   */
  vpcId?: string;
  /**
   * @remarks
   * The VPC owner.
   * 
   * @example
   * 1256177436790486
   */
  vpcOwner?: string;
  /**
   * @remarks
   * The VPC type. Valid values:
   * 
   * - STANDARD: Standard VPC.
   * 
   * - EDS: WUYING Workspace VPC.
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

export class DescribePvtzStatisticsSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The sort direction (ASC, DESC).
   * 
   * @example
   * ASC
   */
  direction?: string;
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
   * The end time (UNIX timestamp).
   * 
   * @example
   * 1571673600000
   */
  endTimestamp?: string;
  /**
   * @remarks
   * The report on subdomains with sudden increases or decreases in request volume.
   * 
   * @example
   * up
   */
  growType?: string;
  /**
   * @remarks
   * The statistics module.
   * 
   * @example
   * AUTHORITY
   * Statistics module (AUTH_FAST, AUTH_SLOW, GLOBAL, CACHE, FORWARD, RECURSION)
   */
  module?: string;
  /**
   * @remarks
   * The network parameters.
   */
  networkParams?: DescribePvtzStatisticsSummaryRequestNetworkParams[];
  /**
   * @remarks
   * The sort field. Sort by fluctuation rate: fluctuation_ratio.
   * 
   * @example
   * fluctuation_ratio
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number of the returned data.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The statistical period.
   * 
   * @example
   * day
   */
  period?: string;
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
   * The start time (UNIX timestamp).
   * 
   * @example
   * 1571587200000
   */
  startTimestamp?: string;
  /**
   * @remarks
   * The collection statistics type.
   * 
   * @example
   * QTYPE_RATIO: Ratio of DNS request record types
   * NEGATIVE_RCODE: Statistics on DNS negative response types
   * RCODE_DOMAIN: Top ranking of negative response domain names
   * RCODE_SOURCE_IP: Top ranking of request source addresses for a specific negative response domain name
   * REQUEST_ZONE: Domain name request volume ranking (zone level)
   * REQUEST_DOMAIN: Subdomain request volume ranking (domain name level)
   * VPC_RATIO: Request source ratio
   * SOURCE_VPC: Request hotspot source network analysis
   * SOURCE_IP: Request source address statistics
   * LINE_RATIO: Resolution line traffic ratio
   * LINE_HIT: Resolution line hit details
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
      direction: 'Direction',
      domainName: 'DomainName',
      endTimestamp: 'EndTimestamp',
      growType: 'GrowType',
      module: 'Module',
      networkParams: 'NetworkParams',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      period: 'Period',
      rcode: 'Rcode',
      serverRegion: 'ServerRegion',
      startTimestamp: 'StartTimestamp',
      statisticalType: 'StatisticalType',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      domainName: 'string',
      endTimestamp: 'string',
      growType: 'string',
      module: 'string',
      networkParams: { 'type': 'array', 'itemType': DescribePvtzStatisticsSummaryRequestNetworkParams },
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      period: 'string',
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

