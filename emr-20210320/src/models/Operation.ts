// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OperationStateChangeReason } from "./OperationStateChangeReason";


export class Operation extends $dara.Model {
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
   * The creation time.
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
   * The end time.
   * 
   * @example
   * 1628589439114
   */
  endTime?: number;
  /**
   * @remarks
   * The operation ID.
   * 
   * @example
   * op-13c37a77c505****
   */
  operationId?: string;
  /**
   * @remarks
   * The operation state. Valid values:
   * - IN_PROGRESS: in progress
   * - COMPLETED: completed
   * - HUMAN_PROCESSING: manual intervention
   * - FAILED: failed
   * 
   * @example
   * COMPLETED
   */
  operationState?: string;
  /**
   * @remarks
   * The operation type.
   * 
   * @example
   * CREATE_CLUSTER
   */
  operationType?: string;
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 1628589439114
   */
  startTime?: number;
  /**
   * @remarks
   * The reason for the operation state change.
   */
  stateChangeReason?: OperationStateChangeReason;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      createTime: 'CreateTime',
      description: 'Description',
      endTime: 'EndTime',
      operationId: 'OperationId',
      operationState: 'OperationState',
      operationType: 'OperationType',
      startTime: 'StartTime',
      stateChangeReason: 'StateChangeReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      createTime: 'number',
      description: 'string',
      endTime: 'number',
      operationId: 'string',
      operationState: 'string',
      operationType: 'string',
      startTime: 'number',
      stateChangeReason: OperationStateChangeReason,
    };
  }

  validate() {
    if(this.stateChangeReason && typeof (this.stateChangeReason as any).validate === 'function') {
      (this.stateChangeReason as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

