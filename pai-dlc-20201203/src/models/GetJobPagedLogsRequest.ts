// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobPagedLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The names of the containers whose logs you want to filter. Separate multiple container names with commas (,).
   * 
   * @example
   * pytorch,aimaster-worker
   */
  containers?: string;
  /**
   * @remarks
   * The end time of the time range for the query. The system queries logs within the [StartTime, EndTime) time range. The time must be in UTC.
   * If the job is running, the default value is the current time. If the job is completed or stopped, the default value is the end time of the job.
   * 
   * @example
   * 2023-08-29T6:20:27Z
   */
  endTime?: string;
  /**
   * @remarks
   * Specifies whether to ignore log truncation. If this parameter is set to false, single log entries that exceed a specific length threshold are truncated in the response. If this parameter is set to true, no logs are truncated, but the logs may be returned in advance.
   * 
   * @example
   * true
   */
  ignoreTruncate?: boolean;
  /**
   * @remarks
   * The keyword used for search. If this parameter is not empty, only logs that contain the keyword are returned. The default value is empty, which means all logs are retrieved. For more information about search rules, see [View node logs](https://www.alibabacloud.com/help/en/pai/view-training-jobs#2d60e12b946si).
   * 
   * @example
   * Error
   */
  keyWords?: string;
  /**
   * @remarks
   * The number of log entries to return for paging in a paged query of logs. Valid values: 0 to 500. Default value: 100. A larger value results in a longer response time. The recommended value is 100.
   * 
   * @example
   * 100
   */
  maxLines?: number;
  /**
   * @remarks
   * The bias for paging in a paged query of logs. The starting value is 0. Default value: 0.
   * 
   * @example
   * 10
   */
  offset?: number;
  /**
   * @remarks
   * The IDs of the pods whose logs are to be aggregated. Separate multiple pod IDs with commas (,). If this parameter is left empty, the aggregated logs of all nodes are returned.
   * 
   * @example
   * dlcxxxxxxx-master-0,dlcxxxxxxx-worker-0
   */
  pods?: string;
  /**
   * @remarks
   * Specifies whether to search logs in reverse order. If this parameter is set to true, the system searches for logs with an offset less than the specified value and returns the logs in reverse chronological order. If this parameter is set to false, the logs are returned in normal chronological order.
   * 
   * @example
   * true
   */
  reverse?: boolean;
  /**
   * @remarks
   * The log source. Valid values:
   * - stdout: standard output. 
   * - stderr: standard error.
   * - Empty: all sources.
   * 
   * @example
   * stdout
   */
  source?: string;
  /**
   * @remarks
   * The start time of the time range for the query. The system queries logs within the [StartTime, EndTime) time range. The time must be in UTC.
   * If this parameter is left empty, the default value is the start time of the job.
   * 
   * @example
   * 2023-08-29T4:20:27Z
   */
  startTime?: string;
  /**
   * @remarks
   * The temporary token used for authentication.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9*****
   */
  token?: string;
  static names(): { [key: string]: string } {
    return {
      containers: 'Containers',
      endTime: 'EndTime',
      ignoreTruncate: 'IgnoreTruncate',
      keyWords: 'KeyWords',
      maxLines: 'MaxLines',
      offset: 'Offset',
      pods: 'Pods',
      reverse: 'Reverse',
      source: 'Source',
      startTime: 'StartTime',
      token: 'Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containers: 'string',
      endTime: 'string',
      ignoreTruncate: 'boolean',
      keyWords: 'string',
      maxLines: 'number',
      offset: 'number',
      pods: 'string',
      reverse: 'boolean',
      source: 'string',
      startTime: 'string',
      token: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

