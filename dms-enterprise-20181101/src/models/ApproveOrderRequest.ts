// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApproveOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval node to be added. The node must be a custom approval node. This parameter is required when the ApprovalType parameter is set to ADD_APPROVAL_NODE.
   * 
   * @example
   * 1
   */
  approvalNodeId?: number;
  /**
   * @remarks
   * The position where the approval node is added. This parameter is required when the ApprovalType parameter is set to ADD_APPROVAL_NODE. Valid values:
   * 
   * - **PRE_ADD_APPROVAL_NODE**: add the approval node before the current node
   * - **POST_ADD_APPROVAL_NODE**: add the approval node after the current node
   * 
   * @example
   * POST_ADD_APPROVAL_NODE
   */
  approvalNodePos?: string;
  /**
   * @remarks
   * The approval action. Valid values:
   * - **AGREE**: agree
   * - **CANCEL**: cancel
   * - **REJECT**: reject
   * - **TRANSFER**: transfer
   * - **ADD_APPROVAL_NODE**: add an approval node
   * 
   * This parameter is required.
   * 
   * @example
   * AGREE
   */
  approvalType?: string;
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * test
   */
  comment?: string;
  /**
   * @remarks
   * The ID of the user to whom the ticket is transferred. This parameter is required when the ApprovalType parameter is set to TRANSFER.
   * 
   * @example
   * 12***
   */
  newApprover?: number;
  /**
   * @remarks
   * > Specify this parameter or the NewApprover parameter when the ApprovalType parameter is set to TRANSFER.
   * 
   * The list of IDs of the users to whom the ticket is transferred. Separate multiple user IDs with commas (,).
   * 
   * @example
   * 154***,155***,156***
   */
  newApproverList?: string;
  /**
   * @remarks
   * The ID of the user who transfers the ticket. Default value: the ID of the current user. If the current user is an administrator or a database administrator (DBA), you can specify the ID of another relevant user.
   * 
   * @example
   * 23***
   */
  oldApprover?: number;
  /**
   * @remarks
   * The Alibaba Cloud account UID of the user who actually calls the API operation. <props="china">For more information, see [Specify the API caller](https://help.aliyun.com/document_detail/2835451.html).
   * 
   * @example
   * 21400447956867****
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The workflow instance ID. You can call the [GetOrderBaseInfo](https://help.aliyun.com/document_detail/144642.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  workflowInstanceId?: number;
  static names(): { [key: string]: string } {
    return {
      approvalNodeId: 'ApprovalNodeId',
      approvalNodePos: 'ApprovalNodePos',
      approvalType: 'ApprovalType',
      comment: 'Comment',
      newApprover: 'NewApprover',
      newApproverList: 'NewApproverList',
      oldApprover: 'OldApprover',
      realLoginUserUid: 'RealLoginUserUid',
      tid: 'Tid',
      workflowInstanceId: 'WorkflowInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalNodeId: 'number',
      approvalNodePos: 'string',
      approvalType: 'string',
      comment: 'string',
      newApprover: 'number',
      newApproverList: 'string',
      oldApprover: 'number',
      realLoginUserUid: 'string',
      tid: 'number',
      workflowInstanceId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

