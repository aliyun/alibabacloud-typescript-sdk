// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExistLxResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a matching commodity instance exists. A value of true indicates that the instance exists. A value of false indicates that the instance does not exist. The result may be empty if the account ownership or region is missing.
   */
  data?: boolean;
  /**
   * @remarks
   * The error code returned when the call fails. The example indicates an internal server error.
   * 
   * @example
   * INTERNAL_SERVER_ERROR
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails. The example indicates an internal server error.
   * 
   * @example
   * Internal Server Error
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the error response. The example indicates that the server encountered an unexpected exception.
   * 
   * @example
   * 500
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID of the call. You can use the ID to query request logs and troubleshoot exceptions.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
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
      data: 'boolean',
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

