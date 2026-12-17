// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebLockEventsResponseBodyEventList extends $dara.Model {
  /**
   * @remarks
   * The number of attempts. This operation does not populate this field, and it is always empty. The example is provided only for reference.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The start time of the statistical window to which the event belongs. The event occurrence time is rounded down to the nearest 10 minutes. The value is a UNIX timestamp in milliseconds. This operation does not populate this field, and it is always empty. The example is provided only for reference.
   * 
   * @example
   * 1657178400000
   */
  ds?: number;
  /**
   * @remarks
   * The name of the web tamper-proofing event. Valid values:
   * - **add**: Abnormal file addition.
   * - **modify**: Abnormal file modification.
   * - **delete**: Abnormal file deletion.
   * 
   * @example
   * modify
   */
  eventName?: string;
  /**
   * @remarks
   * The protection mode. Valid values:
   * - **audit**: Alert mode.
   * - **web_lock**: Block Mode.
   * 
   * @example
   * audit
   */
  eventType?: string;
  /**
   * @remarks
   * The latest time when the event occurred. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1657178400000
   */
  gmtEvent?: number;
  /**
   * @remarks
   * The ID of the event.
   * 
   * @example
   * 3555953980
   */
  id?: number;
  /**
   * @remarks
   * The name of the asset instance.
   * 
   * @example
   * sql-test-001
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the affected asset instance.
   * 
   * @example
   * 8.210.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the asset.
   * 
   * @example
   * 172.25.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The vulnerability priority. Valid values:
   * - **medium**: Medium-risk.
   * 
   * @example
   * medium
   */
  level?: string;
  /**
   * @remarks
   * The operating system of the asset instance. This operation does not populate this field, and it is always empty. The example is provided only for reference.
   * 
   * @example
   * Linux
   */
  os?: string;
  /**
   * @remarks
   * The absolute path of the tampered file.
   * 
   * @example
   * /home/admin/tomcat/aaa.log
   */
  path?: string;
  /**
   * @remarks
   * The name of the process. This operation does not populate this field, and it is always empty. The example is provided only for reference.
   * 
   * @example
   * cron
   */
  processName?: string;
  /**
   * @remarks
   * The path of the process. This operation does not populate this field, and it is always empty. The example is provided only for reference.
   * 
   * @example
   * /usr/sbin/cron
   */
  processPath?: string;
  /**
   * @remarks
   * The whitelist status of the process. Valid values:
   * - **1**: Added to whitelist.
   * - **0**: Not added to whitelist.
   * This operation does not populate this field, and it is always empty. The example is provided only for reference.
   * 
   * @example
   * 0
   */
  processStatus?: number;
  /**
   * @remarks
   * The error code returned by the client when protection fails. If protection succeeds, an empty string is returned.
   * 
   * @example
   * 0
   */
  solution?: string;
  /**
   * @remarks
   * The status. Valid values:
   * - **1**: Not handled.
   * - **2**: Ignored.
   * - **4**: Offline.
   * - **8**: False positive.
   * - **10**: Added to whitelist.
   * - **16**: Handling.
   * - **32**: Defended.
   * - **64**: Invalidated.
   * - **128**: Deleted.
   * - **512**: Automatically handled.
   * 
   * @example
   * 1
   */
  status?: string;
  /**
   * @remarks
   * The UUID of the asset instance.
   * 
   * @example
   * 49e25e0f-bb51-4a5a-a1b3-13a4ddaa****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      ds: 'Ds',
      eventName: 'EventName',
      eventType: 'EventType',
      gmtEvent: 'GmtEvent',
      id: 'Id',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      level: 'Level',
      os: 'Os',
      path: 'Path',
      processName: 'ProcessName',
      processPath: 'ProcessPath',
      processStatus: 'ProcessStatus',
      solution: 'Solution',
      status: 'Status',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      ds: 'number',
      eventName: 'string',
      eventType: 'string',
      gmtEvent: 'number',
      id: 'number',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      level: 'string',
      os: 'string',
      path: 'string',
      processName: 'string',
      processPath: 'string',
      processStatus: 'number',
      solution: 'string',
      status: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebLockEventsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of **200** indicates success. Any other value indicates failure. You can use this field to identify the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The number of events returned on the current page. This operation does not populate this field, and it is always empty. The example is provided only for reference. For the total number of events, see TotalCount.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The list of web tamper-proofing events.
   */
  eventList?: DescribeWebLockEventsResponseBodyEventList[];
  /**
   * @remarks
   * The detailed information about the error code.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The current page number returned during a paged query.
   * 
   * @example
   * 2
   */
  page?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page during a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request. The ID is generated by Alibaba Cloud and can be used to troubleshoot issues.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. Valid values:
   * - **true**: The call was successful.
   * - **false**: The call failed.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of web tamper-proofing events.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      count: 'Count',
      eventList: 'EventList',
      message: 'Message',
      page: 'Page',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      count: 'number',
      eventList: { 'type': 'array', 'itemType': DescribeWebLockEventsResponseBodyEventList },
      message: 'string',
      page: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.eventList)) {
      $dara.Model.validateArray(this.eventList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

