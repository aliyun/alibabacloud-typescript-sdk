// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsThreatStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order. Valid values: ASC for ascending order and DESC for descending order.
   * 
   * @example
   * DESC
   */
  direction?: string;
  /**
   * @remarks
   * The primary domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The end date of the query. Format: YYYY-MM-DD.
   * 
   * @example
   * 2024-07-01
   */
  endDate?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Valid values: zh for Chinese and en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The field used to sort results. Valid values: totalCount, domainCount, latestThreatTime, and timestamp.
   * 
   * @example
   * totalCount
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return per page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The start date of the query. Format: YYYY-MM-DD.
   * 
   * @example
   * 2024-06-14
   */
  startDate?: string;
  /**
   * @remarks
   * The subdomain name.
   * 
   * @example
   * www.example.com
   */
  subDomain?: string;
  /**
   * @remarks
   * The threat level used to filter results.
   * 
   * @example
   * HIGH
   */
  threatLevel?: string;
  /**
   * @remarks
   * The source IP address of the threat request used to filter results.
   * 
   * @example
   * 192.168.1.1
   */
  threatSourceIp?: string;
  /**
   * @remarks
   * The threat type used to filter results.
   * 
   * @example
   * MALWARE
   */
  threatType?: string;
  /**
   * @remarks
   * The type of the threat statistics list. Valid values: DOMAIN, SUB_DOMAIN, THREAT_EVENT, THREAT_SOURCE, and THREAT_DETAIL.
   * 
   * @example
   * DOMAIN
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      domainName: 'DomainName',
      endDate: 'EndDate',
      lang: 'Lang',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startDate: 'StartDate',
      subDomain: 'SubDomain',
      threatLevel: 'ThreatLevel',
      threatSourceIp: 'ThreatSourceIp',
      threatType: 'ThreatType',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      domainName: 'string',
      endDate: 'string',
      lang: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      startDate: 'string',
      subDomain: 'string',
      threatLevel: 'string',
      threatSourceIp: 'string',
      threatType: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

