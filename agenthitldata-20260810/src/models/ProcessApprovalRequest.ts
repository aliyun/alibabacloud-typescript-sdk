// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProcessApprovalRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval ticket. The value can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * APR-cn-hangzhou-00000000-0000-4000-8000-000000000001
   */
  approvalReqId?: string;
  /**
   * @remarks
   * The action to perform on the approval ticket. Valid values:
   * - Approve: Approves the ticket. Only designated approvers can approve the ticket.
   * - Reject: Rejects the ticket. Only designated approvers can reject the ticket.
   * - Recall: Recalls the ticket. Only the initiator can recall the ticket.
   * 
   * This parameter is required.
   * 
   * @example
   * Approve
   */
  decision?: string;
  /**
   * @remarks
   * The execution mode after the approval ticket is approved.
   * 
   * @example
   * AutoExecute
   */
  postApprovalExecutionMode?: string;
  static names(): { [key: string]: string } {
    return {
      approvalReqId: 'ApprovalReqId',
      decision: 'Decision',
      postApprovalExecutionMode: 'PostApprovalExecutionMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalReqId: 'string',
      decision: 'string',
      postApprovalExecutionMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

