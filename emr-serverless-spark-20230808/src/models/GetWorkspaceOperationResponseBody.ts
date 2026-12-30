// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkspaceOperationResponseBodyOperationStateChangeReason extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * RESOURCE_EXHAUSTED
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * cu is out of range
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkspaceOperationResponseBodyOperation extends $dara.Model {
  /**
   * @remarks
   * The description of the operation.
   * 
   * @example
   * for create workspace
   */
  description?: string;
  /**
   * @remarks
   * The end time of the operation.
   * 
   * @example
   * 1689055247375
   */
  endTime?: number;
  /**
   * @remarks
   * The failure reason.
   * 
   * @example
   * cu is out of range
   */
  failReason?: string;
  /**
   * @remarks
   * The operation details.
   * 
   * @example
   * others
   */
  operationData?: string;
  /**
   * @remarks
   * The operation ID.
   * 
   * @example
   * op-******
   */
  operationId?: string;
  /**
   * @remarks
   * The operation type.
   * 
   * @example
   * create_workspace
   */
  operationType?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * workspace
   */
  resourceType?: string;
  /**
   * @remarks
   * The start time of the operation.
   * 
   * @example
   * 1689055247375
   */
  startTime?: number;
  /**
   * @remarks
   * The reason for the status change.
   */
  stateChangeReason?: GetWorkspaceOperationResponseBodyOperationStateChangeReason;
  /**
   * @remarks
   * The status of the operation.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * w-******
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      endTime: 'endTime',
      failReason: 'failReason',
      operationData: 'operationData',
      operationId: 'operationId',
      operationType: 'operationType',
      resourceType: 'resourceType',
      startTime: 'startTime',
      stateChangeReason: 'stateChangeReason',
      status: 'status',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      endTime: 'number',
      failReason: 'string',
      operationData: 'string',
      operationId: 'string',
      operationType: 'string',
      resourceType: 'string',
      startTime: 'number',
      stateChangeReason: GetWorkspaceOperationResponseBodyOperationStateChangeReason,
      status: 'string',
      workspaceId: 'string',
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

export class GetWorkspaceOperationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The workspace operation details.
   */
  operation?: GetWorkspaceOperationResponseBodyOperation;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C8944****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      operation: 'operation',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operation: GetWorkspaceOperationResponseBodyOperation,
      requestId: 'string',
    };
  }

  validate() {
    if(this.operation && typeof (this.operation as any).validate === 'function') {
      (this.operation as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

