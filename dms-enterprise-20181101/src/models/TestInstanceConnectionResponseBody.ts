// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestInstanceConnectionResponseBodyPingResult extends $dara.Model {
  /**
   * @remarks
   * The error type.
   * 
   * @example
   * ACCESS_DENIED
   */
  errorType?: string;
  /**
   * @remarks
   * The error message returned if the execution fails.
   * 
   * @example
   * successful!
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The title.
   * 
   * @example
   * Access denied
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      errorType: 'ErrorType',
      message: 'Message',
      success: 'Success',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorType: 'string',
      message: 'string',
      success: 'boolean',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class TestInstanceConnectionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned if an exception occurs during the request.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned if the call fails.
   * 
   * @example
   * Specified parameter PageSize is not valid.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The returned result.
   */
  pingResult?: TestInstanceConnectionResponseBodyPingResult;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 31853A2B-DC9D-5B39-8492-D2AC8BCF550E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      pingResult: 'PingResult',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      pingResult: TestInstanceConnectionResponseBodyPingResult,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.pingResult && typeof (this.pingResult as any).validate === 'function') {
      (this.pingResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

