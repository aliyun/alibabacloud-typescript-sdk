// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListTasksResponseBodyItems extends $dara.Model {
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
   * The ID of the identification task.
   * 
   * @example
   * 452801
   */
  id?: number;
  /**
   * @remarks
   * Indicates whether incremental scan is enabled for the task. A value of true indicates that incremental scan is enabled, and a value of false indicates that it is disabled.
   */
  incrementScan?: boolean;
  /**
   * @remarks
   * The ID of the data asset instance. This operation returns the name of the bucket associated with the task.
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
   * The end time of the last run. The value is a UNIX timestamp in milliseconds. This parameter is empty if the end time is not recorded.
   * 
   * @example
   * 1797555600000
   */
  lastEndTime?: number;
  /**
   * @remarks
   * The end time of the last run, which corresponds to LastEndTime. The value is a UNIX timestamp in milliseconds. This parameter is empty if the end time is not recorded.
   * 
   * @example
   * 1797555600000
   */
  lastFinishTime?: number;
  /**
   * @remarks
   * The start time of the last run. The value is a UNIX timestamp in milliseconds. This parameter is empty if no run records are available.
   * 
   * @example
   * 1797552000000
   */
  lastStartTime?: number;
  /**
   * @remarks
   * The name of the identification task. The task name is the bucket name.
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
   * The saved periodic scheduling configuration, returned as a JSON object string. After parsing, intervalType is a string and can be `EveryDay` (daily), `EveryWeek` (weekly), or `EveryMonth` (monthly). runHour and runMinute are integers. intervalDate is the day value within the period, ranging from 1 to 7 for weekly and 1 to 28 for monthly. For complete rules, see ScanPeriodConfig in SddpCreateTask.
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
   * The scheduling status of the identification task. Valid values: `1` (Enabled, which allows periodic scheduling) and `2` (Paused, during which no subsequent periodic tasks are generated). You can call the SddpUpdateTaskStatus operation to modify the status.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The saved scan scope, returned as a JSON object string. After parsing, type is an integer. A value of `0` indicates the entire bucket, and `1` indicates filtering by condition. bucketList is a string array. include and exclude are optional objects that contain the string keys path, prefix, and fileType. sampleRate and depth are optional integers. instantlyScan and incrementScan are booleans that record the immediate scan and incremental scan settings saved when the task is created or updated. For complete rules, see UnStructIdentifyRange in SddpCreateTask.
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

export class SddpListTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The OSS identification tasks on the current page.
   */
  items?: SddpListTasksResponseBodyItems[];
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': SddpListTasksResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

