// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HandleApprovalTaskRequestHandleCommand extends $dara.Model {
  /**
   * @remarks
   * The approval comment.
   * 
   * This parameter is required.
   * 
   * @example
   * Approved
   */
  comment?: string;
  /**
   * @remarks
   * The ID of the approval flow. This value must be the same as the FlowId returned by GetApprovalTaskDetail.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  flowId?: number;
  /**
   * @remarks
   * The processing operation. Valid values: APPROVE and REJECT.
   * 
   * This parameter is required.
   * 
   * @example
   * APPROVE
   */
  operation?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      flowId: 'FlowId',
      operation: 'Operation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      flowId: 'number',
      operation: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class HandleApprovalTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The approval task processing request.
   * 
   * This parameter is required.
   */
  handleCommand?: HandleApprovalTaskRequestHandleCommand;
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
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      handleCommand: 'HandleCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      handleCommand: HandleApprovalTaskRequestHandleCommand,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.handleCommand && typeof (this.handleCommand as any).validate === 'function') {
      (this.handleCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

