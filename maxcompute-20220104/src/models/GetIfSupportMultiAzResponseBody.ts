// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetIfSupportMultiAzResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether multi-zone projects can be created. A value of true indicates that the tenant and region associated with the current call support this feature, and false indicates that they do not.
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
   * The request ID of the API call. You can use this ID to query request logs and troubleshoot exceptions.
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

