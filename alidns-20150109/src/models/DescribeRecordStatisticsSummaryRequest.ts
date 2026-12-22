// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRecordStatisticsSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * example.top
   */
  domainName?: string;
  /**
   * @remarks
   * The domain name type. This parameter is case-insensitive. Valid values: 
   * 
   * - PUBLIC: authoritative hosted domain name (default).
   * 
   * - CACHE: authoritative proxy domain name.
   * 
   * @example
   * PUBLIC
   */
  domainType?: string;
  /**
   * @remarks
   * The end time of the query. Format: **YYYY-MM-DD**.
   * 
   * Default value: the current day.
   * 
   * @example
   * 2019-07-04
   */
  endDate?: string;
  /**
   * @remarks
   * The keyword. The search is performed in the "%Keyword%" pattern and is case-insensitive.
   * 
   * @example
   * test
   */
  keyword?: string;
  /**
   * @remarks
   * The language of the returned values. Valid values:
   * - zh: Chinese.
   * - en: English.
   * 
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The current page number. Pages start from **1**. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in the paging Settings for a paged query. Maximum value: **100**. Minimum value: **1**. Default value: **20**.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The search mode for keywords. Valid values:
   * 
   * - **LIKE**: fuzzy search (default).
   * - **EXACT**: exact search.
   * 
   * @example
   * EXACT
   */
  searchMode?: string;
  /**
   * @remarks
   * The start time of the query. Format: **YYYY-MM-DD**.
   * 
   * You can only query records from the last 90 days. That is, StartDate >= Now - 90.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-07-04
   */
  startDate?: string;
  /**
   * @remarks
   * The threshold for the number of DNS resolution requests. This parameter is used to query domain names whose number of resolution requests is less than or equal to the specified threshold. The value must be an integer greater than or equal to 0. Examples:
   * - If you set this parameter to 100, the system queries domain names that have 100 or fewer resolution requests within the specified time period.
   * - If you leave this parameter empty, the system queries all domain names that have resolution requests within the specified time period.
   * - If you set this parameter to 0, the system queries domain names that have no resolution requests within the specified time period. If a domain name is added on the current day and has no requests, you can query it the next day.
   * 
   * @example
   * 12
   */
  threshold?: number;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      domainType: 'DomainType',
      endDate: 'EndDate',
      keyword: 'Keyword',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      searchMode: 'SearchMode',
      startDate: 'StartDate',
      threshold: 'Threshold',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      domainType: 'string',
      endDate: 'string',
      keyword: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      searchMode: 'string',
      startDate: 'string',
      threshold: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

