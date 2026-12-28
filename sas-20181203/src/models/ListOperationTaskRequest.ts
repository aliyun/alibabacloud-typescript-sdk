// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOperationTaskRequestOperationTaskInstances extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the server.
   * 
   * @example
   * am-bp1vy2yaj1nvx****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The cloud asset vendor.
   * 
   * @example
   * ALIYUN
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      regionId: 'string',
      vendor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListOperationTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 76
   */
  checkId?: number;
  /**
   * @remarks
   * The page number of the current page returned in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The instance information of the operation task to query.
   */
  operationTaskInstances?: ListOperationTaskRequestOperationTaskInstances[];
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of task statuses. Separate multiple statuses with commas (,). Valid values:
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
   */
  statuses?: string[];
  /**
   * @remarks
   * The ID of the task to query.
   * 
   * @example
   * d7b2acf8d362742123e4a84e1bf8****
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
      currentPage: 'CurrentPage',
      lang: 'Lang',
      operationTaskInstances: 'OperationTaskInstances',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      statuses: 'Statuses',
      taskId: 'TaskId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      currentPage: 'number',
      lang: 'string',
      operationTaskInstances: { 'type': 'array', 'itemType': ListOperationTaskRequestOperationTaskInstances },
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      statuses: { 'type': 'array', 'itemType': 'string' },
      taskId: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operationTaskInstances)) {
      $dara.Model.validateArray(this.operationTaskInstances);
    }
    if(Array.isArray(this.statuses)) {
      $dara.Model.validateArray(this.statuses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

