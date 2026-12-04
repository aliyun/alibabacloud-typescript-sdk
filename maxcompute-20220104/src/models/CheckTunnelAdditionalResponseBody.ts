// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckTunnelAdditionalResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether Tunnel overlay quota is enabled for the current tenant. Valid values:
   * - true: Enabled.
   * - false: Disabled.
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
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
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

