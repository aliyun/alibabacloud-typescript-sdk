// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSqlPatternCompareReportRequest extends $dara.Model {
  /**
   * @remarks
   * The filtering interval of the average change rate for CHANGED reports. The format is `left~right`. The unit is percentage. The interval is left-open and right-closed. Examples:
   * 
   * - `100~500`: Greater than 100% and less than or equal to 500%.
   * - `100~`: Greater than 100%, with no upper limit.
   * 
   * > - The left boundary is required and cannot be less than 0. The right boundary cannot be less than the left boundary.
   * > - This parameter is ignored for NEW reports.
   * > - If the metric value at Time 1 is 0 and the metric value at Time 2 is greater than 0, the pattern is considered a zero-baseline growth and is classified as `SEVERE` (severe change). To exclude such patterns, set an upper limit for the change rate.
   * 
   * @example
   * 100~500
   */
  changeRate?: string;
  /**
   * @remarks
   * The ID of the AnalyticDB for MySQL instance.
   * 
   * This parameter is required.
   * 
   * @example
   * am-2ze1234567890****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to return the parameterized SQL pattern text. Valid values:
   * 
   * - `true`: Returns the pattern text.
   * - `false`: Does not return the pattern text, which reduces the response size.
   * 
   * Default value: `true`.
   * 
   * @example
   * true
   */
  includePattern?: boolean;
  /**
   * @remarks
   * The analysis dimension. Valid values:
   * 
   * - `QUERY_COUNT`: The number of query executions.
   * - `CPU_COST`: The CPU consumption.
   * - `SHUFFLE_SIZE`: The shuffle data volume.
   * - `PEAK_MEMORY`: The peak memory consumption.
   * - `SCAN_SIZE`: The scanned data volume.
   * 
   * This parameter is required.
   * 
   * @example
   * CPU_COST
   */
  metricType?: string;
  /**
   * @remarks
   * Sorts the query results by a specified field. The value is a JSON array string, such as `[{"Field":"Time2SumValue","Type":"Desc"}]`. The array can contain only one object. Parameters:
   * 
   * - `Field`: The sort field. Case-sensitive. Valid values:
   *     - NEW reports: `Time2SumValue`, `Time2AvgValue`, and `Time2MaxValue`.
   *     - CHANGED reports: `AvgChangeRatePercent`, `AvgTime1Value`, `AvgTime2Value`, `SumChangeRatePercent`, `SumTime1Value`, `SumTime2Value`, `MaxChangeRatePercent`, `MaxTime1Value`, and `MaxTime2Value`.
   *     - All report types and analysis dimensions: `AvgRt` and `MaxRt`.
   *     - `QUERY_COUNT`: `TotalQueryTime`.
   *     - `CPU_COST`: `QueryCount`, `AvgPlanningTime`, `MaxPlanningTime`, `AvgExecutionTime`, and `MaxExecutionTime`.
   *     - `SHUFFLE_SIZE` and `PEAK_MEMORY`: `QueryCount`.
   *     - `SCAN_SIZE`: `QueryCount` and `TotalScanCost`.
   * - `Type`: The sort order. Case-insensitive. Valid values:
   *     - `Asc`: Ascending order.
   *     - `Desc`: Descending order.
   * 
   * > - NEW reports are sorted by the `Time2SumValue` field in descending order by default.
   * > - CHANGED reports are sorted by the `AvgChangeRatePercent` field in descending order by default.
   * > - The `Field` must be applicable to the current report type and `MetricType`.
   * 
   * @example
   * [{"Field":"AvgChangeRatePercent","Type":"Desc"}]
   */
  order?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100.
   * 
   * Default value: 50.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the SQL pattern comparison report.
   * 
   * This parameter is required.
   * 
   * @example
   * 1001
   */
  reportId?: number;
  static names(): { [key: string]: string } {
    return {
      changeRate: 'ChangeRate',
      DBClusterId: 'DBClusterId',
      includePattern: 'IncludePattern',
      metricType: 'MetricType',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      reportId: 'ReportId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeRate: 'string',
      DBClusterId: 'string',
      includePattern: 'boolean',
      metricType: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      reportId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

