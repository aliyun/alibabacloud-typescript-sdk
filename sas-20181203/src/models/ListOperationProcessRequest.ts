// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOperationProcessRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item filtered in real-time mode. This parameter takes effect only when Realtime is set to true.
   * 
   * @example
   * 133
   */
  checkId?: number;
  /**
   * @remarks
   * The page number of the current page displayed during paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end time of the query based on the task completion time. Unit: milliseconds.
   * 
   * @example
   * 1635575219000
   */
  endTime?: number;
  /**
   * @remarks
   * The instance ID of the asset filtered in real-time mode. This parameter takes effect only when Realtime is set to true.
   * 
   * @example
   * i-example001
   */
  instanceId?: string;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to query real-time check tasks. A value of true indicates that real-time tasks are queried. A value of false or an empty value indicates that the original task query is used.
   * 
   * @example
   * true
   */
  realtime?: boolean;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The identifier of the cloud service that triggers the filter in real-time mode. This parameter takes effect only when Realtime is set to true.
   * 
   * @example
   * Ecs
   */
  serviceName?: string;
  /**
   * @remarks
   * The start time of the query based on the task creation time. Unit: milliseconds.
   * 
   * @example
   * 1680919232000
   */
  startTime?: number;
  /**
   * @remarks
   * The list of task status codes.
   */
  statusCodes?: number[];
  /**
   * @remarks
   * The list of task IDs.
   */
  taskIds?: string[];
  /**
   * @remarks
   * The list of task sources.
   */
  taskSources?: string[];
  /**
   * @remarks
   * The task type. Valid values:
   * - CHECK_ALL: Full check.
   * - CHECK_POLICY: Check executed based on the check items of the configured policy.
   * - CHECK_SCHEDULE: Scheduled check.
   * - CHECK_ITEM: Check executed based on specified check items.
   * - CHECK_INSTANCE: Check executed based on specified check items and instances.
   */
  taskTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      pageSize: 'PageSize',
      realtime: 'Realtime',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      serviceName: 'ServiceName',
      startTime: 'StartTime',
      statusCodes: 'StatusCodes',
      taskIds: 'TaskIds',
      taskSources: 'TaskSources',
      taskTypes: 'TaskTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      currentPage: 'number',
      endTime: 'number',
      instanceId: 'string',
      pageSize: 'number',
      realtime: 'boolean',
      resourceDirectoryAccountId: 'number',
      serviceName: 'string',
      startTime: 'number',
      statusCodes: { 'type': 'array', 'itemType': 'number' },
      taskIds: { 'type': 'array', 'itemType': 'string' },
      taskSources: { 'type': 'array', 'itemType': 'string' },
      taskTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.statusCodes)) {
      $dara.Model.validateArray(this.statusCodes);
    }
    if(Array.isArray(this.taskIds)) {
      $dara.Model.validateArray(this.taskIds);
    }
    if(Array.isArray(this.taskSources)) {
      $dara.Model.validateArray(this.taskSources);
    }
    if(Array.isArray(this.taskTypes)) {
      $dara.Model.validateArray(this.taskTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

