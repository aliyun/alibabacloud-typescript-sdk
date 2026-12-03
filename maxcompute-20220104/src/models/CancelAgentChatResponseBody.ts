// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CancelAgentChatResponseBodyData extends $dara.Model {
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
   * Indicates whether the cancellation request is successfully propagated to the agent runtime.
   * 
   * @example
   * true
   */
  openclawCancelled?: string;
  /**
   * @remarks
   * The reason for the cancellation failure or why no cancellation occurred. An empty string is returned if the cancellation is successful. If expectedTurnId is specified and the turn has already ended, TURN_ENDED is returned.
   * 
   * @example
   * TURN_ENDED
   */
  reason?: string;
  /**
   * @remarks
   * The ID of the canceled agent run. An empty string is returned if no active run is canceled.
   * 
   * @example
   * 9f8e7d6c5b4a39281706f5e4d3c2b1a0
   */
  runId?: string;
  /**
   * @remarks
   * Indicates whether the generation is successfully stopped.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      conversationId: 'conversationId',
      openclawCancelled: 'openclawCancelled',
      reason: 'reason',
      runId: 'runId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversationId: 'string',
      openclawCancelled: 'string',
      reason: 'string',
      runId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CancelAgentChatResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cancellation result.
   */
  data?: CancelAgentChatResponseBodyData;
  /**
   * @remarks
   * The error code. This field is not returned if the call is successful. If the call fails, a specific error code is returned to help identify the cause of the error.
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
      data: CancelAgentChatResponseBodyData,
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

