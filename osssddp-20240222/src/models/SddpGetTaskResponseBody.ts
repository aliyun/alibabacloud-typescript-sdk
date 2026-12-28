// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpGetTaskResponseBodyTaskDetail extends $dara.Model {
  /**
   * @remarks
   * The number of concurrent scans configured for the task.
   * 
   * @example
   * 4
   */
  concurrency?: number;
  /**
   * @remarks
   * The time when the task was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1797552000000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The ID of the recognition task.
   * 
   * @example
   * 452801
   */
  id?: number;
  /**
   * @remarks
   * Specifies whether incremental scan is enabled for the task. A value of true indicates that incremental scan is enabled. A value of false indicates that incremental scan is disabled.
   */
  incrementScan?: boolean;
  /**
   * @remarks
   * The ID of the data asset instance. This operation returns the name of the bucket that corresponds to the task.
   * 
   * @example
   * example-archive
   */
  instanceId?: string;
  /**
   * @remarks
   * The saved immediate scan option. A value of true indicates that immediate scheduling is required when the configuration is saved.
   */
  instantlyScan?: boolean;
  /**
   * @remarks
   * The end time of the last run. The value is a UNIX timestamp in milliseconds. If the end time is not recorded, the value is empty.
   * 
   * @example
   * 1797555600000
   */
  lastEndTime?: number;
  /**
   * @remarks
   * The completion time of the last run, which corresponds to LastEndTime. The value is a UNIX timestamp in milliseconds. If the completion time is not recorded, the value is empty.
   * 
   * @example
   * 1797555600000
   */
  lastFinishTime?: number;
  /**
   * @remarks
   * The start time of the last run. The value is a UNIX timestamp in milliseconds. If no run records exist, the value is empty.
   * 
   * @example
   * 1797552000000
   */
  lastStartTime?: number;
  /**
   * @remarks
   * The name of the recognition task, which is the bucket name.
   * 
   * @example
   * example-archive
   */
  name?: string;
  /**
   * @remarks
   * The ID of the OSS region.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The saved periodic scheduling configuration, returned as a JSON object string. After parsing, intervalType is a string and can be EveryDay, EveryWeek, or EveryMonth. runHour and runMinute are integers. intervalDate is the date value within the period, ranging from 1 to 7 for weekly schedules and 1 to 28 for monthly schedules. For complete rules, see ScanPeriodConfig in SddpCreateTask.
   * 
   * ```json
   * {
   *   "intervalType": "EveryWeek",
   *   "intervalDate": "1",
   *   "runHour": 2,
   *   "runMinute": 0
   * }
   * ```
   * 
   * @example
   * {"intervalType":"EveryDay","runHour":2,"runMinute":0}
   */
  scanPeriodConfig?: string;
  /**
   * @remarks
   * The scheduling switch of the recognition task. A value of 1 indicates that the task is enabled and allows periodic scheduling. A value of 2 indicates that the task is paused, and no subsequent periodic tasks are generated during the pause. You can modify the status by calling SddpUpdateTaskStatus.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The saved scan scope, returned as a JSON object string. After parsing, type is an integer. A value of 0 indicates the entire bucket, and 1 indicates filtering by conditions. bucketList is a string array. include and exclude are optional objects that contain the string keys path, prefix, and fileType. sampleRate and depth are optional integers. instantlyScan and incrementScan are booleans that record the immediate scan and incremental scan settings saved when the task is created or updated. For complete rules, see UnStructIdentifyRange in SddpCreateTask.
   * 
   * ```json
   * {
   *   "type": 1,
   *   "bucketList": [
   *     "example-archive"
   *   ],
   *   "include": {
   *     "path": "reports",
   *     "fileType": ".pdf,.csv"
   *   },
   *   "exclude": {
   *     "path": "reports/archive"
   *   },
   *   "sampleRate": 100,
   *   "depth": 3,
   *   "instantlyScan": false,
   *   "incrementScan": true
   * }
   * ```
   * 
   * @example
   * {"type":0,"bucketList":["example-archive"]}
   */
  unStructIdentifyRange?: string;
  static names(): { [key: string]: string } {
    return {
      concurrency: 'Concurrency',
      gmtCreate: 'GmtCreate',
      id: 'Id',
      incrementScan: 'IncrementScan',
      instanceId: 'InstanceId',
      instantlyScan: 'InstantlyScan',
      lastEndTime: 'LastEndTime',
      lastFinishTime: 'LastFinishTime',
      lastStartTime: 'LastStartTime',
      name: 'Name',
      regionId: 'RegionId',
      scanPeriodConfig: 'ScanPeriodConfig',
      status: 'Status',
      unStructIdentifyRange: 'UnStructIdentifyRange',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrency: 'number',
      gmtCreate: 'number',
      id: 'number',
      incrementScan: 'boolean',
      instanceId: 'string',
      instantlyScan: 'boolean',
      lastEndTime: 'number',
      lastFinishTime: 'number',
      lastStartTime: 'number',
      name: 'string',
      regionId: 'string',
      scanPeriodConfig: 'string',
      status: 'number',
      unStructIdentifyRange: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpGetTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The task details, including the scheduling configuration, scan scope, enabling status, and run time.
   */
  taskDetail?: SddpGetTaskResponseBodyTaskDetail;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      taskDetail: 'TaskDetail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      taskDetail: SddpGetTaskResponseBodyTaskDetail,
    };
  }

  validate() {
    if(this.taskDetail && typeof (this.taskDetail as any).validate === 'function') {
      (this.taskDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

