// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ActivateQwenCreateApiResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The reason for the failure or unsubscription when the status is `FAILED`, or the items to be verified when the status is `PENDING_CONFIRMATION`. This field is omitted when the status is `ACTIVE` or `ACTIVATING`.
   * 
   * @example
   * The service has been unsubscribed and cannot be reactivated in the current period
   */
  failMessage?: string;
  /**
   * @remarks
   * The activation status. Valid values:
   * - `ACTIVATING`: The activation is being processed.
   * - `ACTIVE`: The service is activated.
   * - `FAILED`: The activation failed or the service has been unsubscribed.
   * - `PENDING_CONFIRMATION`: The order placement or activation result is not confirmed. Contact technical support to verify the original order.
   * 
   * @example
   * FAILED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      failMessage: 'failMessage',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failMessage: 'string',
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

export class ActivateQwenCreateApiResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. `OK` indicates that the API operation has returned the activation result. Check `data.status` to determine whether the service is activated. If an error occurs, the corresponding error code is returned, such as `BAD_REQUEST`.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The activation result for the Alibaba Cloud account to which the caller belongs. This includes the activation status and the reason description if applicable. If a RAM user calls the operation, the result of the parent Alibaba Cloud account is returned.
   */
  data?: ActivateQwenCreateApiResponseBodyData;
  /**
   * @remarks
   * The text description of `code`. The value is `success` when `code` is `OK`. If the activation fails or the order needs to be verified, check `data.failMessage`.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID of the API call. Provide this value when you troubleshoot call issues or contact technical support.
   * 
   * @example
   * demo-request-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ActivateQwenCreateApiResponseBodyData,
      message: 'string',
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

