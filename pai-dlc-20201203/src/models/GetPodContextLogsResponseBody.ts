// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { LogInfo } from "./LogInfo";


export class GetPodContextLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the job.
   * 
   * @example
   * dlcxxxxxx
   */
  jobId?: string;
  /**
   * @remarks
   * The list of DLC job logs returned by this query.
   */
  logs?: LogInfo[];
  /**
   * @remarks
   * The ID of the task node to which the log to be queried belongs.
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
      jobId: 'JobId',
      logs: 'Logs',
      podId: 'PodId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      logs: { 'type': 'array', 'itemType': LogInfo },
      podId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.logs)) {
      $dara.Model.validateArray(this.logs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

