// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSchemaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result returned after the schema is successfully deleted.
   * 
   * @example
   * success
   */
  data?: string;
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * schemaName cannot be empty
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the error response. The example shows the status code for a request parameter validation failure.
   * 
   * @example
   * 400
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
      data: 'string',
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

