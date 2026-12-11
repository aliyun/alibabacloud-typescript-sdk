// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobPagedEventsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query range. Events within the [StartTime, EndTime) range are queried. The time is in UTC. If the task is running, the default value is the current time. If the task has finished or stopped, the default value is the end time of the task.
   * 
   * @example
   * 2020-11-08T18:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The search keyword. If you specify this parameter, the filtered events are returned. Default value: empty. If this parameter is left empty, all events are returned.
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
   * The offset for the paging query of events. Valid values start from 0. Default value: 0.
   * 
   * @example
   * 10
   */
  offset?: number;
  /**
   * @remarks
   * The IDs of the pods to query. Separate multiple pod IDs with commas (,). Default value: empty. If this parameter is left empty, events of all nodes are returned.
   * 
   * @example
   * dlcxxxxxxx-master-0,dlcxxxxxxx-worker-0
   */
  pods?: string;
  /**
   * @remarks
   * Specifies whether to search logs in reverse order. If you set this parameter to true, logs with an offset less than the specified value are searched, and the returned logs are sorted in reverse chronological order. If you set this parameter to false, logs are returned in chronological order.
   */
  reverse?: boolean;
  /**
   * @remarks
   * The start time of the query range. Events within the [StartTime, EndTime) range are queried. Default value: the start time of the task.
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

