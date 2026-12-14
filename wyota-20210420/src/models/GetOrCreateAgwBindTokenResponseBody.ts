// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOrCreateAgwBindTokenResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the credential.
   * 
   * @example
   * 2026-12-31 18:30:45:123
   */
  expireTime?: string;
  /**
   * @remarks
   * The binding credential.
   * 
   * @example
   * AB12CD
   */
  ticket?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      ticket: 'Ticket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'string',
      ticket: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetOrCreateAgwBindTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code that indicates the business processing result. If the call fails, you can use this code along with the error message for troubleshooting.
   * 
   * @example
   * PARAM_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The gateway binding credential for the terminal group.
   */
  data?: GetOrCreateAgwBindTokenResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * parameter error
   */
  message?: string;
  /**
   * @remarks
   * The request ID used to locate the call.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. A value of true indicates success, and a value of false indicates failure.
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
      data: GetOrCreateAgwBindTokenResponseBodyData,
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

