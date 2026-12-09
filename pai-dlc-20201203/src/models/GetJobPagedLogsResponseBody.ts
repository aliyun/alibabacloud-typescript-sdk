// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ContainerInfo } from "./ContainerInfo";
import { LogInfo } from "./LogInfo";


export class GetJobPagedLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The information about the containers that may be involved in the node.
   */
  containerInfo?: ContainerInfo;
  /**
   * @remarks
   * The names of the containers whose logs are filtered. Separate multiple container names with commas (,).
   * 
   * @example
   * pytorch,aimaster-worker
   */
  containers?: string;
  /**
   * @remarks
   * The end time of the current log query. The time is in UTC.
   * 
   * @example
   * 2023-08-29T6:20:27Z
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
   * The list of DLC job logs returned in this query.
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
   * The list of requested pod IDs.
   */
  pods?: string[];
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
   * Specifies whether the logs are sorted in descending order. Valid values:
   * 
   * - **true**: The logs are sorted in descending order.
   * - **false**: The logs are sorted in ascending order.
   * 
   * @example
   * true
   */
  reverse?: boolean;
  /**
   * @remarks
   * The start time of the aggregated logs. The time is in UTC.
   * 
   * @example
   * 2023-08-29T4:20:27Z
   */
  startTime?: string;
  /**
   * @remarks
   * The total number of aggregated log entries that match the current query.
   * 
   * @example
   * 1000
   */
  totalLogsCount?: number;
  static names(): { [key: string]: string } {
    return {
      containerInfo: 'ContainerInfo',
      containers: 'Containers',
      endTime: 'EndTime',
      jobId: 'JobId',
      latestLogOffset: 'LatestLogOffset',
      logs: 'Logs',
      maxLines: 'MaxLines',
      pods: 'Pods',
      requestId: 'RequestId',
      reverse: 'Reverse',
      startTime: 'StartTime',
      totalLogsCount: 'TotalLogsCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerInfo: ContainerInfo,
      containers: 'string',
      endTime: 'string',
      jobId: 'string',
      latestLogOffset: 'number',
      logs: { 'type': 'array', 'itemType': LogInfo },
      maxLines: 'number',
      pods: { 'type': 'array', 'itemType': 'string' },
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
    if(Array.isArray(this.pods)) {
      $dara.Model.validateArray(this.pods);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

