// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstancesRequestListQuery extends $dara.Model {
  /**
   * @remarks
   * The business type. Valid values:
   * - SCRIPT: Script instance.
   * - LOGICAL_TABLE: Logical table.
   * 
   * @example
   * SCRIPT
   */
  bizType?: string;
  /**
   * @remarks
   * The business unit ID. This parameter is required when you query aggregate logical tables.
   * 
   * @example
   * 6232322111
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The task flow ID.
   * 
   * @example
   * 1021
   */
  flowId?: string;
  /**
   * @remarks
   * The end business date and time. The time format must comply with the partition format specified by the business unit.
   * 
   * @example
   * 2024-05-31
   */
  maxBizDate?: string;
  /**
   * @remarks
   * The maximum instance run time, in the YYYY-MM-DD format.
   * 
   * @example
   * 2024-05-31
   */
  maxRunDate?: string;
  /**
   * @remarks
   * The start business date and time. The time format must comply with the partition format specified by the business unit.
   * 
   * @example
   * 2024-05-30
   */
  minBizDate?: string;
  /**
   * @remarks
   * The minimum instance run time, in the YYYY-MM-DD format.
   * 
   * @example
   * 2024-05-30
   */
  minRunDate?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * n_23131
   */
  nodeId?: string;
  /**
   * @remarks
   * The node owners.
   */
  ownerList?: string[];
  /**
   * @remarks
   * The page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of records per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The priorities. Valid values:
   * - HIGHEST
   * - HIGH
   * - MIDDLE
   * - LOW
   * - LOWEST
   */
  priorityList?: string[];
  /**
   * @remarks
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 131311111321
   */
  projectId?: number;
  /**
   * @remarks
   * The run status. Valid values:
   * - INIT: Initialization.
   * - WAIT_SUBMISSION: Waiting for commit.
   * - WAIT_SCHEDULE: Waiting for the scheduling time.
   * - DISPATCH_BLOCKED: Throttled.
   * - WAIT_RESOURCE: Waiting for scheduling resources.
   * - RUNNING: Running.
   * - SUCCESS: Succeeded.
   * - FAILED: Failed.
   */
  runStatusList?: string[];
  /**
   * @remarks
   * Specifies whether scheduling is paused.
   */
  schedulePaused?: boolean;
  /**
   * @remarks
   * The scheduling periods. Valid values:
   * - YEARLY
   * - MONTHLY
   * - WEEKLY
   * - DAILY
   * - HOURLY
   * - MINUTELY
   */
  schedulePeriodList?: string[];
  /**
   * @remarks
   * The instance scheduling type. Valid values:
   * - NORMAL: Periodic instance.
   * - MANUAL: Manual instance.
   * 
   * This parameter is required.
   * 
   * @example
   * NORMAL
   */
  scheduleType?: string;
  /**
   * @remarks
   * The search text for fuzzy matching by node name or exact matching by node ID.
   * 
   * @example
   * example-node
   */
  searchText?: string;
  /**
   * @remarks
   * The sub-business types. Valid values:
   * - MAX_COMPUTE_SQL
   * - HIVE_SQL
   * - SHELL
   * - PYTHON
   * - ONE_SERVICE_SQL
   * - DATABASE_SQL
   */
  subBizTypeList?: string[];
  /**
   * @remarks
   * The task tag filter list. Elements are numeric strings of task tag IDs, such as "123". Filters the instance list by task tags. If this parameter is not specified or is empty, no filtering is applied and all instances are returned. If multiple tags are specified, instances matching any of the tags are returned (OR logic). Invalid elements, such as non-numeric values or values that exceed the maximum length, are ignored.
   */
  tagList?: string[];
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      bizUnitId: 'BizUnitId',
      flowId: 'FlowId',
      maxBizDate: 'MaxBizDate',
      maxRunDate: 'MaxRunDate',
      minBizDate: 'MinBizDate',
      minRunDate: 'MinRunDate',
      nodeId: 'NodeId',
      ownerList: 'OwnerList',
      page: 'Page',
      pageSize: 'PageSize',
      priorityList: 'PriorityList',
      projectId: 'ProjectId',
      runStatusList: 'RunStatusList',
      schedulePaused: 'SchedulePaused',
      schedulePeriodList: 'SchedulePeriodList',
      scheduleType: 'ScheduleType',
      searchText: 'SearchText',
      subBizTypeList: 'SubBizTypeList',
      tagList: 'TagList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      bizUnitId: 'number',
      flowId: 'string',
      maxBizDate: 'string',
      maxRunDate: 'string',
      minBizDate: 'string',
      minRunDate: 'string',
      nodeId: 'string',
      ownerList: { 'type': 'array', 'itemType': 'string' },
      page: 'number',
      pageSize: 'number',
      priorityList: { 'type': 'array', 'itemType': 'string' },
      projectId: 'number',
      runStatusList: { 'type': 'array', 'itemType': 'string' },
      schedulePaused: 'boolean',
      schedulePeriodList: { 'type': 'array', 'itemType': 'string' },
      scheduleType: 'string',
      searchText: 'string',
      subBizTypeList: { 'type': 'array', 'itemType': 'string' },
      tagList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.ownerList)) {
      $dara.Model.validateArray(this.ownerList);
    }
    if(Array.isArray(this.priorityList)) {
      $dara.Model.validateArray(this.priorityList);
    }
    if(Array.isArray(this.runStatusList)) {
      $dara.Model.validateArray(this.runStatusList);
    }
    if(Array.isArray(this.schedulePeriodList)) {
      $dara.Model.validateArray(this.schedulePeriodList);
    }
    if(Array.isArray(this.subBizTypeList)) {
      $dara.Model.validateArray(this.subBizTypeList);
    }
    if(Array.isArray(this.tagList)) {
      $dara.Model.validateArray(this.tagList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The environment identifier. Valid values:
   * - DEV: Development environment. 
   * - PROD: Production environment. This is the default value.
   * 
   * @example
   * PROD
   */
  env?: string;
  /**
   * @remarks
   * The query request.
   */
  listQuery?: ListInstancesRequestListQuery;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      listQuery: 'ListQuery',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      listQuery: ListInstancesRequestListQuery,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.listQuery && typeof (this.listQuery as any).validate === 'function') {
      (this.listQuery as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

