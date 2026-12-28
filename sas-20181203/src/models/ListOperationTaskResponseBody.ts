// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOperationTaskResponseBodyOperationTasks extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * @example
   * 3
   */
  checkId?: number;
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * Enable malicious host behavior defense
   */
  checkShowName?: string;
  /**
   * @remarks
   * The processing time of the task. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1723173101010
   */
  dealTime?: number;
  /**
   * @remarks
   * The error code returned when the operation task fails.
   * 
   * @example
   * BackUpScriptError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * backUp script error
   */
  errorMsg?: string;
  /**
   * @remarks
   * Specifies whether the instance is released. Valid values:
   * - true: Released.
   * - false: Not released.
   * 
   * @example
   * true
   */
  instanceFreed?: boolean;
  /**
   * @remarks
   * The ID of the server instance.
   * 
   * @example
   * i-wz9abo6wgjmh4yep****
   */
  instanceId?: string;
  /**
   * @remarks
   * The timestamp of the latest check, in milliseconds.
   * 
   * @example
   * 1723173101000
   */
  lastCheckTime?: number;
  /**
   * @remarks
   * The region ID of the server.
   * 
   * @example
   * cn-shenzhen
   */
  regionId?: string;
  /**
   * @remarks
   * The repair type supported by the check item. Valid values:
   * 
   * - **1**: Supports repair and rollback.
   * - **2**: Supports repair but not rollback.
   * - **3**: Redirects to a third-party platform for operations.
   * 
   * @example
   * 1
   */
  repairSupportType?: number;
  /**
   * @remarks
   * The risk level of the scanned alert. Valid values:
   * 
   * - **high**: High.
   * - **medium**: Medium.
   * - **low**: Low.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The ID of the root task.
   * 
   * @example
   * 01db51b0e5307bb703a22611c86f****
   */
  rootTaskId?: string;
  /**
   * @remarks
   * The status of the task. Valid values:
   * 
   * - **INIT**: initialized
   * - **FAIL**: failed
   * - **THROTTLING**: throttled
   * - **IN_BACKUP**: backing up
   * - **BACKED_UP**: backed up
   * - **BACKUP_FAIL**: backup failed
   * - **REPAIRING**: repairing
   * - **REPAIR_SUCCESS**: repair succeeded
   * - **REPAIR_FAIL**: repair failed
   * - **REPAIR_SUCCESS_VERIFYING**: verifying repair success
   * - **REPAIR_SUCCESS_UNVERIFIED**: repair success verification failed
   * - **REPAIR_SUCCESS_VERIFIED**: repair success verified
   * - **REPAIR_RE_EXECUTE**: re-executing repair
   * - **ROLL_BACKING**: rolling back
   * - **ROLL_BACKED**: rolled back
   * - **ROLL_BACK_FAIL**: rollback failed
   * - **ROLL_BACK_INIT**: rollback initiated
   * - **ROLL_BACK_VERIFYING**: verifying rollback success
   * - **ROLL_BACK_UNVERIFIED**: rollback success verification failed
   * - **ROLL_BACK_VERIFIED**: rollback success verified
   * 
   * @example
   * REPAIRING
   */
  status?: string;
  /**
   * @remarks
   * The display status of the repair task.
   * 
   * @example
   * Rollback verified
   */
  statusShowName?: string;
  /**
   * @remarks
   * Specifies whether rollback is supported. Valid values:
   * - true: Supported.
   * - false: Not supported.
   * 
   * @example
   * true
   */
  supportRollBack?: boolean;
  /**
   * @remarks
   * The ID of the operation task.
   * 
   * @example
   * 5bb1a313f9924b728b3c12e007c1****
   */
  taskId?: string;
  /**
   * @remarks
   * The type of the operation task to query. Valid values:
   * - REPAIR: repair
   * - ROLLBACK: rollback
   * 
   * @example
   * REPAIR
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      checkShowName: 'CheckShowName',
      dealTime: 'DealTime',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      instanceFreed: 'InstanceFreed',
      instanceId: 'InstanceId',
      lastCheckTime: 'LastCheckTime',
      regionId: 'RegionId',
      repairSupportType: 'RepairSupportType',
      riskLevel: 'RiskLevel',
      rootTaskId: 'RootTaskId',
      status: 'Status',
      statusShowName: 'StatusShowName',
      supportRollBack: 'SupportRollBack',
      taskId: 'TaskId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      checkShowName: 'string',
      dealTime: 'number',
      errorCode: 'string',
      errorMsg: 'string',
      instanceFreed: 'boolean',
      instanceId: 'string',
      lastCheckTime: 'number',
      regionId: 'string',
      repairSupportType: 'number',
      riskLevel: 'string',
      rootTaskId: 'string',
      status: 'string',
      statusShowName: 'string',
      supportRollBack: 'boolean',
      taskId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListOperationTaskResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries displayed on the current page in a paging query.
   * 
   * @example
   * 20
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 149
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

export class ListOperationTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of detailed instance information for the operation tasks.
   */
  operationTasks?: ListOperationTaskResponseBodyOperationTasks[];
  /**
   * @remarks
   * The page information for a paging query.
   */
  pageInfo?: ListOperationTaskResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request. You can use this ID to troubleshoot and locate issues.
   * 
   * @example
   * 3956048F-9D73-5EDB-834B-4827BB48****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      operationTasks: 'OperationTasks',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operationTasks: { 'type': 'array', 'itemType': ListOperationTaskResponseBodyOperationTasks },
      pageInfo: ListOperationTaskResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operationTasks)) {
      $dara.Model.validateArray(this.operationTasks);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

