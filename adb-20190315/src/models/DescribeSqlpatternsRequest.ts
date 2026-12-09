// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLPatternsRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the details of all AnalyticDB for MySQL clusters in a specified region, including the cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1r053byu48p****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The end time of the query. Format: <i>yyyy-MM-ddTHH:mm:ssZ</i> (UTC time).
   * > The end time must be later than the start time.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-09-30T00:15:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The SQL keyword.
   * 
   * @example
   * SELECT
   */
  keyword?: string;
  /**
   * @remarks
   * The language of the file title for downloaded files and some error messages. Valid values:
   * - **zh**: Simplified Chinese (default).
   * - **en**: English.
   * - **ja**: Japanese.
   * - **zh-tw**: Traditional Chinese.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies the sorting of the query results by a specified field. The format is a JSON string. Example: `[{"Field":"AverageQueryTime","Type":"Asc"}]`. The parameters are as follows:
   * - `Field`: the sorting field. Valid values:
   *     - `PatternCreationTime`: the earliest commit time of the pattern within the query time range.
   *     - `AverageQueryTime`: the average total time consumed by the pattern within the query time range.
   *     - `MaxQueryTime`: the maximum total time consumed by the pattern within the query time range.
   *     - `AverageExecutionTime`: the average time taken to execute the pattern within the query time range.
   *     - `MaxExecutionTime`: the maximum time taken to execute the pattern within the query time range.
   *     - `AveragePeakMemory`: the average peak memory of the pattern within the query time range.
   *     - `MaxPeakMemory`: the maximum peak memory of the pattern within the query time range.
   *     - `AverageScanSize`: the average amount of data read by the pattern within the query time range.
   *     - `MaxScanSize`: the maximum amount of data read by the pattern within the query time range.
   *     - `QueryCount`: the number of executions of the pattern within the query time range.
   *     - `FailedCount`: the number of failures of the pattern within the query time range.
   * 
   * - `Type`: the sorting order. Valid values (case-insensitive):
   *     - `Asc`: ascending order.
   *     - `Desc`: descending order.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"Field":"AverageQueryTime","Type":"Asc"}]
   */
  order?: string;
  /**
   * @remarks
   * The page number. The value must be a positive integer that does not exceed the maximum value of the Integer data type.
   * > If you do not specify this parameter, the default value is **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values:
   * - **30**
   * - **50**
   * - **100**
   * 
   * > If you do not specify this parameter, the default value is **30**.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the regions and zones supported by AnalyticDB for MySQL, including the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The hash value of the SQL pattern, which is used to filter specific SQL patterns.
   * 
   * @example
   * 1234567890123456789
   */
  sqlPatternHash?: number;
  /**
   * @remarks
   * The start time of the query. Format: <i>yyyy-MM-ddTHH:mm:ssZ</i> (UTC time).
   * 
   * > - You can only query data from the last 14 days. For example, if the current time is 2021-11-22T12:00:00Z, the earliest data you can query is from 2021-11-09T12:00:00Z.
   * > - The interval between the start time and the end time of the query cannot exceed 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-09-30T00:10:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The username.
   * 
   * @example
   * test_user
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      endTime: 'EndTime',
      keyword: 'Keyword',
      lang: 'Lang',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      sqlPatternHash: 'SqlPatternHash',
      startTime: 'StartTime',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      endTime: 'string',
      keyword: 'string',
      lang: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      sqlPatternHash: 'number',
      startTime: 'string',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

