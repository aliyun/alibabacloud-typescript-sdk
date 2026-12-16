// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApproveProcessInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The approval action. Valid values:
   * 
   * - Agree: Approves the request.
   * 
   * - Deny: Rejects the request.
   * 
   * This parameter is required.
   * 
   * @example
   * Agree
   */
  approvalAction?: string;
  /**
   * @remarks
   * The approval comment.
   * 
   * This parameter is required.
   * 
   * @example
   * Approve authorization
   */
  approvalComment?: string;
  /**
   * @remarks
   * The idempotency token. A UUID is recommended.
   * 
   * @example
   * 1AFAE64E-D1BE-432B-A9*****
   */
  clientToken?: string;
  /**
   * @remarks
   * The new expiration time of the authorization. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1782541464000
   */
  newExpiration?: number;
  /**
   * @remarks
   * The process instance ID. Approval tickets from both the new and legacy Security Center are supported.
   * 
   * Call the [ListPendingApprovals](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListPendingApprovals) operation with the same caller identity and filter the results by the `DefSchema` and `ResourceType` of the application ticket, such as `DefSchema=MaxCompute` and `ResourceType=["table"]`. Obtain the value from `Data.Data[].ProcessInstanceId` of the target record. When you call the [ListMyRelatedApprovals](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListMyRelatedApprovals) operation, you can also specify `Statuses=["WaitApproval"]` to filter pending approval records. The return path for the process instance ID is the same.
   * 
   * This parameter is required.
   * 
   * @example
   * 332066440109224007
   */
  processInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      approvalAction: 'ApprovalAction',
      approvalComment: 'ApprovalComment',
      clientToken: 'ClientToken',
      newExpiration: 'NewExpiration',
      processInstanceId: 'ProcessInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalAction: 'string',
      approvalComment: 'string',
      clientToken: 'string',
      newExpiration: 'number',
      processInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

