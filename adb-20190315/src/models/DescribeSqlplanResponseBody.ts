// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLPlanResponseBodyDetail extends $dara.Model {
  /**
   * @remarks
   * The total time consumed by operators to process data units when the target SQL statement is executed. This value is accumulated across multiple servers and threads, in milliseconds.
   * 
   * @example
   * 6100
   */
  CPUTime?: number;
  /**
   * @remarks
   * The IP address of the client that submitted the target SQL statement.
   * 
   * @example
   * 172.16.***.***
   */
  clientIP?: string;
  /**
   * @remarks
   * The name of the database where the target SQL statement is executed.
   * 
   * @example
   * adb_demo
   */
  database?: string;
  /**
   * @remarks
   * The total number of output rows of the target SQL statement.
   * 
   * @example
   * 1
   */
  outputRows?: number;
  /**
   * @remarks
   * The total output data size of the target SQL statement, in bytes.
   * 
   * @example
   * 9
   */
  outputSize?: number;
  /**
   * @remarks
   * The peak memory usage when the target SQL statement is executed, in bytes.
   * 
   * @example
   * 441802
   */
  peakMemory?: number;
  /**
   * @remarks
   * The time consumed to generate the execution plan for the target SQL statement, in milliseconds.
   * 
   * @example
   * 86
   */
  planningTime?: number;
  /**
   * @remarks
   * The queuing time for executing the target SQL statement, in milliseconds.
   * 
   * @example
   * 0
   */
  queuedTime?: number;
  /**
   * @remarks
   * The SQL statement.
   * 
   * @example
   * INSERT OVERWRITE INTO hdfs_import_external\nSELECT *\nFROM adb_hdfs_import_source
   */
  SQL?: string;
  /**
   * @remarks
   * The start time of the execution of the target SQL statement. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1622102683243
   */
  startTime?: string;
  /**
   * @remarks
   * The final execution state of the target SQL statement. Valid values:
   * * FINISHED: completed
   * * FAILED: failed
   * 
   * @example
   * FINISHED
   */
  state?: string;
  /**
   * @remarks
   * The total number of stages included in the target SQL statement.
   * 
   * @example
   * 4
   */
  totalStage?: number;
  /**
   * @remarks
   * The total number of tasks included in the target SQL statement.
   * 
   * @example
   * 4
   */
  totalTask?: number;
  /**
   * @remarks
   * The total execution time of the target SQL statement, in milliseconds.
   * 
   * @example
   * 2340
   */
  totalTime?: number;
  /**
   * @remarks
   * The username of the user who submitted the target SQL statement.
   * 
   * @example
   * test_acc
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      CPUTime: 'CPUTime',
      clientIP: 'ClientIP',
      database: 'Database',
      outputRows: 'OutputRows',
      outputSize: 'OutputSize',
      peakMemory: 'PeakMemory',
      planningTime: 'PlanningTime',
      queuedTime: 'QueuedTime',
      SQL: 'SQL',
      startTime: 'StartTime',
      state: 'State',
      totalStage: 'TotalStage',
      totalTask: 'TotalTask',
      totalTime: 'TotalTime',
      user: 'User',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CPUTime: 'number',
      clientIP: 'string',
      database: 'string',
      outputRows: 'number',
      outputSize: 'number',
      peakMemory: 'number',
      planningTime: 'number',
      queuedTime: 'number',
      SQL: 'string',
      startTime: 'string',
      state: 'string',
      totalStage: 'number',
      totalTask: 'number',
      totalTime: 'number',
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

export class DescribeSQLPlanResponseBodyStageList extends $dara.Model {
  /**
   * @remarks
   * The average CPU time of the stage across all compute nodes, in milliseconds.
   * 
   * @example
   * 5984
   */
  CPUTimeAvg?: number;
  /**
   * @remarks
   * The maximum CPU time of the stage across all compute nodes, in milliseconds.
   * 
   * @example
   * 5984
   */
  CPUTimeMax?: number;
  /**
   * @remarks
   * The minimum CPU time of the stage across all compute nodes, in milliseconds.
   * 
   * @example
   * 47
   */
  CPUTimeMin?: number;
  /**
   * @remarks
   * The average input data size across all compute nodes for the stage, in bytes.
   * 
   * @example
   * 173
   */
  inputSizeAvg?: number;
  /**
   * @remarks
   * The maximum input data size across all compute nodes for the stage, in bytes.
   * 
   * @example
   * 173
   */
  inputSizeMax?: number;
  /**
   * @remarks
   * The minimum input data size across all compute nodes for the stage, in bytes.
   * 
   * @example
   * 173
   */
  inputSizeMin?: number;
  /**
   * @remarks
   * The total operator duration within the stage, which is equivalent to the CPU time of the stage and is active in identifying which parts of the query consume more compute resources, in milliseconds.
   * 
   * @example
   * 5984
   */
  operatorCost?: number;
  /**
   * @remarks
   * The peak memory usage when the target SQL statement is executed, in bytes.
   * 
   * @example
   * 74208
   */
  peakMemory?: number;
  /**
   * @remarks
   * The average scanned data size across all storage nodes for stages with data scan operators, in bytes.
   * 
   * @example
   * 0
   */
  scanSizeAvg?: number;
  /**
   * @remarks
   * The maximum scanned data size across all storage nodes for stages with data scan operators, in bytes.
   * 
   * @example
   * 0
   */
  scanSizeMax?: number;
  /**
   * @remarks
   * The minimum scanned data size across all storage nodes for stages with data scan operators, in bytes.
   * 
   * @example
   * 0
   */
  scanSizeMin?: number;
  /**
   * @remarks
   * The average time consumed to read data across all storage nodes for stages with data scan operators, in milliseconds.
   * 
   * @example
   * 0
   */
  scanTimeAvg?: number;
  /**
   * @remarks
   * The maximum time consumed to read data across all storage nodes for stages with data scan operators, in milliseconds.
   * 
   * @example
   * 0
   */
  scanTimeMax?: number;
  /**
   * @remarks
   * The minimum time consumed to read data across all storage nodes for stages with data scan operators, in milliseconds.
   * 
   * @example
   * 0
   */
  scanTimeMin?: number;
  /**
   * @remarks
   * The stage ID.
   * 
   * @example
   * 1
   */
  stageId?: number;
  /**
   * @remarks
   * The final execution state of the plan stage. Valid values:
   * * FINISHED: completed
   * * CANCELED: canceled
   * * ABORTED: aborted
   * * FAILED: failed
   * 
   * @example
   * FINISHED
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      CPUTimeAvg: 'CPUTimeAvg',
      CPUTimeMax: 'CPUTimeMax',
      CPUTimeMin: 'CPUTimeMin',
      inputSizeAvg: 'InputSizeAvg',
      inputSizeMax: 'InputSizeMax',
      inputSizeMin: 'InputSizeMin',
      operatorCost: 'OperatorCost',
      peakMemory: 'PeakMemory',
      scanSizeAvg: 'ScanSizeAvg',
      scanSizeMax: 'ScanSizeMax',
      scanSizeMin: 'ScanSizeMin',
      scanTimeAvg: 'ScanTimeAvg',
      scanTimeMax: 'ScanTimeMax',
      scanTimeMin: 'ScanTimeMin',
      stageId: 'StageId',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CPUTimeAvg: 'number',
      CPUTimeMax: 'number',
      CPUTimeMin: 'number',
      inputSizeAvg: 'number',
      inputSizeMax: 'number',
      inputSizeMin: 'number',
      operatorCost: 'number',
      peakMemory: 'number',
      scanSizeAvg: 'number',
      scanSizeMax: 'number',
      scanSizeMin: 'number',
      scanTimeAvg: 'number',
      scanTimeMax: 'number',
      scanTimeMin: 'number',
      stageId: 'number',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLPlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed execution information of the target SQL statement.
   */
  detail?: DescribeSQLPlanResponseBodyDetail;
  /**
   * @remarks
   * The detailed raw data of the SQL plan.
   * 
   * @example
   * {\"queryId\":\"20210527_160443_10581_hdhzr\",\"session\":{\"queryId\":\"20210527_160443_10581_hdhzr\",\"hasSharedStage\":false,\"parentId\":0}}
   */
  originInfo?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 22D6DEF0-CBC7-4388-A41C-D5FD62******
   */
  requestId?: string;
  /**
   * @remarks
   * The list of plan stage information.
   */
  stageList?: DescribeSQLPlanResponseBodyStageList[];
  static names(): { [key: string]: string } {
    return {
      detail: 'Detail',
      originInfo: 'OriginInfo',
      requestId: 'RequestId',
      stageList: 'StageList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: DescribeSQLPlanResponseBodyDetail,
      originInfo: 'string',
      requestId: 'string',
      stageList: { 'type': 'array', 'itemType': DescribeSQLPlanResponseBodyStageList },
    };
  }

  validate() {
    if(this.detail && typeof (this.detail as any).validate === 'function') {
      (this.detail as any).validate();
    }
    if(Array.isArray(this.stageList)) {
      $dara.Model.validateArray(this.stageList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

