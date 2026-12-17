// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCspmAiReportHistoryRequest extends $dara.Model {
  /**
   * @remarks
   * The current page number. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end time of the creation time range.
   * 
   * @example
   * 1779178400
   */
  endTime?: number;
  /**
   * @remarks
   * The keyword used for fuzzy matching of report names or ReportId.
   * 
   * @example
   * AI-generated report
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of entries per page for token-based pagination. This is a reserved parameter and does not take effect in the current version. Use CurrentPage and PageSize for pagination.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The generation mode used for filtering.
   * 
   * @example
   * HISTORY_DATA
   */
  mode?: string;
  /**
   * @remarks
   * The token for fetching the next page in token-based pagination. This is a reserved parameter and does not take effect in the current version. Use CurrentPage and PageSize for pagination.
   * 
   * @example
   * demo-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of entries per page. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time of the creation time range.
   * 
   * @example
   * 1778515200
   */
  startTime?: number;
  /**
   * @remarks
   * The report status used for filtering.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The cloud provider used for filtering.
   * 
   * @example
   * AZURE
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      mode: 'Mode',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      startTime: 'StartTime',
      status: 'Status',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endTime: 'number',
      keyword: 'string',
      maxResults: 'number',
      mode: 'string',
      nextToken: 'string',
      pageSize: 'number',
      startTime: 'number',
      status: 'string',
      vendor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

