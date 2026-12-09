// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPodPagedLogsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters logs by specified containers. Separate multiple container names with commas (,).
   * 
   * @example
   * pytorch,aimaster-worker
   */
  containers?: string;
  /**
   * @remarks
   * The end time of the time range for the query. The system queries logs within the [StartTime, EndTime) range. The time is in UTC. If the job is running, the default value is the current time. If the job has finished or stopped, the default value is the end time of the job.
   * 
   * @example
   * 2026-11-09T16:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * Specifies whether to ignore log truncation. If you set this parameter to false, single log entries that exceed a specific length threshold are truncated. If you set this parameter to true, no log entries are truncated, but the logs may be returned early.
   * 
   * @example
   * true
   */
  ignoreTruncate?: boolean;
  /**
   * @remarks
   * The keyword for search. If this parameter is not empty, only logs that contain the keyword are returned. Default value: empty, which means all logs are retrieved. For more information about search rules, see [View task logs](https://www.alibabacloud.com/help/en/pai/view-training-jobs#2d60e12b946si).
   * 
   * @example
   * Error
   */
  keyWords?: string;
  /**
   * @remarks
   * The number of log lines to return for a paging query of logs. Valid values: 0 to 500. Default value: 100. A larger value results in a longer response time. Recommended value: 100.
   * 
   * @example
   * 100
   */
  maxLines?: number;
  /**
   * @remarks
   * The offset for the paging query of logs. The starting value is 0. Default value: 0.
   * 
   * @example
   * 10
   */
  offset?: number;
  /**
   * @remarks
   * The UIDs of the historical nodes to aggregate. If you leave this parameter empty, the system queries the aggregate logs of the current pod and historical pods by default. Separate multiple UIDs with commas (,).
   * 
   * @example
   * 5e4afefa-cc1e-49cf-bc87-xxxx,3ba4f9de-c4a8-45d3-972a-75645bxxxx
   */
  podUids?: string;
  /**
   * @remarks
   * Specifies whether to search logs in reverse order. If this parameter is set to true, the system searches for logs with an offset less than the specified value and returns the logs in reverse chronological order. If this parameter is set to false, the logs are returned in normal chronological order.
   * 
   * @example
   * false
   */
  reverse?: boolean;
  /**
   * @remarks
   * The log source. Valid values:
   * - stdout: Standard output. 
   * - stderr: Standard error.
   * If this parameter is left empty, logs from all sources are returned.
   * 
   * @example
   * stderr
   */
  source?: string;
  /**
   * @remarks
   * The start time of the time range for the query. The system queries logs within the [StartTime, EndTime) range. If this parameter is left empty, the start time of the job is used by default.
   * 
   * @example
   * 2026-11-08T16:00:00Z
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
      podUids: 'PodUids',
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
      podUids: 'string',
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

