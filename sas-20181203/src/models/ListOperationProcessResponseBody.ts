// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOperationProcessResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned on the current page.
   * 
   * @example
   * 4
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page returned for a paged query during paging.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 263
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

export class ListOperationProcessResponseBodyProcesses extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item for the current real-time check.
   * 
   * @example
   * 133
   */
  checkId?: number;
  /**
   * @remarks
   * The name of the check item for the current real-time check.
   * 
   * @example
   * Sample check item
   */
  checkName?: string;
  /**
   * @remarks
   * The final check result of the current check. Valid values: 3 (passed), 5 (failed), 6 (execution timed out), and 7 (detection failed). If the final state is not reached, this value is empty.
   * 
   * @example
   * 5
   */
  checkResult?: number;
  /**
   * @remarks
   * The creation time of the task. Unit: milliseconds.
   * 
   * @example
   * 1674388824000
   */
  createTime?: number;
  /**
   * @remarks
   * The number of completed subtasks.
   * 
   * @example
   * 5
   */
  detailTaskReadyCount?: number;
  /**
   * @remarks
   * The total number of subtasks.
   * 
   * @example
   * 10
   */
  detailTaskTotalCount?: number;
  /**
   * @remarks
   * The end time of the task. Unit: milliseconds.
   * 
   * @example
   * 1705467559000
   */
  endTime?: number;
  /**
   * @remarks
   * The number of completed tasks.
   * 
   * @example
   * 197
   */
  finishCount?: number;
  /**
   * @remarks
   * Indicates whether risks exist in the current check. A value of true indicates that risks exist. A value of false indicates that no risks exist. An empty value indicates that no valid risk conclusion is available.
   * 
   * @example
   * true
   */
  hasRisk?: boolean;
  /**
   * @remarks
   * The Asset instance ID for the current real-time check.
   * 
   * @example
   * i-example001
   */
  instanceId?: string;
  /**
   * @remarks
   * The previous final state for the same asset and check item. Valid values: 3 (passed), 5 (failed), 6 (execution timed out), and 7 (detection failed). A value of 0 indicates no history. An empty value indicates unknown. Intermediate states are not overwritten.
   * 
   * @example
   * 3
   */
  previousStatus?: number;
  /**
   * @remarks
   * The reason code for the termination of the real-time task. For specific values and meanings, refer to the detailed description.
   * 
   * @example
   * asset-not-found
   */
  reasonCode?: string;
  /**
   * @remarks
   * The reason message for the termination of the real-time task, which corresponds to ReasonCode.
   * 
   * @example
   * The asset does not exist or is no longer visible
   */
  reasonMessage?: string;
  /**
   * @remarks
   * The final result change type. Valid values: CHANGED (changed), UNCHANGED (unchanged), NO_HISTORY (no history), and UNKNOWN (cannot be compared). Only final states are compared.
   * 
   * @example
   * CHANGED
   */
  resultChange?: string;
  /**
   * @remarks
   * Indicates whether the final result has changed compared with the previous check. A value of true indicates that the final result has changed. A value of false indicates that the final result remains unchanged. An empty value indicates that the final results cannot be compared. Failures and timeouts are included in the comparison.
   * 
   * @example
   * true
   */
  resultChanged?: boolean;
  /**
   * @remarks
   * The risk change type. Valid values: NEW_RISK (new risk), RESOLVED (risk resolved), UNCHANGED (unchanged), NO_HISTORY (no history), and UNKNOWN (cannot be compared).
   * 
   * @example
   * NEW_RISK
   */
  riskChange?: string;
  /**
   * @remarks
   * Indicates whether the risk conclusion has changed compared with the previous check. A value of true indicates that the risk conclusion has changed. A value of false indicates that the risk conclusion remains unchanged. An empty value indicates that the risk conclusions cannot be compared.
   * 
   * @example
   * true
   */
  riskChanged?: boolean;
  /**
   * @remarks
   * The identifier of the cloud service that triggered the current real-time check.
   * 
   * @example
   * Ecs
   */
  serviceName?: string;
  /**
   * @remarks
   * The start time of the task. Unit: milliseconds.
   * 
   * @example
   * 1705457102000
   */
  startTime?: number;
  /**
   * @remarks
   * The check task status codes. Valid values:
   * - 0: Not started.
   * - 1: Checking.
   * - 2: Check completed.
   * - 3: Timed out.
   * 
   * @example
   * 1
   */
  statusCode?: number;
  /**
   * @remarks
   * The ID of the operation task.
   * 
   * @example
   * 3d7a1b68-599f-4e16-9b45-e920a183b***
   */
  taskId?: string;
  /**
   * @remarks
   * The task source. Valid values:
   * - **YAO_CHI**: ApsaraDB.
   * 
   * @example
   * YAO_CHI
   */
  taskSource?: string;
  /**
   * @remarks
   * The task types. Valid values:
   * - CHECK_ALL: Full check.
   * - CHECK_POLICY: Checks executed based on the check items in the configured policy.
   * - CHECK_SCHEDULE: Scheduled checks.
   * - CHECK_ITEM: Checks based on specified check items.
   * - CHECK_INSTANCE: Checks based on specified check items and instances.
   * 
   * @example
   * CHECK_POLICY
   */
  taskType?: string;
  /**
   * @remarks
   * The total number of queried entries.
   * 
   * @example
   * 337
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      checkName: 'CheckName',
      checkResult: 'CheckResult',
      createTime: 'CreateTime',
      detailTaskReadyCount: 'DetailTaskReadyCount',
      detailTaskTotalCount: 'DetailTaskTotalCount',
      endTime: 'EndTime',
      finishCount: 'FinishCount',
      hasRisk: 'HasRisk',
      instanceId: 'InstanceId',
      previousStatus: 'PreviousStatus',
      reasonCode: 'ReasonCode',
      reasonMessage: 'ReasonMessage',
      resultChange: 'ResultChange',
      resultChanged: 'ResultChanged',
      riskChange: 'RiskChange',
      riskChanged: 'RiskChanged',
      serviceName: 'ServiceName',
      startTime: 'StartTime',
      statusCode: 'StatusCode',
      taskId: 'TaskId',
      taskSource: 'TaskSource',
      taskType: 'TaskType',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      checkName: 'string',
      checkResult: 'number',
      createTime: 'number',
      detailTaskReadyCount: 'number',
      detailTaskTotalCount: 'number',
      endTime: 'number',
      finishCount: 'number',
      hasRisk: 'boolean',
      instanceId: 'string',
      previousStatus: 'number',
      reasonCode: 'string',
      reasonMessage: 'string',
      resultChange: 'string',
      resultChanged: 'boolean',
      riskChange: 'string',
      riskChanged: 'boolean',
      serviceName: 'string',
      startTime: 'number',
      statusCode: 'number',
      taskId: 'string',
      taskSource: 'string',
      taskType: 'string',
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

export class ListOperationProcessResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListOperationProcessResponseBodyPageInfo;
  /**
   * @remarks
   * The list of operation task information.
   */
  processes?: ListOperationProcessResponseBodyProcesses[];
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      processes: 'Processes',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: ListOperationProcessResponseBodyPageInfo,
      processes: { 'type': 'array', 'itemType': ListOperationProcessResponseBodyProcesses },
      requestId: 'string',
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.processes)) {
      $dara.Model.validateArray(this.processes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

