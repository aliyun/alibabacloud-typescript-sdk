// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSiteMonitorExecutionPackageRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query interval, specified as a UNIX timestamp in milliseconds. If either StartTime or EndTime is not specified, the data from the last 10 minutes is queried.
   * 
   * @example
   * 1798011060000
   */
  endTime?: number;
  /**
   * @remarks
   * The source IP address of the detection point used for the task execution.
   * 
   * @example
   * 192.0.2.24
   */
  probeIp?: string;
  /**
   * @remarks
   * The start time of the query interval, specified as a UNIX timestamp in milliseconds. If either StartTime or EndTime is not specified, the data from the last 10 minutes is queried.
   * 
   * @example
   * 1798011000000
   */
  startTime?: number;
  /**
   * @remarks
   * The ID of the site monitoring task to query.
   * 
   * @example
   * 6f79d2a1-4b5c-48e2-9d13-0ac57f6b802e
   */
  taskId?: string;
  /**
   * @remarks
   * The transaction ID of a single execution of the site monitoring task.
   * 
   * @example
   * b2464c8e-91de-4a20-8f37-6c28e0a5791b
   */
  transactionId?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      probeIp: 'ProbeIp',
      startTime: 'StartTime',
      taskId: 'TaskId',
      transactionId: 'TransactionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      probeIp: 'string',
      startTime: 'number',
      taskId: 'string',
      transactionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

