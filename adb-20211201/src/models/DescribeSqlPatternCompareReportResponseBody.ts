// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ItemsMetricValuesValue } from "./ItemsMetricValuesValue";


export class DescribeSqlPatternCompareReportResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The display string for the average execution duration in Time 2, in seconds. Returned only in the CPU_COST dimension.
   * 
   * @example
   * 0.4s
   */
  avgExecutionTime?: string;
  /**
   * @remarks
   * The display string for the average planning duration in Time 2, in seconds. Returned only in the CPU_COST dimension.
   * 
   * @example
   * 0.1s
   */
  avgPlanningTime?: string;
  /**
   * @remarks
   * The display string for the average query response time in Time 2, in seconds. Returned in all analysis dimensions.
   * 
   * @example
   * 0.5s
   */
  avgRt?: string;
  /**
   * @remarks
   * The display string for the maximum execution duration in Time 2, in seconds. Returned only in the CPU_COST dimension.
   * 
   * @example
   * 1.8s
   */
  maxExecutionTime?: string;
  /**
   * @remarks
   * The display string for the maximum planning duration in Time 2, in seconds. Returned only in the CPU_COST dimension.
   * 
   * @example
   * 0.2s
   */
  maxPlanningTime?: string;
  /**
   * @remarks
   * The display string for the maximum query response time in Time 2, in seconds. Returned in all analysis dimensions.
   * 
   * @example
   * 2s
   */
  maxRt?: string;
  /**
   * @remarks
   * The primary metric mapping of the current analysis dimension. Valid values for the key:
   * 
   * - QUERY_COUNT: The number of query executions.
   * - CPU_COST: The CPU consumption.
   * - SHUFFLE_SIZE: The shuffle data volume.
   * - PEAK_MEMORY: The peak memory consumption.
   * - SCAN_SIZE: The scan data volume.
   * 
   * > Each result contains only one key that matches the MetricType request parameter.
   * 
   * @example
   * {"CPU_COST":{"MetricCode":"CPU_COST","MetricName":"OperatorCost","Primary":true,"Time2":{"AvgDisplayValue":"3s","AvgRatioPercent":10.0,"AvgValue":3.0,"MaxDisplayValue":"9s","MaxValue":9.0,"SumDisplayValue":"180s","SumRatioPercent":10.0,"SumValue":180.0}}}
   */
  metricValues?: { [key: string]: ItemsMetricValuesValue };
  /**
   * @remarks
   * The parameterized SQL pattern text. If IncludePattern is false, this field is empty or not returned. If the text is unavailable, a prompt containing the hash identifier may be returned.
   * 
   * @example
   * SELECT * FROM orders WHERE order_id = ?
   */
  pattern?: string;
  /**
   * @remarks
   * The number of query executions in Time 2, in times. Returned in the CPU_COST, SHUFFLE_SIZE, PEAK_MEMORY, and SCAN_SIZE dimensions.
   * 
   * @example
   * 120
   */
  queryCount?: number;
  /**
   * @remarks
   * The display string for the number of query executions in Time 2. The applicable scope is the same as that of QueryCount.
   * 
   * @example
   * 120 times
   */
  queryCountDisplayValue?: string;
  /**
   * @remarks
   * The global serial number in the current filtered and sorted results. The number starts from 1 and is continuous across pages.
   * 
   * @example
   * 1
   */
  rank?: number;
  /**
   * @remarks
   * The change level of the current analysis dimension. Valid values:
   * 
   * - NEW: New pattern. Returned only in NEW reports.
   * - SLIGHT: Slight change. The average change rate is (0%, 20%].
   * - MODERATE: Moderate change. The average change rate is (20%, 50%].
   * - HIGH: High change. The average change rate is (50%, 100%].
   * - SEVERE: Severe change. The average change rate is greater than 100%, or it belongs to zero-baseline growth.
   * 
   * > The change level only indicates the metric growth amplitude and cannot be used alone to determine the cause of a fault.
   * 
   * @example
   * SEVERE
   */
  riskLevel?: string;
  /**
   * @remarks
   * The hash identifier of the SQL pattern, returned as a string. Save and pass it as a string to avoid precision loss caused by converting it to a number.
   * 
   * @example
   * 1234567890123456789
   */
  sqlPatternHash?: string;
  /**
   * @remarks
   * The display string for the total query duration in Time 2, in seconds. Returned only in the QUERY_COUNT dimension.
   * 
   * @example
   * 60s
   */
  totalQueryTime?: string;
  /**
   * @remarks
   * The display string for the total scan duration in Time 2, in seconds. Returned only in the SCAN_SIZE dimension.
   * 
   * @example
   * 12s
   */
  totalScanCost?: string;
  static names(): { [key: string]: string } {
    return {
      avgExecutionTime: 'AvgExecutionTime',
      avgPlanningTime: 'AvgPlanningTime',
      avgRt: 'AvgRt',
      maxExecutionTime: 'MaxExecutionTime',
      maxPlanningTime: 'MaxPlanningTime',
      maxRt: 'MaxRt',
      metricValues: 'MetricValues',
      pattern: 'Pattern',
      queryCount: 'QueryCount',
      queryCountDisplayValue: 'QueryCountDisplayValue',
      rank: 'Rank',
      riskLevel: 'RiskLevel',
      sqlPatternHash: 'SqlPatternHash',
      totalQueryTime: 'TotalQueryTime',
      totalScanCost: 'TotalScanCost',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avgExecutionTime: 'string',
      avgPlanningTime: 'string',
      avgRt: 'string',
      maxExecutionTime: 'string',
      maxPlanningTime: 'string',
      maxRt: 'string',
      metricValues: { 'type': 'map', 'keyType': 'string', 'valueType': ItemsMetricValuesValue },
      pattern: 'string',
      queryCount: 'number',
      queryCountDisplayValue: 'string',
      rank: 'number',
      riskLevel: 'string',
      sqlPatternHash: 'string',
      totalQueryTime: 'string',
      totalScanCost: 'string',
    };
  }

  validate() {
    if(this.metricValues) {
      $dara.Model.validateMap(this.metricValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSqlPatternCompareReportResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pattern details on the current page. An empty array is returned if no matching results are found.
   */
  items?: DescribeSqlPatternCompareReportResponseBodyItems[];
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
   * @example
   * CPU_COST
   */
  metricType?: string;
  /**
   * @remarks
   * The current page number, starting from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page for this query.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the SQL pattern comparison report.
   * 
   * @example
   * 1001
   */
  reportId?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9A1B2C3D-4E5F-6789-ABCD-0123456789AB
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of patterns that match the current report, analysis dimension, and change rate filter conditions. This is not the number of entries on the current page.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      metricType: 'MetricType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      reportId: 'ReportId',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': DescribeSqlPatternCompareReportResponseBodyItems },
      metricType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      reportId: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

