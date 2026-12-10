// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLCatalogTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the ApsaraDB RDS instance.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The name of the primary database. This parameter supports single-value exact match filtering.
   * 
   * @example
   * example_db
   */
  databaseName?: string;
  /**
   * @remarks
   * The end time of the window. The time must be in RFC 3339 format and include the time zone. The window is left-closed and right-open, with a maximum duration of 7 days.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * Specifies whether to return the parameterized SQL text in window mode. Default value: false.
   * 
   * @example
   * false
   */
  includeSQL?: boolean;
  /**
   * @remarks
   * Specifies whether to return the bucketed trend for the fixed top 5 members by total execution count in window mode.
   * 
   * @example
   * false
   */
  includeTrend?: boolean;
  /**
   * @remarks
   * The maximum number of entries to return per page. Default value: 100. Maximum value: 500.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The opaque cursor for the next page. If the cursor becomes invalid due to catalog changes, retry the query from the first page.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the region where the instance resides. The request uses the ApsaraDB RDS endpoint of this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The SQL type. This parameter supports single-value exact match filtering, such as SELECT.
   * 
   * @example
   * SELECT
   */
  SQLType?: string;
  /**
   * @remarks
   * The field by which to sort the normal list. Valid values: EXECUTION_COUNT_7D, ERROR_RATE_7D, AVG_LATENCY_US_7D, MAX_LATENCY_US_7D, ROWS_EXAMINED_7D, FIRST_SEEN_AT, and LAST_SEEN_AT. For window analysis, the original interval enumerations are used.
   * 
   * @example
   * example
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order for the normal template list. Valid values: ASC and DESC. Default value: DESC. This parameter is not supported for window analysis.
   * 
   * @example
   * example
   */
  sortOrder?: string;
  /**
   * @remarks
   * The start time of the window. The time must be in RFC 3339 format and include the time zone. This parameter is required when WindowAnalysis is set to true.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The text keyword of the tables involved in the normal template list. The match is case-sensitive and literal. This parameter does not indicate table member matching and is not supported for window analysis.
   * 
   * @example
   * example
   */
  tableKeyword?: string;
  /**
   * @remarks
   * The bucket width for the window trend. Valid values: 1m, 5m, 15m, 1h, 6h, and 1d. By default, the bucket width is adaptive, and the total number of data points is up to 1,000.
   * 
   * @example
   * 1h
   */
  timeBucketInterval?: string;
  /**
   * @remarks
   * Specifies whether to explicitly enable the selected window analysis. By default, the 7-day profile list is retained.
   * 
   * @example
   * false
   */
  windowAnalysis?: boolean;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      databaseName: 'DatabaseName',
      endTime: 'EndTime',
      includeSQL: 'IncludeSQL',
      includeTrend: 'IncludeTrend',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
      SQLType: 'SQLType',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      startTime: 'StartTime',
      tableKeyword: 'TableKeyword',
      timeBucketInterval: 'TimeBucketInterval',
      windowAnalysis: 'WindowAnalysis',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      databaseName: 'string',
      endTime: 'string',
      includeSQL: 'boolean',
      includeTrend: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
      SQLType: 'string',
      sortBy: 'string',
      sortOrder: 'string',
      startTime: 'string',
      tableKeyword: 'string',
      timeBucketInterval: 'string',
      windowAnalysis: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

