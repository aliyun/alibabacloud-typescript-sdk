// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EventInfo } from "./EventInfo";


export class GetPodContextEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of context events retrieved in this query.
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
   * The ID of the task node to which the queried event belongs.
   * 
   * @example
   * dlcxxxxxx-master-0
   */
  podId?: string;
  /**
   * @remarks
   * The ID of the request, which is used for diagnostics and troubleshooting.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      events: 'Events',
      jobId: 'JobId',
      podId: 'PodId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      events: { 'type': 'array', 'itemType': EventInfo },
      jobId: 'string',
      podId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.events)) {
      $dara.Model.validateArray(this.events);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

