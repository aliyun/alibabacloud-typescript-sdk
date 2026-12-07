// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProcessApprovalRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval request. The value can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * APR-cn-hangzhou-00000000-0000-4000-8000-000000000001
   */
  approvalReqId?: string;
  /**
   * @remarks
   * The action to perform on the approval request. Valid values:
   * - Approve: Approves the request. Only designated approvers can approve the request.
   * - Reject: Rejects the request. Only designated approvers can reject the request.
   * - Recall: Recalls the request. Only the initiator can recall the request.
   * 
   * This parameter is required.
   * 
   * @example
   * Approve
   */
  decision?: string;
  static names(): { [key: string]: string } {
    return {
      approvalReqId: 'ApprovalReqId',
      decision: 'Decision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalReqId: 'string',
      decision: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

