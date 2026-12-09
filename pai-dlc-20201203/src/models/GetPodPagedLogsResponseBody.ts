// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ContainerInfo } from "./ContainerInfo";
import { LogInfo } from "./LogInfo";


export class GetPodPagedLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the container used to filter logs.
   * 
   * @example
   * pytorch
   */
  container?: string;
  /**
   * @remarks
   * The information about the containers that may be associated with the node.
   */
  containerInfo?: ContainerInfo;
  /**
   * @remarks
   * The end time of the current log query. The time is in UTC.
   * 
   * @example
   * 2023-11-09T16:00:00Z
   */
  endTime?: string;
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
   * The offset of the last log entry in the current query.
   * 
   * @example
   * 109
   */
  latestLogOffset?: number;
  /**
   * @remarks
   * The list of DLC job logs returned in the current query.
   */
  logs?: LogInfo[];
  /**
   * @remarks
   * The number of log entries returned in the current query.
   * 
   * @example
   * 100
   */
  maxLines?: number;
  /**
   * @remarks
   * The ID of the task node that contains the logs to query.
   * 
   * @example
   * dlcxxxxxx-master-0
   */
  podId?: string;
  /**
   * @remarks
   * The UIDs of the requested pods.
   */
  podUids?: string[];
  /**
   * @remarks
   * The request ID used for diagnostics and troubleshooting.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the logs are sorted in descending order. Valid values:
   * 
   * - **true**: The logs are sorted in descending order.
   * - **false**: The logs are sorted in ascending order.
   */
  reverse?: boolean;
  /**
   * @remarks
   * The start time of the current log query. The time is in UTC.
   * 
   * @example
   * 2023-11-08T16:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The total number of aggregated log entries in the current query.
   * 
   * @example
   * 1000
   */
  totalLogsCount?: number;
  static names(): { [key: string]: string } {
    return {
      container: 'Container',
      containerInfo: 'ContainerInfo',
      endTime: 'EndTime',
      jobId: 'JobId',
      latestLogOffset: 'LatestLogOffset',
      logs: 'Logs',
      maxLines: 'MaxLines',
      podId: 'PodId',
      podUids: 'PodUids',
      requestId: 'RequestId',
      reverse: 'Reverse',
      startTime: 'StartTime',
      totalLogsCount: 'TotalLogsCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      container: 'string',
      containerInfo: ContainerInfo,
      endTime: 'string',
      jobId: 'string',
      latestLogOffset: 'number',
      logs: { 'type': 'array', 'itemType': LogInfo },
      maxLines: 'number',
      podId: 'string',
      podUids: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
      reverse: 'boolean',
      startTime: 'string',
      totalLogsCount: 'number',
    };
  }

  validate() {
    if(this.containerInfo && typeof (this.containerInfo as any).validate === 'function') {
      (this.containerInfo as any).validate();
    }
    if(Array.isArray(this.logs)) {
      $dara.Model.validateArray(this.logs);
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

