// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPodPagedLogsRequest extends $dara.Model {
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
   * The end time of the time range for the query. Logs within the [StartTime, EndTime) range are queried. The time is in UTC. If the job is running, the default value is the current time. If the job has finished or stopped, the default value is the end time of the job.
   * 
   * @example
   * 2026-11-09T16:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * Specifies whether to ignore log truncation. If this parameter is set to false, single log entries that exceed a specific length threshold are truncated in the response. If this parameter is set to true, no log entries are truncated, but the logs may be returned early.
   * 
   * @example
   * true
   */
  ignoreTruncate?: boolean;
  /**
   * @remarks
   * The keyword for search. If this parameter is not empty, only logs that contain the keyword are returned. By default, this parameter is empty, and all logs are returned. For more information about search rules, see [View job logs](https://www.alibabacloud.com/help/en/pai/view-training-jobs#2d60e12b946si).
   * 
   * @example
   * Error
   */
  keyWords?: string;
  /**
   * @remarks
   * The number of log lines to return in a paginated log query. Valid values: 0 to 500. Default value: 100. A larger value results in a longer response time. The recommended value is 100.
   * 
   * @example
   * 100
   */
  maxLines?: number;
  /**
   * @remarks
   * The offset for paginated log queries. The starting value is 0. Default value: 0.
   * 
   * @example
   * 10
   */
  offset?: number;
  /**
   * @remarks
   * The list of UIDs of historical nodes to be aggregated. If this parameter is left empty, the aggregated logs of the current pod and historical pods are queried by default. Separate multiple UIDs with commas (,).
   * 
   * @example
   * 5e4afefa-cc1e-49cf-bc87-xxxx,3ba4f9de-c4a8-45d3-972a-75645bxxxx
   */
  podUids?: string;
  /**
   * @remarks
   * Specifies whether to search logs in reverse order. If this parameter is set to true, logs with an offset less than the specified value are searched, and the returned logs are sorted in reverse chronological order. If this parameter is set to false, logs are returned in normal order.
   * 
   * @example
   * false
   */
  reverse?: boolean;
  /**
   * @remarks
   * The log source. Valid values:
   *      - stdout: standard output. 
   *      - stderr: standard error.
   *      If this parameter is left empty, logs from all sources are returned.
   * 
   * @example
   * stderr
   */
  source?: string;
  /**
   * @remarks
   * The start time of the time range for the query. Logs within the [StartTime, EndTime) range are queried. If this parameter is left empty, the start time of the job is used by default.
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

