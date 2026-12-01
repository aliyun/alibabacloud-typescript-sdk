// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResourceOperation extends $dara.Model {
  /**
   * @remarks
   * The resource change initiator ID.
   * 
   * @example
   * 1884692****
   */
  creatorId?: string;
  /**
   * @remarks
   * The resource change creation time.
   * 
   * @example
   * 2023-06-22T00:00:00Z
   */
  gmtCreatedTime?: string;
  /**
   * @remarks
   * The resource change end time.
   * 
   * @example
   * 2023-06-22T00:02:00Z
   */
  gmtEndTime?: string;
  /**
   * @remarks
   * The resource change update time.
   * 
   * @example
   * 2024-07-10T11:49:47Z
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * The resource change start time.
   * 
   * @example
   * 2023-06-22T00:01:00Z
   */
  gmtStartTime?: string;
  /**
   * @remarks
   * The resource change object ID.
   * 
   * @example
   * quotaxxx
   */
  objectId?: string;
  /**
   * @remarks
   * The resource change object type.
   * 
   * @example
   * Quota
   */
  objectType?: string;
  /**
   * @remarks
   * The resource change description.
   * 
   * @example
   * A user requests to change the Desired Capacity from 4 to 5.
   */
  operationDescription?: string;
  /**
   * @remarks
   * The resource change ID.
   * 
   * @example
   * operation-123
   */
  operationId?: string;
  /**
   * @remarks
   * The resource change details.
   * 
   * @example
   * {"ScaleQuota":{"Min":{"NodeSpecs":[{"Type":"ecs.gn6i-c8g1.2xlarge","Count":20,"IncludeNodes":["A","B","C"],"ExcludeNodes":["D"]}]}}}
   */
  operationSpecJson?: string;
  /**
   * @remarks
   * The resource change type.
   * 
   * @example
   * ScaleQuota
   */
  operationType?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * ResourceCreating
   */
  reasonCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Creating Quota Cluster
   */
  reasonMessage?: string;
  /**
   * @remarks
   * The resource change status.
   * 
   * @example
   * Executing
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      creatorId: 'CreatorId',
      gmtCreatedTime: 'GmtCreatedTime',
      gmtEndTime: 'GmtEndTime',
      gmtModifiedTime: 'GmtModifiedTime',
      gmtStartTime: 'GmtStartTime',
      objectId: 'ObjectId',
      objectType: 'ObjectType',
      operationDescription: 'OperationDescription',
      operationId: 'OperationId',
      operationSpecJson: 'OperationSpecJson',
      operationType: 'OperationType',
      reasonCode: 'ReasonCode',
      reasonMessage: 'ReasonMessage',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creatorId: 'string',
      gmtCreatedTime: 'string',
      gmtEndTime: 'string',
      gmtModifiedTime: 'string',
      gmtStartTime: 'string',
      objectId: 'string',
      objectType: 'string',
      operationDescription: 'string',
      operationId: 'string',
      operationSpecJson: 'string',
      operationType: 'string',
      reasonCode: 'string',
      reasonMessage: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

