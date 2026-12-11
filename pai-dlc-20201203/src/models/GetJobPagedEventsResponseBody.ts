// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EventInfo } from "./EventInfo";


export class GetJobPagedEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The end time of the event query. The time is in UTC.
   * 
   * @example
   * 2020-11-08T18:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The list of job events returned in this query.
   */
  events?: EventInfo[];
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * dlcxxxxxx
   */
  jobId?: string;
  /**
   * @remarks
   * The offset of the last event returned in this query.
   * 
   * @example
   * 109
   */
  latestEventOffest?: number;
  /**
   * @remarks
   * The number of events returned in this query.
   * 
   * @example
   * 100
   */
  maxLines?: number;
  /**
   * @remarks
   * The list of requested pod IDs.
   */
  pods?: string[];
  /**
   * @remarks
   * The ID of the request, which can be used for troubleshooting and support.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the events are sorted in descending order. Valid values:
   * 
   * - **true**: The events are sorted in descending order.
   * - **false**: The events are sorted in ascending order.
   */
  reverse?: boolean;
  /**
   * @remarks
   * The start time of the event query. The time is in UTC.
   * 
   * @example
   * 2020-11-08T16:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The total number of events that match the query.
   * 
   * @example
   * 1000
   */
  totalEventsCount?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      events: 'Events',
      jobId: 'JobId',
      latestEventOffest: 'LatestEventOffest',
      maxLines: 'MaxLines',
      pods: 'Pods',
      requestId: 'RequestId',
      reverse: 'Reverse',
      startTime: 'StartTime',
      totalEventsCount: 'TotalEventsCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      events: { 'type': 'array', 'itemType': EventInfo },
      jobId: 'string',
      latestEventOffest: 'number',
      maxLines: 'number',
      pods: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
      reverse: 'boolean',
      startTime: 'string',
      totalEventsCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    if(Array.isArray(this.pods)) {
      $dara.Model.validateArray(this.pods);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

