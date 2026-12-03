// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOnceTaskResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of client tasks displayed on the current page in a paged query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The current page number in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of client tasks per page in a paged query. Default value: **20**.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of client tasks returned.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOnceTaskResponseBodyTaskManageResponseList extends $dara.Model {
  /**
   * @remarks
   * The task execution details. This parameter is in JSON format.
   * 
   * - **causeCode**: return code for the troubleshooting cause
   * - **causeMsg**: return message for the troubleshooting cause
   * - **resCode**: troubleshooting return code
   * - **resMsg**: troubleshooting return message
   * - **problemType**: problem type
   * - **dispatchType**: task delivery method
   * - **uuid**: server UUID
   * - **instanceId**: server instance ID
   * - **internetIp**: public IP address of the server
   * - **intranetIp**: private IP address of the server
   * - **instanceName**: server instance name
   * - **url**: download link for the troubleshooting log
   * 
   * @example
   * [
   *       {
   *             "dispatchType": "manual",
   *             "causeMsg": [],
   *             "causeCode": [],
   *             "resCode": [
   *                   "1003"
   *             ],
   *             "resMsg": [
   *                   "powershell -executionpolicy bypass -c \"(New-Object Net.WebClient).DownloadFile(\"http://aegis.alicdn.com/download/aegis_client_self_check/win32/aegis_checker.exe\", $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath(\".\\\\aegis_checker.exe\"))\"; \"./aegis_checker.exe -b eyJtb2RlIjoxLCJqc3J2X2RvbWFpbiI6W10sImlzc3VlIjoib2ZmbGluZSIsInVwZGF0ZV9kb21haW4iOltdLCJ1dWlkIjoiaW5ldC1lYWUwNDg2Ny0wMDJmLTQyM2QtYWYwMC1jNzJjZDYyOWIyNDgiLCJjbWRfaWR4IjoiNDRjZThiZWI3ZGYyYTQxMjQ1NGM4ZDc5OTE1ODI1MzMifQ==\""
   *             ],
   *             "problemType": "offline",
   *             "uuid": "inet-eae04867-002f-423d-af00-c72cd629****"
   *       }
   * ]
   */
  detailData?: string;
  /**
   * @remarks
   * The number of failed tasks.
   * 
   * @example
   * 2
   */
  failCount?: number;
  /**
   * @remarks
   * The task progress. Unit: percentage.
   * 
   * @example
   * 10%
   */
  progress?: string;
  /**
   * @remarks
   * The task execution result.
   * 
   * @example
   * successful
   */
  resultInfo?: string;
  /**
   * @remarks
   * The number of successfully executed tasks.
   * 
   * @example
   * 7
   */
  successCount?: number;
  /**
   * @remarks
   * The timestamp when the task actually ended. Unit: milliseconds.
   * 
   * @example
   * 1650267989000
   */
  taskEndTime?: number;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * e900f528f5a6229bb640ca27cb44c98e
   */
  taskId?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * CLIENT_PROBLEM_CHECK
   */
  taskName?: string;
  /**
   * @remarks
   * The timestamp when the task actually started. Unit: milliseconds.
   * 
   * @example
   * 1649732012000
   */
  taskStartTime?: number;
  /**
   * @remarks
   * The task status. Valid values:
   * - **1**: started
   * - **2**: completed
   * - **3**: failed
   * - **4**: timed out
   * 
   * @example
   * 1
   */
  taskStatus?: number;
  /**
   * @remarks
   * The text object of the task status. Valid values:
   * - **INIT**: pending
   * - **START**: started
   * - **DISPATCH**: self-check command delivered
   * - **SUCCESS**: self-check completed
   * - **FAIL**: execution failed
   * - **TIMEOUT**: timed out
   * 
   * @example
   * INIT
   */
  taskStatusText?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - **CLIENT_PROBLEM_CHECK**: client task
   * - **CLIENT_DEV_OPS**: cloud O&M task
   * - **ASSET_SECURITY_CHECK**: asset collection task
   * 
   * @example
   * CLIENT_PROBLEM_CHECK
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      detailData: 'DetailData',
      failCount: 'FailCount',
      progress: 'Progress',
      resultInfo: 'ResultInfo',
      successCount: 'SuccessCount',
      taskEndTime: 'TaskEndTime',
      taskId: 'TaskId',
      taskName: 'TaskName',
      taskStartTime: 'TaskStartTime',
      taskStatus: 'TaskStatus',
      taskStatusText: 'TaskStatusText',
      taskType: 'TaskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detailData: 'string',
      failCount: 'number',
      progress: 'string',
      resultInfo: 'string',
      successCount: 'number',
      taskEndTime: 'number',
      taskId: 'string',
      taskName: 'string',
      taskStartTime: 'number',
      taskStatus: 'number',
      taskStatusText: 'string',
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

export class DescribeOnceTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeOnceTaskResponseBodyPageInfo;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 7E0618A9-D5EF-4220-9471-C42B5E92719F
   */
  requestId?: string;
  /**
   * @remarks
   * The list of returned information for the client task query.
   */
  taskManageResponseList?: DescribeOnceTaskResponseBodyTaskManageResponseList[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      taskManageResponseList: 'TaskManageResponseList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeOnceTaskResponseBodyPageInfo,
      requestId: 'string',
      taskManageResponseList: { 'type': 'array', 'itemType': DescribeOnceTaskResponseBodyTaskManageResponseList },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.taskManageResponseList)) {
      $dara.Model.validateArray(this.taskManageResponseList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

