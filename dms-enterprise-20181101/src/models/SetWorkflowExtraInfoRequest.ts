// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetWorkflowExtraInfoRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to display the Add Approver button in the DMS ticket approval area when a third-party approval flow is used to approve tickets. Valid values:
   * 
   * - **true** (default): The Add Approver button is displayed in the DMS console.
   * 
   * - **false**: The Add Approver button is not displayed in the DMS ticket approval area.
   * 
   * @example
   * false
   */
  renderAddApprovalNode?: boolean;
  /**
   * @remarks
   * Specifies whether to display the Approve button in the DMS ticket approval area when a third-party approval flow is used to approve tickets. Valid values:
   * 
   * - **true** (default): The Approve button is displayed in the DMS console.
   * 
   * - **false**: The Approve button is not displayed in the DMS ticket approval area.
   * 
   * @example
   * true
   */
  renderAgree?: boolean;
  /**
   * @remarks
   * Specifies whether to display the Cancel button in the DMS ticket approval area when a third-party approval flow is used to approve tickets. Valid values:
   * 
   * - **true** (default): The Cancel button is displayed in the DMS ticket approval area.
   * 
   * - **false**: The Cancel button is not displayed in the DMS ticket approval area.
   * 
   * @example
   * true
   */
  renderCancel?: boolean;
  /**
   * @remarks
   * Specifies whether to display the Reject button in the DMS ticket approval area when a third-party approval flow is used to approve tickets. Valid values:
   * 
   * - **true** (default): The Reject button is displayed in the DMS console.
   * 
   * - **false**: The Reject button is not displayed in the DMS ticket approval area.
   * 
   * @example
   * false
   */
  renderReject?: boolean;
  /**
   * @remarks
   * Specifies whether to display the Transfer button in the DMS ticket approval area when a third-party approval flow is used to approve tickets. Valid values:
   * 
   * - **true** (default): The Transfer button is displayed in the DMS console.
   * 
   * - **false**: The Transfer button is not displayed in the DMS ticket approval area.
   * 
   * @example
   * true
   */
  renderTransfer?: boolean;
  /**
   * @remarks
   * The comment on the third-party approval flow.
   * 
   * @example
   * test
   */
  thirdpartyWorkflowComment?: string;
  /**
   * @remarks
   * The URL of the third-party approval flow.
   * 
   * @example
   * https://xxx
   */
  thirdpartyWorkflowUrl?: string;
  /**
   * @remarks
   * The tenant ID.
   * > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the DMS console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The ID of the approval flow. You can call the [GetOrderBaseInfo](https://help.aliyun.com/document_detail/144642.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 184****
   */
  workflowInstanceId?: number;
  static names(): { [key: string]: string } {
    return {
      renderAddApprovalNode: 'RenderAddApprovalNode',
      renderAgree: 'RenderAgree',
      renderCancel: 'RenderCancel',
      renderReject: 'RenderReject',
      renderTransfer: 'RenderTransfer',
      thirdpartyWorkflowComment: 'ThirdpartyWorkflowComment',
      thirdpartyWorkflowUrl: 'ThirdpartyWorkflowUrl',
      tid: 'Tid',
      workflowInstanceId: 'WorkflowInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      renderAddApprovalNode: 'boolean',
      renderAgree: 'boolean',
      renderCancel: 'boolean',
      renderReject: 'boolean',
      renderTransfer: 'boolean',
      thirdpartyWorkflowComment: 'string',
      thirdpartyWorkflowUrl: 'string',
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

