// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoScalingActivitiesResponseBodyScalingActivitiesInstanceTypeDetails extends $dara.Model {
  /**
   * @remarks
   * The name of the instance type.
   * 
   * @example
   * ecs.g6.xlarge
   */
  instanceType?: string;
  /**
   * @remarks
   * The list of pay-as-you-go instance IDs.
   */
  onDemandInstanceIds?: string[];
  /**
   * @remarks
   * The list of spot instance IDs.
   */
  spotInstanceIds?: string[];
  static names(): { [key: string]: string } {
    return {
      instanceType: 'InstanceType',
      onDemandInstanceIds: 'OnDemandInstanceIds',
      spotInstanceIds: 'SpotInstanceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceType: 'string',
      onDemandInstanceIds: { 'type': 'array', 'itemType': 'string' },
      spotInstanceIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.onDemandInstanceIds)) {
      $dara.Model.validateArray(this.onDemandInstanceIds);
    }
    if(Array.isArray(this.spotInstanceIds)) {
      $dara.Model.validateArray(this.spotInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoScalingActivitiesResponseBodyScalingActivities extends $dara.Model {
  /**
   * @remarks
   * The ID of the scaling activity.
   * 
   * @example
   * asa-36373b084d6b4b13aa50f4129a9e****
   */
  activityId?: string;
  /**
   * @remarks
   * The state of the scaling activity. Valid values:
   * - REJECTED: Rejected.
   * - SUCCESSFUL: Successful.
   * - FAILED: Failed.
   * - IN_PROGRESS: In progress.
   * 
   * @example
   * IN_PROGRESS
   */
  activityState?: string;
  /**
   * @remarks
   * The type of the scaling activity. Valid values:
   * - SCALE_OUT: Scale-out.
   * - SCALE_IN: Scale-in.
   * 
   * @example
   * SCALE_OUT
   */
  activityType?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * c-b933c5aac8fe****
   */
  clusterId?: string;
  /**
   * @remarks
   * The description of the scaling activity.
   * 
   * @example
   * clusterId not exist
   */
  description?: string;
  /**
   * @remarks
   * The end time of the scaling activity. Unit: milliseconds.
   * 
   * @example
   * 1639715634819
   */
  endTime?: number;
  /**
   * @remarks
   * The expected number of instances to be scaled.
   * 
   * @example
   * 10
   */
  expectNum?: number;
  /**
   * @remarks
   * The details of the instance types.
   */
  instanceTypeDetails?: ListAutoScalingActivitiesResponseBodyScalingActivitiesInstanceTypeDetails[];
  /**
   * @remarks
   * The number of instances for each instance type.
   * 
   * @example
   * {"ecs.r6.xlarge":2}
   */
  instanceTypeToNum?: { [key: string]: number };
  /**
   * @remarks
   * The node group ID.
   * 
   * @example
   * ng-869471354ecd****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The name of the node group.
   * 
   * @example
   * task-01
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The ID of the operation.
   * 
   * @example
   * op-13c37a77c505****
   */
  operationId?: string;
  /**
   * @remarks
   * The type of the policy.
   * 
   * @example
   * PRIORITY
   */
  policyType?: string;
  /**
   * @remarks
   * The name of the scaling rule.
   * 
   * @example
   * scaling-out-memory
   */
  ruleName?: string;
  /**
   * @remarks
   * The start time of the scaling activity. Unit: milliseconds.
   * 
   * @example
   * 1639714634819
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      activityId: 'ActivityId',
      activityState: 'ActivityState',
      activityType: 'ActivityType',
      clusterId: 'ClusterId',
      description: 'Description',
      endTime: 'EndTime',
      expectNum: 'ExpectNum',
      instanceTypeDetails: 'InstanceTypeDetails',
      instanceTypeToNum: 'InstanceTypeToNum',
      nodeGroupId: 'NodeGroupId',
      nodeGroupName: 'NodeGroupName',
      operationId: 'OperationId',
      policyType: 'PolicyType',
      ruleName: 'RuleName',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activityId: 'string',
      activityState: 'string',
      activityType: 'string',
      clusterId: 'string',
      description: 'string',
      endTime: 'number',
      expectNum: 'number',
      instanceTypeDetails: { 'type': 'array', 'itemType': ListAutoScalingActivitiesResponseBodyScalingActivitiesInstanceTypeDetails },
      instanceTypeToNum: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      nodeGroupId: 'string',
      nodeGroupName: 'string',
      operationId: 'string',
      policyType: 'string',
      ruleName: 'string',
      startTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceTypeDetails)) {
      $dara.Model.validateArray(this.instanceTypeDetails);
    }
    if(this.instanceTypeToNum) {
      $dara.Model.validateMap(this.instanceTypeToNum);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoScalingActivitiesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned for this request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The position of the returned data.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C8944****
   */
  requestId?: string;
  /**
   * @remarks
   * The scaling activity list.
   */
  scalingActivities?: ListAutoScalingActivitiesResponseBodyScalingActivities[];
  /**
   * @remarks
   * The total number of entries that meet the request conditions.
   * 
   * @example
   * 200
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      scalingActivities: 'ScalingActivities',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      scalingActivities: { 'type': 'array', 'itemType': ListAutoScalingActivitiesResponseBodyScalingActivities },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.scalingActivities)) {
      $dara.Model.validateArray(this.scalingActivities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

