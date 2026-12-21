// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * The error code that can be recognized by programs.
   * 
   * This parameter is required.
   * 
   * @example
   * INVALID_REQUEST
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * This parameter is required.
   * 
   * @example
   * invalid request
   */
  message?: string;
  /**
   * @remarks
   * The request ID of the current call.
   * 
   * This parameter is required.
   * 
   * @example
   * open-service-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OpenServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of a non-2xx error response. This field is mutually exclusive with the status, orderId, and spInstanceId fields in a normal response.
   */
  error?: OpenServiceResponseBodyError;
  /**
   * @remarks
   * The order ID returned when the status is OPENING or ACTIVE. This field is omitted for other statuses and has no default value.
   * 
   * @example
   * 2000000000000001
   */
  orderId?: string;
  /**
   * @remarks
   * The ID of the service instance.
   * 
   * @example
   * sp-example-001
   */
  spInstanceId?: string;
  /**
   * @remarks
   * The service activation status.
   * 
   * This parameter is required.
   * 
   * @example
   * OPENING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      error: 'error',
      orderId: 'orderId',
      spInstanceId: 'spInstanceId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      error: OpenServiceResponseBodyError,
      orderId: 'string',
      spInstanceId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

