// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsThreatLogsRequest extends $dara.Model {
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
   * The keyword used to query threat log content.
   * 
   * @example
   * example.com
   */
  keyword?: string;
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
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of records to return per page in a paging query.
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
   * Filters results by threat level.
   * 
   * @example
   * HIGH
   */
  threatLevel?: string;
  /**
   * @remarks
   * Filters results by the source IP address of the threat request.
   * 
   * @example
   * 192.168.1.1
   */
  threatSourceIp?: string;
  /**
   * @remarks
   * Filters results by threat type.
   * 
   * @example
   * MALWARE
   */
  threatType?: string;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      keyword: 'Keyword',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startDate: 'StartDate',
      threatLevel: 'ThreatLevel',
      threatSourceIp: 'ThreatSourceIp',
      threatType: 'ThreatType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'string',
      keyword: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      startDate: 'string',
      threatLevel: 'string',
      threatSourceIp: 'string',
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

