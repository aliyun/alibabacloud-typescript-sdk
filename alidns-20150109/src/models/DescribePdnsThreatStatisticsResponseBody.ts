// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsThreatStatisticsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of DoH threat requests.
   * 
   * @example
   * 0
   */
  dohTotalCount?: number;
  /**
   * @remarks
   * The number of domain names involved.
   * 
   * @example
   * 0
   */
  domainCount?: number;
  /**
   * @remarks
   * The domain name involved in threat requests.
   * 
   * @example
   * test.com
   */
  domainName?: string;
  /**
   * @remarks
   * The timestamp of the latest threat access in milliseconds.
   * 
   * @example
   * 1706716800000
   */
  latestThreatTime?: number;
  /**
   * @remarks
   * The highest threat level in the statistics.
   * 
   * @example
   * HIGH
   */
  maxThreatLevel?: string;
  /**
   * @remarks
   * The source IP address of the threat request.
   * 
   * @example
   * 192.168.1.1
   */
  sourceIp?: string;
  /**
   * @remarks
   * The subdomain name involved in threat requests.
   * 
   * @example
   * sub.test.com
   */
  subDomain?: string;
  /**
   * @remarks
   * The threat level.
   * 
   * @example
   * HIGH
   */
  threatLevel?: string;
  /**
   * @remarks
   * The threat type.
   * 
   * @example
   * MALICIOUS
   */
  threatType?: string;
  /**
   * @remarks
   * The total number of threat requests.
   * 
   * @example
   * 0
   */
  totalCount?: number;
  /**
   * @remarks
   * The number of UDP threat requests.
   * 
   * @example
   * 0
   */
  udpTotalCount?: number;
  static names(): { [key: string]: string } {
    return {
      dohTotalCount: 'DohTotalCount',
      domainCount: 'DomainCount',
      domainName: 'DomainName',
      latestThreatTime: 'LatestThreatTime',
      maxThreatLevel: 'MaxThreatLevel',
      sourceIp: 'SourceIp',
      subDomain: 'SubDomain',
      threatLevel: 'ThreatLevel',
      threatType: 'ThreatType',
      totalCount: 'TotalCount',
      udpTotalCount: 'UdpTotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dohTotalCount: 'number',
      domainCount: 'number',
      domainName: 'string',
      latestThreatTime: 'number',
      maxThreatLevel: 'string',
      sourceIp: 'string',
      subDomain: 'string',
      threatLevel: 'string',
      threatType: 'string',
      totalCount: 'number',
      udpTotalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsThreatStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of Public DNS threat statistics.
   */
  data?: DescribePdnsThreatStatisticsResponseBodyData[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the query conditions.
   * 
   * @example
   * 49
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': DescribePdnsThreatStatisticsResponseBodyData },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

