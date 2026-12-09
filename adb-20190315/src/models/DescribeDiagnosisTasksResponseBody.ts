// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDiagnosisTasksResponseBodyTaskList extends $dara.Model {
  /**
   * @remarks
   * The ratio of the accumulated time consumed by all operators of the task divided by the task parallelism to the ElapsedTime. This ratio can be used to determine whether the task is genuinely time-consuming. A larger ratio indicates that the task spends most of its time actually executing computing tasks. A smaller ratio indicates that the task spends most of its time waiting to be scheduled or being blocked for other reasons.
   * 
   * @example
   * 0.89
   */
  computeTimeRatio?: string;
  /**
   * @remarks
   * The parallelism of the task execution.
   * 
   * @example
   * 16
   */
  drivers?: string;
  /**
   * @remarks
   * The duration from the creation to the completion of the task. Unit: milliseconds.
   * 
   * @example
   * 456
   */
  elapsedTime?: number;
  /**
   * @remarks
   * The amount of input data for the task. Unit: bytes.
   * 
   * @example
   * 123
   */
  inputDataSize?: number;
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
   * The total time consumed by operators of the task on a specific node. This is the accumulated value across multiple threads and can be used to determine whether long-tail computing exists. Unit: milliseconds.
   * 
   * @example
   * 3
   */
  operatorCost?: number;
  /**
   * @remarks
   * The amount of output data for the task. Unit: bytes.
   * 
   * @example
   * 123
   */
  outputDataSize?: number;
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
   * The peak memory usage of the task. Unit: bytes.
   * 
   * @example
   * 234
   */
  peakMemory?: number;
  /**
   * @remarks
   * The queuing time before the task is executed. Unit: milliseconds.
   * 
   * @example
   * 12
   */
  queuedTime?: string;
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
   * The amount of scanned data for the task. Unit: bytes.
   * 
   * @example
   * 123
   */
  scanDataSize?: number;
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
   * The final execution status of the task. Valid values:
   * 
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
   * The timestamp when the task was created.
   * 
   * @example
   * 2022-12-12 00:00:12
   */
  taskCreateTime?: number;
  /**
   * @remarks
   * The timestamp when the task actually ended.
   * 
   * @example
   * 2022-12-22 00:00:00
   */
  taskEndTime?: number;
  /**
   * @remarks
   * The IP address of the machine where the task is executed.
   * 
   * @example
   * 192.168.XX.XX
   */
  taskHost?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 22568****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      computeTimeRatio: 'ComputeTimeRatio',
      drivers: 'Drivers',
      elapsedTime: 'ElapsedTime',
      inputDataSize: 'InputDataSize',
      inputRows: 'InputRows',
      operatorCost: 'OperatorCost',
      outputDataSize: 'OutputDataSize',
      outputRows: 'OutputRows',
      peakMemory: 'PeakMemory',
      queuedTime: 'QueuedTime',
      scanCost: 'ScanCost',
      scanDataSize: 'ScanDataSize',
      scanRows: 'ScanRows',
      state: 'State',
      taskCreateTime: 'TaskCreateTime',
      taskEndTime: 'TaskEndTime',
      taskHost: 'TaskHost',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeTimeRatio: 'string',
      drivers: 'string',
      elapsedTime: 'number',
      inputDataSize: 'number',
      inputRows: 'number',
      operatorCost: 'number',
      outputDataSize: 'number',
      outputRows: 'number',
      peakMemory: 'number',
      queuedTime: 'string',
      scanCost: 'number',
      scanDataSize: 'number',
      scanRows: 'number',
      state: 'string',
      taskCreateTime: 'number',
      taskEndTime: 'number',
      taskHost: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDiagnosisTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F0983B43-B2EC-536A-8791-142B5CF1E9B6
   */
  requestId?: string;
  /**
   * @remarks
   * The subtask list.
   */
  taskList?: DescribeDiagnosisTasksResponseBodyTaskList[];
  /**
   * @remarks
   * The total number of tasks in a specific stage.
   * 
   * @example
   * 33
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      taskList: 'TaskList',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      taskList: { 'type': 'array', 'itemType': DescribeDiagnosisTasksResponseBodyTaskList },
      totalCount: 'number',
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

