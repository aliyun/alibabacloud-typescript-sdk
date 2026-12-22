// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInterAuthStatisticsHistoryRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name. Subdomain resolution statistics are supported. <props="china">You can call the [DescribeDomains](https://www.alibabacloud.com/help/en/dns/api-alidns-2015-01-09-describedomains) operation to obtain the domain name.
   * <props="intl">You can call the [DescribeDomains](https://www.alibabacloud.com/help/zh/dns/api-alidns-2015-01-09-describedomains?spm=a2c63.p38356.help-menu-search-29697.d_0) operation to obtain the domain name.
   * 
   * @example
   * www.example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The end time of the query. The value is a timestamp in milliseconds.
   * >Warning: If the query time span is large and the volume of DNS resolution logs for the queried domain name is excessive, the query may time out or return inaccurate results.
   * 
   * @example
   * 1741526400000
   */
  endTimestamp?: number;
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
   * The region of the DNS resolution cluster.
   * 
   * @example
   * ap-southeast-3
   */
  serverRegion?: string;
  /**
   * @remarks
   * The start time of the query. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1474335170000
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The type of the statistical metric.
   * 
   * @example
   * PROTOCOL
   * Others:
   * PROTOCOL: statistics on DNS requests by UDP and TCP protocols (only for global domain name statistics)
   * QTYPE: distribution of DNS request record types, such as A, AAAA, CNAME, and MX
   * RCODE: statistics on DNS negative responses
   * SUCCESS_RATIO: average DNS resolution success rate (Resolution success rate = Number of valid responses matching the requested record type (QTYPE) / Total number of resolutions)
   * REQUEST: statistics on DNS request volume, showing the QPS trend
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
      domainName: 'DomainName',
      endTimestamp: 'EndTimestamp',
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
      endTimestamp: 'number',
      rcode: 'string',
      serverRegion: 'string',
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

