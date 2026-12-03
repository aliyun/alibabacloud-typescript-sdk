// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RespondAgentActionResponseBodyDataResponse extends $dara.Model {
  /**
   * @remarks
   * The action ID.
   * 
   * @example
   * exec:01J5ZKQ8M7N2P4R6T8V0W2X4Y6
   */
  id?: string;
  /**
   * @remarks
   * The failure reason. For example, empty_answer indicates that no option or text answer was provided for a question action, and unsupported_decision indicates that the approval decision is not within the accepted range.
   * 
   * @example
   * empty_answer
   */
  reason?: string;
  /**
   * @remarks
   * The action processing status, such as resolved.
   * 
   * @example
   * resolved
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      reason: 'reason',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      reason: 'string',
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

export class RespondAgentActionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the responded action.
   * 
   * @example
   * exec:01J5ZKQ8M7N2P4R6T8V0W2X4Y6
   */
  actionId?: string;
  /**
   * @remarks
   * The action category. Valid values: exec, plugin, and question.
   * 
   * @example
   * exec
   */
  approvalKind?: string;
  /**
   * @remarks
   * The conversation ID.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * The effective decision. For approval actions, the value is allow-once or deny. For question actions, the value is resolved.
   * 
   * @example
   * allow-once
   */
  decision?: string;
  /**
   * @remarks
   * The detailed result of the action processing. If the response fails, this field contains the failure reason. Examples include empty_answer (no answer is provided for a question action) and unsupported_decision (the approval decision is not accepted, and allowedDecisions is returned to list the valid values).
   */
  response?: RespondAgentActionResponseBodyDataResponse;
  /**
   * @remarks
   * The agent run ID to which the action belongs. If no run is associated, an empty string is returned.
   * 
   * @example
   * 9f8e7d6c5b4a39281706f5e4d3c2b1a0
   */
  runId?: string;
  /**
   * @remarks
   * Indicates whether the action was successfully responded to.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      actionId: 'actionId',
      approvalKind: 'approvalKind',
      conversationId: 'conversationId',
      decision: 'decision',
      response: 'response',
      runId: 'runId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionId: 'string',
      approvalKind: 'string',
      conversationId: 'string',
      decision: 'string',
      response: RespondAgentActionResponseBodyDataResponse,
      runId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.response && typeof (this.response as any).validate === 'function') {
      (this.response as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RespondAgentActionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response result.
   */
  data?: RespondAgentActionResponseBodyData;
  /**
   * @remarks
   * The error code. This field is not returned if the call is successful. If the call fails, a specific error code is returned to help locate the cause of the error.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is not returned if the call is successful. If the call fails, a human-readable error description is returned.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The business status code. This field is not returned if the call is successful. If the call fails, the corresponding HTTP error code is returned, such as 400, 403, 404, or 500.
   * 
   * @example
   * 400
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID, which uniquely identifies the request and can be used for troubleshooting and log correlation.
   * 
   * @example
   * A3F5B7C9-1D2E-4F6A-8B9C-0D1E2F3A4B5C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: RespondAgentActionResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

