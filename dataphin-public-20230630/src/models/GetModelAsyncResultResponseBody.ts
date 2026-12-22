// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetModelAsyncResultResponseBodyDataApprovalInfo extends $dara.Model {
  /**
   * @remarks
   * The ID of the current approval application, used to locate the approval ticket. Do not use it as SubmissionId.
   * 
   * @example
   * 10002
   */
  applyId?: number;
  /**
   * @remarks
   * The approval status. Valid values:
   * - WAITING_APPROVAL: Pending approval.
   * - APPROVED: Approved.
   * - REJECTED: Rejected.
   * - REVOKED: Revoked.
   * - FAILED: Approval failed.
   * 
   * @example
   * APPROVED
   */
  approvalStatus?: string;
  /**
   * @remarks
   * The approval type. A value of OBJECT_CODE_REVIEW indicates object code review.
   * 
   * @example
   * OBJECT_CODE_REVIEW
   */
  approvalType?: string;
  /**
   * @remarks
   * The ID of the approval flow, used to locate the review process. To query the current operation, pass the original SubmissionId.
   * 
   * @example
   * 10001
   */
  flowId?: number;
  static names(): { [key: string]: string } {
    return {
      applyId: 'ApplyId',
      approvalStatus: 'ApprovalStatus',
      approvalType: 'ApprovalType',
      flowId: 'FlowId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyId: 'number',
      approvalStatus: 'string',
      approvalType: 'string',
      flowId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModelAsyncResultResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The error code for the item. If the value is NONE_DEPENDENCY, NODE_NOT_FOUND, or LACK_DEPENDENCY, check the upstream nodes and dependency configurations. For other errors, troubleshoot based on ErrorMessage.
   * 
   * @example
   * NONE_DEPENDENCY
   */
  errorCode?: string;
  /**
   * @remarks
   * The details of the failure, interruption, or warning for the object. After fixing the issue, retry only for the objects that need processing.
   * 
   * @example
   * Configure at least one valid upstream dependency node for the current cycle
   */
  errorMessage?: string;
  /**
   * @remarks
   * The original object ID of the current operation. When operating on metrics or business filters, this is the corresponding metric or filter ID. For batch operations, use this field to match the input.
   * 
   * @example
   * 223396
   */
  modelId?: number;
  /**
   * @remarks
   * The ID string of the published object. This may be empty during submission, and multiple metrics may share the same published object. For offline or deletion operations, this corresponds to the model ID. Use ModelId to match the original input.
   * 
   * @example
   * 223396
   */
  objectId?: string;
  /**
   * @remarks
   * The object type. Valid values: DIM_LOGICAL_TABLE (dimension table), FCT_LOGICAL_TABLE (fact table), SUMMARY_LOGICAL_TABLE (aggregate table), ATOM_INDEX (atomic metric), BIZ_CONDITION (business filter), and DERIVED_INDEX (derived metric). Submitting an existing calculated metric may return CALC_DERIVED_INDEX. Submitting an existing expert mode metric may return DOMAIN_SUMMARY_TABLE or UNIT_SUMMARY_TABLE. Automatically calculated metrics created in batches are processed as DERIVED_INDEX.
   * 
   * @example
   * DIM_LOGICAL_TABLE
   */
  objectType?: string;
  /**
   * @remarks
   * For offline, deletion, enumeration or virtual dimension submission, and derived metric submission, only RUNNING, SUCCESS, and FAILED are returned. Other submissions may also return WARNING or INTERRUPTED. Table submissions that involve approval may also return WAITING_APPROVAL, REJECTED, and REVOKED.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      modelId: 'ModelId',
      objectId: 'ObjectId',
      objectType: 'ObjectType',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      modelId: 'number',
      objectId: 'string',
      objectType: 'string',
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

export class GetModelAsyncResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Returned when a common dimension or fact table submission involves code review. Submissions of metrics and business filters, as well as offline and deletion operations, do not require approval. After approval is granted, you must still query the final status of the operation.
   */
  approvalInfo?: GetModelAsyncResultResponseBodyDataApprovalInfo;
  /**
   * @remarks
   * The number of failed objects, including those with FAILED, REJECTED, and REVOKED statuses. If the operation is not complete, the sum of successful and failed objects may be less than the total count.
   * 
   * @example
   * 0
   */
  failedCount?: number;
  /**
   * @remarks
   * The details returned by operation object. For batch operations, match the input IDs by ModelId and check the status and errors item by item.
   */
  items?: GetModelAsyncResultResponseBodyDataItems[];
  /**
   * @remarks
   * Returned only for submission operations. A value of true indicates that the submission must still be published to the production environment after it succeeds. A value of false indicates that no separate publishing is required. Omitted for offline and deletion operations.
   * 
   * @example
   * true
   */
  publishRequired?: boolean;
  /**
   * @remarks
   * For a single object, this is consistent with the Status of the item in Items. Valid values: RUNNING, SUCCESS, and FAILED. Depending on the submission scenario, WARNING and INTERRUPTED may also be returned. For table submissions that involve approval, WAITING_APPROVAL, REJECTED, and REVOKED may also be returned. For multiple objects, only RUNNING (processing), SUCCESS (all successful), FAILED (all failed), or PARTIAL_SUCCESS (partially successful) is returned. Check the details by ModelId.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The number of successful objects, including those with SUCCESS and WARNING statuses. Check the warning messages.
   * 
   * @example
   * 1
   */
  successCount?: number;
  /**
   * @remarks
   * The number of objects involved in the current operation, including objects that have not finished processing.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      approvalInfo: 'ApprovalInfo',
      failedCount: 'FailedCount',
      items: 'Items',
      publishRequired: 'PublishRequired',
      status: 'Status',
      successCount: 'SuccessCount',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalInfo: GetModelAsyncResultResponseBodyDataApprovalInfo,
      failedCount: 'number',
      items: { 'type': 'array', 'itemType': GetModelAsyncResultResponseBodyDataItems },
      publishRequired: 'boolean',
      status: 'string',
      successCount: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.approvalInfo && typeof (this.approvalInfo as any).validate === 'function') {
      (this.approvalInfo as any).validate();
    }
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetModelAsyncResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, check this code together with Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The overall and itemized results of the operation. A successful request does not mean the original operation succeeded. Check Status first.
   */
  data?: GetModelAsyncResultResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the current request. The success of the business operation depends on Success and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result description of the request. If the request fails, check this message together with Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the current request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the current request is successful. If the value is false, check Code and Message. If the value is true, you must still check Data.Status to determine the result of the original operation.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetModelAsyncResultResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

