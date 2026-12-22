// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OperationData } from "./OperationData";
import { StateChangeReason } from "./StateChangeReason";


export class ListOperationsResponseBodyOperations extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * C-C95F0A39D8FF****
   */
  clusterId?: string;
  /**
   * @remarks
   * The time consumed by the operation, in milliseconds.
   * 
   * @example
   * 1000
   */
  costTime?: number;
  /**
   * @remarks
   * The time when the operation was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  createTime?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * start
   */
  description?: string;
  /**
   * @remarks
   * The time when the operation ended. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  endTime?: number;
  /**
   * @remarks
   * The ID of the user who performed the operation.
   * 
   * @example
   * 170906468757****
   */
  operateUserId?: string;
  /**
   * @remarks
   * The cluster operation data.
   */
  operationData?: OperationData;
  /**
   * @remarks
   * The operation ID.
   * 
   * @example
   * 9E3A7161-EB7B-172B-8D18-FFB06BA3****
   */
  operationId?: string;
  /**
   * @remarks
   * The operation status. Valid values:
   * - HUMAN_PROCESSING: Pending manual processing.
   * - COMPLETED: Completed.
   * - FAILED: Failed.
   * - IN_PROGRESS: In progress.
   * - RUNNING: Running.
   * - TERMINATED: Terminated.
   * 
   * @example
   * COMPLETED
   */
  operationState?: string;
  /**
   * @remarks
   * The operation status. Valid values:
   * 
   * - HUMAN_PROCESSING
   * - COMPLETED
   * - FAILED
   * - IN_PROGRESS
   * 
   * @example
   * COMPLETED
   * 
   * @deprecated
   */
  operationStatus?: string;
  /**
   * @remarks
   * The operation type. Valid values:
   * 
   * - RELEASE_CLUSTER
   * - CREATE_CLUSTER
   * - DEPLOY_SERVICE_FOR_CREATE_CLUSTER
   * - RESIZE_CLUSTER
   * - ELASTIC_RELEASE_CLUSTER_HOST_GROUP_GRACEFULLY
   * - ELASTIC_RELEASE_CLUSTER_HOST_GROUP
   * - REPLACE_DISK
   * - MODIFY_CLUSTER_SERVICE_CONFIG
   * - CLUSTER_SERVICE_ACTION
   * - REPLACE_DISK_FOR_ADMIN
   * - RESTART_CLUSTER_HOST_GROUP
   * - RESTART_CLUSTER_HOST
   * - RESIZE_CLUSTER_DISK
   * - RESIZE_HOST_DISK
   * - CREATE_ORDER
   * - QUERY_PRICE
   * 
   * @example
   * CREATE_CLUSTER
   */
  operationType?: string;
  /**
   * @remarks
   * The ID of the parent activity.
   * 
   * @example
   * 9E3A7161-EB7B-172B-8D18-FFB06BA3****
   */
  parentActivityId?: string;
  /**
   * @remarks
   * The current progress of the operation in percentage. Valid values: 0 to 100.
   * 
   * @example
   * 60
   */
  progress?: number;
  /**
   * @remarks
   * The time when the operation started. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  startTime?: number;
  /**
   * @remarks
   * The reason for the failure.
   */
  stateChangeReason?: StateChangeReason;
  /**
   * @remarks
   * The additional information about the operation status. For example, if a failed task exists, the value is EXIST_FAILED_TASK.
   * 
   * @example
   * EXIST_FAILED_TASK
   */
  statusSummary?: string;
  /**
   * @remarks
   * The list of supported operations.
   * 
   * @example
   * ["RETRY"]
   */
  supportActions?: string[];
  /**
   * @remarks
   * The resource instances.
   * 
   * @example
   * ["c-62096565bc9d****"]
   */
  targetResourceIds?: string;
  /**
   * @remarks
   * The target resource type.
   * 
   * @example
   * cluster
   */
  targetResourceType?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      costTime: 'CostTime',
      createTime: 'CreateTime',
      description: 'Description',
      endTime: 'EndTime',
      operateUserId: 'OperateUserId',
      operationData: 'OperationData',
      operationId: 'OperationId',
      operationState: 'OperationState',
      operationStatus: 'OperationStatus',
      operationType: 'OperationType',
      parentActivityId: 'ParentActivityId',
      progress: 'Progress',
      startTime: 'StartTime',
      stateChangeReason: 'StateChangeReason',
      statusSummary: 'StatusSummary',
      supportActions: 'SupportActions',
      targetResourceIds: 'TargetResourceIds',
      targetResourceType: 'TargetResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      costTime: 'number',
      createTime: 'number',
      description: 'string',
      endTime: 'number',
      operateUserId: 'string',
      operationData: OperationData,
      operationId: 'string',
      operationState: 'string',
      operationStatus: 'string',
      operationType: 'string',
      parentActivityId: 'string',
      progress: 'number',
      startTime: 'number',
      stateChangeReason: StateChangeReason,
      statusSummary: 'string',
      supportActions: { 'type': 'array', 'itemType': 'string' },
      targetResourceIds: 'string',
      targetResourceType: 'string',
    };
  }

  validate() {
    if(this.operationData && typeof (this.operationData as any).validate === 'function') {
      (this.operationData as any).validate();
    }
    if(this.stateChangeReason && typeof (this.stateChangeReason as any).validate === 'function') {
      (this.stateChangeReason as any).validate();
    }
    if(Array.isArray(this.supportActions)) {
      $dara.Model.validateArray(this.supportActions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListOperationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned for the current request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that indicates the position of the next read. An empty value indicates that all data has been read.
   * 
   * @example
   * 1
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of operations.
   */
  operations?: ListOperationsResponseBodyOperations[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9E3A7161-EB7B-172B-8D18-FFB06BA3****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records that meet the conditions of the current request.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      operations: 'Operations',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      operations: { 'type': 'array', 'itemType': ListOperationsResponseBodyOperations },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.operations)) {
      $dara.Model.validateArray(this.operations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

