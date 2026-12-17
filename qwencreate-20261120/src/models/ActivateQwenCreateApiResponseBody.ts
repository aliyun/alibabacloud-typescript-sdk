// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ActivateQwenCreateApiResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The reason for failure or unsubscription when the status is `FAILED`, or the items to be verified when the status is `PENDING_CONFIRMATION`. This field is omitted when the status is `ACTIVE` or `ACTIVATING`.
   * 
   * @example
   * The service has been unsubscribed and reactivation is not supported in the current period
   */
  failMessage?: string;
  /**
   * @remarks
   * The activation status. Valid values: `ACTIVATING`: The activation is in progress. `ACTIVE`: The service is activated. `FAILED`: The activation failed or the service is unsubscribed. `PENDING_CONFIRMATION`: The order or activation result is not confirmed. Contact technical support to verify the original order.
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
   * The result code of the request. `OK` indicates that the API operation returned the activation result. To check whether the service is activated, refer to `data.status`. If an error occurs, the corresponding error code is returned, such as `BAD_REQUEST`.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The activation result for the Alibaba Cloud account to which the caller belongs, including the activation status and the reason if applicable. If a RAM user calls this operation, the result of the parent Alibaba Cloud account is returned.
   */
  data?: ActivateQwenCreateApiResponseBodyData;
  /**
   * @remarks
   * The text description of `code`. If `code` is `OK`, the value is `success`. If the activation fails or the order needs to be verified, refer to `data.failMessage`.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request. Provide this value when you troubleshoot API call issues or contact technical support.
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

