// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPodPagedEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the time range for the query. Events within the [StartTime, EndTime) range are queried. The time is in UTC. If the job is running, the default value is the current time. If the job has finished or stopped, the default value is the end time of the job.
   * 
   * @example
   * 2020-11-08T18:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The search keyword. If this parameter is specified, the filtered events are returned. By default, this parameter is empty and all events are retrieved.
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
   * The bias for paging in the paged query of events. The starting value is 0. Default value: 0.
   * 
   * @example
   * 10
   */
  offset?: number;
  /**
   * @remarks
   * The list of UIDs of the historical nodes to query. If this parameter is left empty, the events of the current pod and historical pods are queried by default. Multiple UIDs are concatenated into a string with commas (,).
   * 
   * @example
   * 5e4afefa-cc1e-49cf-bc87-xxxx,3ba4f9de-c4a8-45d3-972a-75645bxxxx
   */
  podUids?: string;
  /**
   * @remarks
   * Specifies whether to search logs in reverse order. If this parameter is set to true, logs with an offset less than the specified value are searched, and the returned logs are sorted in reverse chronological order. If this parameter is set to false, logs are returned in normal order.
   */
  reverse?: boolean;
  /**
   * @remarks
   * The start time of the time range for the query. Events within the [StartTime, EndTime) range are queried. If this parameter is left empty, the start time of the job is used by default.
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
      podUids: 'PodUids',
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
      podUids: 'string',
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

