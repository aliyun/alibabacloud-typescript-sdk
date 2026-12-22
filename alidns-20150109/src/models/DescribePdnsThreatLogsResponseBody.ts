// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsThreatLogsResponseBodyLogs extends $dara.Model {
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
   * The accessed threat subdomain.
   * 
   * @example
   * sub.test.com
   */
  subDomain?: string;
  /**
   * @remarks
   * The identified threat level.
   * 
   * @example
   * HIGH
   */
  threatLevel?: string;
  /**
   * @remarks
   * The time when the threat request occurred. The time is displayed in UTC+8. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2024-06-14 08:00:00
   */
  threatTime?: string;
  /**
   * @remarks
   * The identified threat type.
   * 
   * @example
   * MALWARE
   */
  threatType?: string;
  static names(): { [key: string]: string } {
    return {
      sourceIp: 'SourceIp',
      subDomain: 'SubDomain',
      threatLevel: 'ThreatLevel',
      threatTime: 'ThreatTime',
      threatType: 'ThreatType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceIp: 'string',
      subDomain: 'string',
      threatLevel: 'string',
      threatTime: 'string',
      threatType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePdnsThreatLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of public DNS threat logs.
   */
  logs?: DescribePdnsThreatLogsResponseBodyLogs[];
  /**
   * @remarks
   * The page number of the returned results.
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
   * The ID of the request.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-AA5CC38C5382
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that match the query conditions.
   * 
   * @example
   * 49
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      logs: 'Logs',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logs: { 'type': 'array', 'itemType': DescribePdnsThreatLogsResponseBodyLogs },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.logs)) {
      $dara.Model.validateArray(this.logs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

