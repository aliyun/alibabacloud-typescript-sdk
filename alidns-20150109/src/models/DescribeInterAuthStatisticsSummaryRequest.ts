// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInterAuthStatisticsSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The sort direction. Valid values:
   * 
   * - DESC: descending order. This is the default value.
   * 
   * - ASC: ascending order.
   * 
   * @example
   * DESC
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
   * The end time of the query (timestamp, in milliseconds).
   * >Warning: If the query time span is too large and the volume of resolution logs for the queried domain name is too high, the query may time out or return inaccurate results.
   * 
   * @example
   * 1741526400000
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The growth type used in the report for subdomains with sudden spikes or drops in request volume.
   * 
   * @example
   * up
   * down
   */
  growType?: string;
  /**
   * @remarks
   * The sort parameter. Valid values:
   * - createDate: sorts by creation time. If this parameter is empty, the results are sorted by creation time by default.
   * - expireDate: sorts by expiration time.
   * 
   * @example
   * default
   */
  orderBy?: string;
  /**
   * @remarks
   * The current page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paged query. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The sampling period. Valid values:
   * 
   * - DAY: day.
   * 
   * - WEEK: week.
   * 
   * - MONTH: month.
   * 
   * @example
   * DAY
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
   * The region of the resolution cluster.
   * 
   * @example
   * ap-southeast-3
   */
  serverRegion?: string;
  /**
   * @remarks
   * The route type. Valid values:
   * - cloud: cloud routes.
   * - local: on-premises routes.
   * 
   * @example
   * File
   */
  sourceType?: string;
  /**
   * @remarks
   * The start time of the query (timestamp, in milliseconds).
   * 
   * @example
   * 1516779348000
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The type of the statistical metric.
   * 
   * @example
   * QTYPE_RATIO
   * Valid values:
   * - QTYPE_RATIO: the proportion of DNS request record types
   * - RCODE_DOMAIN: the top domain names with negative responses
   * - RCODE_SOURCE_IP: the top source IP addresses for a specific domain name with negative responses
   * - REQUEST_ZONE: the ranking of domain name request volumes at the zone level
   * - REQUEST_DOMAIN: the ranking of subdomain request volumes at the domain name level
   * - SOURCE_REGION: the geographical distribution of request sources
   * - SOURCE_ISP: the Internet Service Provider (ISP) distribution of request sources
   * - SOURCE_IP: the details of source IP addresses, including region, ISP, and proportion
   * - LINE_HIT: the details of resolution line hits
   * - LINE_RATIO: the traffic proportion of resolution lines
   */
  statisticalType?: string;
  /**
   * @remarks
   * The zone name.
   * 
   * @example
   * example.com
   */
  zoneName?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      domainName: 'DomainName',
      endTimestamp: 'EndTimestamp',
      growType: 'GrowType',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      period: 'Period',
      rcode: 'Rcode',
      serverRegion: 'ServerRegion',
      sourceType: 'SourceType',
      startTimestamp: 'StartTimestamp',
      statisticalType: 'StatisticalType',
      zoneName: 'ZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      domainName: 'string',
      endTimestamp: 'number',
      growType: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      period: 'string',
      rcode: 'string',
      serverRegion: 'string',
      sourceType: 'string',
      startTimestamp: 'number',
      statisticalType: 'string',
      zoneName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

