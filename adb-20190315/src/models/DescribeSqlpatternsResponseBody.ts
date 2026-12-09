// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLPatternsResponseBodyPatternDetails extends $dara.Model {
  /**
   * @remarks
   * The IP address of the client that submitted the SQL statement related to the pattern.
   * 
   * @example
   * 192.168.xx.xx
   */
  accessIp?: string;
  /**
   * @remarks
   * The average time taken to execute the pattern within the query time range. Unit: milliseconds.
   * 
   * @example
   * 234.78
   */
  averageExecutionTime?: number;
  /**
   * @remarks
   * The average CPU cost. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  averageOperatorCost?: number;
  /**
   * @remarks
   * The average peak memory usage of the pattern within the query time range. Unit: bytes.
   * 
   * @example
   * 234.22
   */
  averagePeakMemory?: number;
  /**
   * @remarks
   * The average total time consumed by the pattern within the query time range. Unit: milliseconds.
   * 
   * @example
   * 4
   */
  averageQueryTime?: number;
  /**
   * @remarks
   * The average CPU cost for table scans. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  averageScanCost?: number;
  /**
   * @remarks
   * The average amount of data scanned by the pattern within the query time range. Unit: bytes.
   * 
   * @example
   * 234149.23
   */
  averageScanSize?: number;
  /**
   * @remarks
   * Specifies whether the execution of the current SQL pattern can be blocked. Valid values:
   * * **true**: The execution can be blocked.
   * * **false**: The execution cannot be blocked.
   * > Currently, AnalyticDB for MySQL only supports blocking SELECT and INSERT statements.
   * 
   * @example
   * true
   */
  blockable?: boolean;
  /**
   * @remarks
   * The number of failures of the pattern within the query time range.
   * 
   * @example
   * 234
   */
  failedCount?: number;
  /**
   * @remarks
   * The maximum time taken to execute the pattern within the query time range. Unit: milliseconds.
   * 
   * @example
   * 2142
   */
  maxExecutionTime?: number;
  /**
   * @remarks
   * The maximum CPU cost. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  maxOperatorCost?: number;
  /**
   * @remarks
   * The maximum peak memory usage of the pattern within the query time range. Unit: bytes.
   * 
   * @example
   * 234149
   */
  maxPeakMemory?: number;
  /**
   * @remarks
   * The maximum total time consumed by the pattern within the query time range. Unit: milliseconds.
   * 
   * @example
   * 2341
   */
  maxQueryTime?: number;
  /**
   * @remarks
   * The maximum CPU cost for table scans. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  maxScanCost?: number;
  /**
   * @remarks
   * The maximum amount of data scanned by the pattern within the query time range. Unit: bytes.
   * 
   * @example
   * 234149
   */
  maxScanSize?: number;
  /**
   * @remarks
   * The percentage of the total CPU cost. Unit: %.
   * 
   * @example
   * 20
   */
  operatorCostPercentage?: number;
  /**
   * @remarks
   * The total CPU cost. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  operatorCostSum?: number;
  /**
   * @remarks
   * The earliest submission time of the pattern within the query time range. Unit: milliseconds.
   * 
   * @example
   * 2021-11-12 03:06:00
   */
  patternCreationTime?: string;
  /**
   * @remarks
   * The ID of the SQL pattern.
   * 
   * @example
   * 5575924945138******
   */
  patternId?: string;
  /**
   * @remarks
   * The percentage of the total peak memory usage. Unit: %.
   * 
   * @example
   * 10
   */
  peakMemoryPercentage?: number;
  /**
   * @remarks
   * The total peak memory usage. Unit: bytes.
   * 
   * @example
   * 5
   */
  peakMemorySum?: number;
  /**
   * @remarks
   * The number of executions of the pattern within the query time range.
   * 
   * @example
   * 345
   */
  queryCount?: number;
  /**
   * @remarks
   * The percentage of the total time consumed by a single pattern within the query time range out of the total time consumed by all patterns. Unit: %.
   * 
   * @example
   * 10
   */
  queryTimePercentage?: number;
  /**
   * @remarks
   * The total time consumed. Unit: milliseconds.
   * 
   * @example
   * 5
   */
  queryTimeSum?: number;
  /**
   * @remarks
   * The specific statement of the SQL pattern.
   * 
   * @example
   * SELECT * FROM KEPLER_META_NODE_STATIC_INFO WHERE elastic_node = ? OR (elastic_node = ? AND enable = ?)
   */
  SQLPattern?: string;
  /**
   * @remarks
   * The percentage of the total data scan cost. Unit: %.
   * 
   * @example
   * 5
   */
  scanCostPercentage?: number;
  /**
   * @remarks
   * The total data scan cost. Unit: bytes.
   * 
   * @example
   * 5
   */
  scanCostSum?: number;
  /**
   * @remarks
   * The percentage of the total amount of data scanned. Unit: %.
   * 
   * @example
   * 80
   */
  scanSizePercentage?: number;
  /**
   * @remarks
   * The total amount of data scanned. Unit: bytes.
   * 
   * @example
   * 5
   */
  scanSizeSum?: number;
  /**
   * @remarks
   * The names of the database tables scanned by the SQL pattern.
   * 
   * @example
   * tpch.orders
   */
  tables?: string;
  /**
   * @remarks
   * The database username that submitted the SQL statement related to the pattern.
   * 
   * @example
   * reporter
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      accessIp: 'AccessIp',
      averageExecutionTime: 'AverageExecutionTime',
      averageOperatorCost: 'AverageOperatorCost',
      averagePeakMemory: 'AveragePeakMemory',
      averageQueryTime: 'AverageQueryTime',
      averageScanCost: 'AverageScanCost',
      averageScanSize: 'AverageScanSize',
      blockable: 'Blockable',
      failedCount: 'FailedCount',
      maxExecutionTime: 'MaxExecutionTime',
      maxOperatorCost: 'MaxOperatorCost',
      maxPeakMemory: 'MaxPeakMemory',
      maxQueryTime: 'MaxQueryTime',
      maxScanCost: 'MaxScanCost',
      maxScanSize: 'MaxScanSize',
      operatorCostPercentage: 'OperatorCostPercentage',
      operatorCostSum: 'OperatorCostSum',
      patternCreationTime: 'PatternCreationTime',
      patternId: 'PatternId',
      peakMemoryPercentage: 'PeakMemoryPercentage',
      peakMemorySum: 'PeakMemorySum',
      queryCount: 'QueryCount',
      queryTimePercentage: 'QueryTimePercentage',
      queryTimeSum: 'QueryTimeSum',
      SQLPattern: 'SQLPattern',
      scanCostPercentage: 'ScanCostPercentage',
      scanCostSum: 'ScanCostSum',
      scanSizePercentage: 'ScanSizePercentage',
      scanSizeSum: 'ScanSizeSum',
      tables: 'Tables',
      user: 'User',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessIp: 'string',
      averageExecutionTime: 'number',
      averageOperatorCost: 'number',
      averagePeakMemory: 'number',
      averageQueryTime: 'number',
      averageScanCost: 'number',
      averageScanSize: 'number',
      blockable: 'boolean',
      failedCount: 'number',
      maxExecutionTime: 'number',
      maxOperatorCost: 'number',
      maxPeakMemory: 'number',
      maxQueryTime: 'number',
      maxScanCost: 'number',
      maxScanSize: 'number',
      operatorCostPercentage: 'number',
      operatorCostSum: 'number',
      patternCreationTime: 'string',
      patternId: 'string',
      peakMemoryPercentage: 'number',
      peakMemorySum: 'number',
      queryCount: 'number',
      queryTimePercentage: 'number',
      queryTimeSum: 'number',
      SQLPattern: 'string',
      scanCostPercentage: 'number',
      scanCostSum: 'number',
      scanSizePercentage: 'number',
      scanSizeSum: 'number',
      tables: 'string',
      user: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLPatternsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries on the current page.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The detailed information of the SQL patterns.
   */
  patternDetails?: DescribeSQLPatternsResponseBodyPatternDetails[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 6BE0EDD1-0DE6-3EB6-81BF-BFE4F2******
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      patternDetails: 'PatternDetails',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      patternDetails: { 'type': 'array', 'itemType': DescribeSQLPatternsResponseBodyPatternDetails },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.patternDetails)) {
      $dara.Model.validateArray(this.patternDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

