// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebLockEventsResponseBodyEventList extends $dara.Model {
  /**
   * @example
   * 10
   */
  count?: number;
  /**
   * @example
   * 1657178400000
   */
  ds?: number;
  /**
   * @example
   * modify
   */
  eventName?: string;
  /**
   * @example
   * audit
   */
  eventType?: string;
  /**
   * @example
   * 1657178400000
   */
  gmtEvent?: number;
  /**
   * @example
   * 3555953980
   */
  id?: number;
  /**
   * @example
   * sql-test-001
   */
  instanceName?: string;
  /**
   * @example
   * 8.210.XX.XX
   */
  internetIp?: string;
  /**
   * @example
   * 172.25.XX.XX
   */
  intranetIp?: string;
  /**
   * @example
   * medium
   */
  level?: string;
  /**
   * @example
   * Linux
   */
  os?: string;
  /**
   * @example
   * /home/admin/tomcat/aaa.log
   */
  path?: string;
  /**
   * @example
   * cron
   */
  processName?: string;
  /**
   * @example
   * /usr/sbin/cron
   */
  processPath?: string;
  /**
   * @example
   * 0
   */
  processStatus?: number;
  /**
   * @example
   * 0
   */
  solution?: string;
  /**
   * @example
   * 1
   */
  status?: string;
  /**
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
   * @example
   * 200
   */
  code?: string;
  /**
   * @example
   * 10
   */
  count?: number;
  eventList?: DescribeWebLockEventsResponseBodyEventList[];
  /**
   * @example
   * success
   */
  message?: string;
  /**
   * @example
   * 2
   */
  page?: number;
  /**
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  success?: boolean;
  /**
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

