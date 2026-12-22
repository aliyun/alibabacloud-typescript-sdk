// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Tag } from "./Tag";


export class ListOperationsRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * C-C95F0A39D8FF****
   */
  clusterId?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  endTime?: number;
  /**
   * @remarks
   * The maximum number of records to return in a single call. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that specifies the start position for the query. Leave this parameter empty to start from the beginning.
   * 
   * @example
   * 0
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the operator.
   * 
   * @example
   * 170906468757****
   */
  operateUserId?: string;
  /**
   * @remarks
   * The list of operation IDs.
   * 
   * @example
   * ["op-123231"]
   */
  operationIds?: string[];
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
   * The list of operation statuses.
   * 
   * @example
   * ["COMPLETED"]
   */
  operationStates?: string[];
  /**
   * @remarks
   * The operation type. Valid values:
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
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1628589439114
   */
  startTime?: number;
  /**
   * @remarks
   * The additional information about the activity status. For example, if a failed task exists, the value is EXIST_FAILED_TASK.
   * 
   * @example
   * EXIST_FAILED_TASK
   */
  statusSummary?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: Tag[];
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
      endTime: 'EndTime',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      operateUserId: 'OperateUserId',
      operationIds: 'OperationIds',
      operationState: 'OperationState',
      operationStates: 'OperationStates',
      operationType: 'OperationType',
      parentActivityId: 'ParentActivityId',
      regionId: 'RegionId',
      startTime: 'StartTime',
      statusSummary: 'StatusSummary',
      tags: 'Tags',
      targetResourceType: 'TargetResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      endTime: 'number',
      maxResults: 'number',
      nextToken: 'string',
      operateUserId: 'string',
      operationIds: { 'type': 'array', 'itemType': 'string' },
      operationState: 'string',
      operationStates: { 'type': 'array', 'itemType': 'string' },
      operationType: 'string',
      parentActivityId: 'string',
      regionId: 'string',
      startTime: 'number',
      statusSummary: 'string',
      tags: { 'type': 'array', 'itemType': Tag },
      targetResourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operationIds)) {
      $dara.Model.validateArray(this.operationIds);
    }
    if(Array.isArray(this.operationStates)) {
      $dara.Model.validateArray(this.operationStates);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

