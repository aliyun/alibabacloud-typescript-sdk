// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EventInfo } from "./EventInfo";


export class GetPodPagedEventsResponseBody extends $dara.Model {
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
   * The offset of the last event in this query.
   * 
   * @example
   * 109
   */
  latestEventOffset?: number;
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
   * The ID of the job node to which the events to be queried belong.
   * 
   * @example
   * dlcxxxxxx-master-0
   */
  podId?: string;
  /**
   * @remarks
   * The list of pod UIDs in the request.
   */
  podUids?: string[];
  /**
   * @remarks
   * The request ID, which is used for diagnostics and troubleshooting.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether to sort events in descending order. Valid values:
   * 
   *   - **true**: Sorts events in descending order.
   *   - **false**: Sorts events in ascending order.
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
   * The total number of events that match this query.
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
      latestEventOffset: 'LatestEventOffset',
      maxLines: 'MaxLines',
      podId: 'PodId',
      podUids: 'PodUids',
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
      latestEventOffset: 'number',
      maxLines: 'number',
      podId: 'string',
      podUids: { 'type': 'array', 'itemType': 'string' },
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
    if(Array.isArray(this.podUids)) {
      $dara.Model.validateArray(this.podUids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

