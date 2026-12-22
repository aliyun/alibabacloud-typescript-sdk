// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInternetDnsLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the dedicated configuration for Public DNS.
   * 
   * @example
   * 51**4
   */
  accountId?: number;
  /**
   * @remarks
   * The domain name.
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
   * The language of the returned value. Valid values:
   * - zh: Chinese
   * - en: English
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The module type. Valid values:
   * - AUTHORITY: Internet authoritative DNS (default).
   * - RECURSION: Internet recursive DNS.
   * 
   * @example
   * AUTHORITY
   */
  module?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size for paging in a paged query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to enable precise sorting. The performance of imprecise sorting is higher than that of precise sorting. Default value: FALSE. Valid values:
   * - FALSE: Imprecise sorting.
   * - TRUE: Precise sorting.
   */
  preciseSort?: boolean;
  /**
   * @remarks
   * The query parameters. Valid values:
   * - sourceIp: The source IP address.
   * - queryNameFuzzy: The domain name (fuzzy match).
   * - queryType: The record type.
   * - value: The DNS resolution result.
   * - status: The status.
   * - serverIp: The IP address of the DNS server.
   * 
   * @example
   * {"sourceIp":"59.82.XX.XX","queryType":"A"}
   */
  queryCondition?: string;
  /**
   * @remarks
   * The access protocol type for Internet recursive DNS resolution. Valid values: HTTPDNS and UDP.
   * 
   * @example
   * HTTPDNS
   */
  recursionProtocolType?: string;
  /**
   * @remarks
   * The start time of the query. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1738848000000
   */
  startTimestamp?: number;
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      domainName: 'DomainName',
      endTimestamp: 'EndTimestamp',
      lang: 'Lang',
      module: 'Module',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      preciseSort: 'PreciseSort',
      queryCondition: 'QueryCondition',
      recursionProtocolType: 'RecursionProtocolType',
      startTimestamp: 'StartTimestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'number',
      domainName: 'string',
      endTimestamp: 'number',
      lang: 'string',
      module: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      preciseSort: 'boolean',
      queryCondition: 'string',
      recursionProtocolType: 'string',
      startTimestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

