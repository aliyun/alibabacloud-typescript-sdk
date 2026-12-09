// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeMaintenanceActionResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The creation time of the O&M event. The time is in the `yyyy-MM-ddTHH:mm:ssZ` format (UTC time).
   * 
   * @example
   * 2021-06-30T02:44:27Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The ID of the cluster involved in the O&M event.
   * 
   * @example
   * am-****************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The engine type of the database.
   * 
   * @example
   * analyticdb
   */
  DBType?: string;
  /**
   * @remarks
   * The database engine version number.
   * 
   * @example
   * 3.0
   */
  DBVersion?: string;
  /**
   * @remarks
   * The latest time within the adjustable range for the execution time of the O&M event. The time is in the `yyyy-MM-ddTHH:mm:ssZ` format (UTC time).
   * 
   * @example
   * 2021-07-04T15:59:59Z
   */
  deadline?: string;
  /**
   * @remarks
   * The ID of the O&M event.
   * 
   * @example
   * 11111
   */
  id?: number;
  /**
   * @remarks
   * The time when the switchover time of the O&M event is modified. The time is in the `yyyy-MM-ddTHH:mm:ssZ` format (UTC time).
   * 
   * @example
   * 2021-07-03T06:33:00Z
   */
  modifiedTime?: string;
  /**
   * @remarks
   * The preparation time required before the switchover of the O&M event. The time is in the `HH:mm:ss` format.
   * 
   * @example
   * 02:00:00
   */
  prepareInterval?: string;
  /**
   * @remarks
   * The region ID of the region where the O&M event occurs.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The execution result of the O&M event.
   * > This parameter is returned only when the value of `Status` is **FAILED** (the event is completed but the execution failed) or **CANCEL** (the event is canceled).
   * 
   * @example
   * autoCancel
   */
  resultInfo?: string;
  /**
   * @remarks
   * The time when the O&M event is executed in the background. The time is in the `yyyy-MM-ddTHH:mm:ssZ` format (UTC time).
   * 
   * @example
   * 2021-07-03T04:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the event.
   * - If you set `IsHistory` to **0**, the status details of pending O&M events are returned. Valid values:
   *     - **WAITING_MODIFY**: waiting for the user to set the start time of the O&M event
   *     - **WAITING**: the O&M event is waiting to be processed
   *     - **PROCESSING**: the O&M event is being processed (you cannot modify the switchover time of an event in this state)
   * - If you set `IsHistory` to **1**, the status details of historical O&M events are returned. Valid values:
   *      - **SUCCESS**: the event is completed and executed successfully
   *      - **FAILED**: the event is completed but the execution failed
   *      - **CANCEL**: the event is canceled
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The expected switchover time of the O&M event. The time is in the `yyyy-MM-ddTHH:mm:ssZ` format (UTC time).
   * 
   * @example
   * 2021-07-03T06:00:00Z
   */
  switchTime?: string;
  /**
   * @remarks
   * The type of the O&M event.
   * 
   * @example
   * rds_apsaradb_upgrade
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      DBClusterId: 'DBClusterId',
      DBType: 'DBType',
      DBVersion: 'DBVersion',
      deadline: 'Deadline',
      id: 'Id',
      modifiedTime: 'ModifiedTime',
      prepareInterval: 'PrepareInterval',
      region: 'Region',
      resultInfo: 'ResultInfo',
      startTime: 'StartTime',
      status: 'Status',
      switchTime: 'SwitchTime',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      DBClusterId: 'string',
      DBType: 'string',
      DBVersion: 'string',
      deadline: 'string',
      id: 'number',
      modifiedTime: 'string',
      prepareInterval: 'string',
      region: 'string',
      resultInfo: 'string',
      startTime: 'string',
      status: 'string',
      switchTime: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeMaintenanceActionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of events.
   */
  items?: DescribeMaintenanceActionResponseBodyItems[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E774C8A9-8819-4A09-9E91-07C078******
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 2
   */
  totalRecordCount?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalRecordCount: 'TotalRecordCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': DescribeMaintenanceActionResponseBodyItems },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalRecordCount: 'number',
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

