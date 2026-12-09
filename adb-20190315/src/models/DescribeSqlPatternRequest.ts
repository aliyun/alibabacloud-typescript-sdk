// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSqlPatternRequest extends $dara.Model {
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
   * Specifies the sorting of query results by a specified field. The format is a JSON character string, such as `[{"Field":"Pattern","Type":"Asc"}]`, where:
   * - `Field`: the sorting field. Valid values:
   *     - `Pattern`: SQL pattern.
   *     - `AccessIP`: client IP address.
   *     - `User`: username.
   *     - `QueryCount`: total number of queries.
   *     - `AvgPeakMemory`: average peak memory. Unit: KB.
   *     - `MaxPeakMemory`: Peak Volume memory. Unit: KB.
   *     - `AvgCpuTime`: average computation time. Unit: ms.
   *     - `MaxCpuTime`: maximum computation time. Unit: ms.
   *     - `AvgStageCount`: average number of stages.
   *     - `MaxStageCount`: maximum number of stages.
   *     - `AvgTaskCount`: average number of tasks.
   *     - `MaxTaskCount`: maximum number of tasks.
   *     - `AvgScanSize`: average scan size. Unit: KB.
   *     - `MaxScanSize`: maximum scan size. Unit: KB.
   * 
   * - `Type`: the sorting method. Valid values:
   *     - `Asc`: sorting in ascending order.
   *     - `Desc`: sorting in descending order.
   * 
   * > - If the Settings for this parameter are not specified, sorting is performed in ascending order by the `Pattern` field by default.
   * > - To perform sorting by the `AccessIP` field, you must set the `Type` parameter to `accessip`. To perform sorting by the `User` field, you must leave the `Type` parameter empty or set it to `user`.
   * 
   * @example
   * [{"Field":"Pattern","Type":"Asc"}]
   */
  order?: string;
  /**
   * @remarks
   * The page number. The value must be a positive integer that does not exceed the maximum value of the Integer data type. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. The value must be a positive integer. Default value: **30**.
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
   * The keyword of the SQL pattern to include.
   * > If this parameter is not specified, the details of all SQL patterns in the cluster on the date specified by the `StartTime` parameter are returned by default.
   * 
   * @example
   * SELECT
   */
  sqlPattern?: string;
  /**
   * @remarks
   * The date to query. The format is <i>yyyy-MM-dd</i> (UTC).
   * > You can query only data within the last 30 days.
   * 
   * @example
   * 2021-08-30
   */
  startTime?: string;
  /**
   * @remarks
   * Aggregates SQL patterns by a specified dimension. Valid values:
   *  - `user`: aggregates by user.
   *  - `accessip`: aggregates by access IP address.
   * 
   * > If this parameter is not specified, SQL patterns are aggregated by `user` by default.
   * 
   * @example
   * user
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      sqlPattern: 'SqlPattern',
      startTime: 'StartTime',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      sqlPattern: 'string',
      startTime: 'string',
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

