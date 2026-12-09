// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobPagedEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the time range for the query. Events within the [StartTime, EndTime) interval are queried. The time is in UTC. If the job is running, the default value is the current time. If the job has finished or stopped, the default value is the end time of the job.
   * 
   * @example
   * 2020-11-08T18:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The search keyword. If this parameter is not empty, the searched events are returned. If this parameter is left empty, all events are returned.
   * 
   * @example
   * Error
   */
  keyWords?: string;
  /**
   * @remarks
   * The maximum number of events to return.
   * 
   * @example
   * 100
   */
  maxLines?: number;
  /**
   * @remarks
   * The offset for paging events. The starting value is 0. Default value: 0.
   * 
   * @example
   * 10
   */
  offset?: number;
  /**
   * @remarks
   * The IDs of the job pods to query. Separate multiple pod IDs with commas (,). If this parameter is left empty, events of all nodes are returned.
   * 
   * @example
   * dlcxxxxxxx-master-0,dlcxxxxxxx-worker-0
   */
  pods?: string;
  /**
   * @remarks
   * Specifies whether to search logs in reverse order. If this parameter is set to true, logs with an offset less than the specified offset are searched, and the returned logs are sorted in reverse chronological order. If this parameter is set to false, logs are returned in normal order.
   */
  reverse?: boolean;
  /**
   * @remarks
   * The start time of the time range for the query. Events within the [StartTime, EndTime) interval are queried. If this parameter is left empty, the start time of the job is used by default.
   * 
   * @example
   * 2020-11-08T16:00:00Z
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
      endTime: 'EndTime',
      keyWords: 'KeyWords',
      maxLines: 'MaxLines',
      offset: 'Offset',
      pods: 'Pods',
      reverse: 'Reverse',
      startTime: 'StartTime',
      token: 'Token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      keyWords: 'string',
      maxLines: 'number',
      offset: 'number',
      pods: 'string',
      reverse: 'boolean',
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

