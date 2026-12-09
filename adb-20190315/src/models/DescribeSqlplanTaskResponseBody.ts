// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLPlanTaskResponseBodyTaskList extends $dara.Model {
  /**
   * @remarks
   * The time elapsed from the creation to the completion of the task. Unit: milliseconds.
   * 
   * @example
   * 10
   */
  elapsedTime?: number;
  /**
   * @remarks
   * The number of input data rows for the task.
   * 
   * @example
   * 105
   */
  inputRows?: number;
  /**
   * @remarks
   * The amount of input data for the task. Unit: bytes.
   * 
   * @example
   * 3763
   */
  inputSize?: number;
  /**
   * @remarks
   * The total time consumed by operators of the task on a specific node. This is an accumulated value across multiple threads and can be used to determine whether long-tail computing exists. Unit: milliseconds.
   * 
   * @example
   * 3
   */
  operatorCost?: number;
  /**
   * @remarks
   * The number of output data rows for the task.
   * 
   * @example
   * 105
   */
  outputRows?: number;
  /**
   * @remarks
   * The amount of output data for the task. Unit: bytes.
   * 
   * @example
   * 945
   */
  outputSize?: number;
  /**
   * @remarks
   * The peak memory usage of the task on a specific node. Unit: bytes.
   * 
   * @example
   * 898576
   */
  peakMemory?: number;
  /**
   * @remarks
   * The time consumed to scan data for tasks with data sources. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  scanCost?: number;
  /**
   * @remarks
   * The number of scanned data rows for tasks with data sources.
   * 
   * @example
   * 0
   */
  scanRows?: number;
  /**
   * @remarks
   * The amount of scanned data for tasks with data sources. Unit: bytes.
   * 
   * @example
   * 0
   */
  scanSize?: number;
  /**
   * @remarks
   * The final execution state of the task. Valid values:
   * - FINISHED: The task is completed.
   * - CANCELED: The task is canceled.
   * - ABORTED: The task is aborted.
   * - FAILED: The task failed.
   * 
   * @example
   * FINISHED
   */
  state?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * 198877623
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      elapsedTime: 'ElapsedTime',
      inputRows: 'InputRows',
      inputSize: 'InputSize',
      operatorCost: 'OperatorCost',
      outputRows: 'OutputRows',
      outputSize: 'OutputSize',
      peakMemory: 'PeakMemory',
      scanCost: 'ScanCost',
      scanRows: 'ScanRows',
      scanSize: 'ScanSize',
      state: 'State',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elapsedTime: 'number',
      inputRows: 'number',
      inputSize: 'number',
      operatorCost: 'number',
      outputRows: 'number',
      outputSize: 'number',
      peakMemory: 'number',
      scanCost: 'number',
      scanRows: 'number',
      scanSize: 'number',
      state: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLPlanTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 1AD222E9-E606-4A42-BF6D-8A4442913CEF
   */
  requestId?: string;
  /**
   * @remarks
   * The list of tasks.
   */
  taskList?: DescribeSQLPlanTaskResponseBodyTaskList[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      taskList: 'TaskList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      taskList: { 'type': 'array', 'itemType': DescribeSQLPlanTaskResponseBodyTaskList },
    };
  }

  validate() {
    if(Array.isArray(this.taskList)) {
      $dara.Model.validateArray(this.taskList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

