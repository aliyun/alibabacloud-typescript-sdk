// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDiagnosisMonitorPerformanceResponseBodyPerformances extends $dara.Model {
  /**
   * @remarks
   * The total execution duration of the query. Unit: milliseconds.
   * > This metric is the sum of QueuedTime, TotalPlanningTime, and ExecutionTime.
   * 
   * @example
   * 252
   */
  cost?: number;
  /**
   * @remarks
   * The peak memory usage of the query. Unit: bytes.
   * 
   * @example
   * 123
   */
  peakMemory?: number;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 202210311015270330101470300315153****
   */
  processId?: string;
  /**
   * @remarks
   * The IP address of the AnalyticDB for MySQL frontend node that executes the SQL statement.
   * 
   * @example
   * 192.168.XX.XX
   */
  rcHost?: string;
  /**
   * @remarks
   * The number of scanned rows.
   * 
   * @example
   * 2345
   */
  scanRows?: number;
  /**
   * @remarks
   * The amount of scanned data. Unit: bytes.
   * 
   * @example
   * 123
   */
  scanSize?: number;
  /**
   * @remarks
   * The execution start time of the SQL statement. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1669011260000
   */
  startTime?: number;
  /**
   * @remarks
   * The status of the SQL statement. Valid values:
   * - **running**: The SQL statement is running.
   * - **finished**: The SQL statement is completed.
   * - **failed**: The SQL statement failed.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The username used to submit the query.
   * 
   * @example
   * rpt
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      cost: 'Cost',
      peakMemory: 'PeakMemory',
      processId: 'ProcessId',
      rcHost: 'RcHost',
      scanRows: 'ScanRows',
      scanSize: 'ScanSize',
      startTime: 'StartTime',
      status: 'Status',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cost: 'number',
      peakMemory: 'number',
      processId: 'string',
      rcHost: 'string',
      scanRows: 'number',
      scanSize: 'number',
      startTime: 'number',
      status: 'string',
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

export class DescribeDiagnosisMonitorPerformanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data list used to draw the Gantt chart.
   */
  performances?: DescribeDiagnosisMonitorPerformanceResponseBodyPerformances[];
  /**
   * @remarks
   * The threshold for the number of queries used to draw a Gantt chart. Default value: 10000.
   * 
   * > Even if the actual number of queries exceeds 10,000, only 10,000 queries are used to draw the Gantt chart.
   * 
   * @example
   * 10000
   */
  performancesThreshold?: number;
  /**
   * @remarks
   * Indicates whether the returned queries include all queries. Valid values:
   * 
   * - true: The returned queries include all queries.
   * - false: The number of returned queries is limited by the backend, which means the returned queries do not include all queries.
   * 
   * @example
   * false
   */
  performancesTruncated?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0F1AC5FD-16E9-5399-B81F-5AC434B1D9F8
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      performances: 'Performances',
      performancesThreshold: 'PerformancesThreshold',
      performancesTruncated: 'PerformancesTruncated',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      performances: { 'type': 'array', 'itemType': DescribeDiagnosisMonitorPerformanceResponseBodyPerformances },
      performancesThreshold: 'number',
      performancesTruncated: 'boolean',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.performances)) {
      $dara.Model.validateArray(this.performances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

