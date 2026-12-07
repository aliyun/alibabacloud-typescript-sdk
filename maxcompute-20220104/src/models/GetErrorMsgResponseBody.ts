// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetErrorMsgResponseBody extends $dara.Model {
  /**
   * @remarks
   * The execution result and error details of the job instance. The content varies based on the job type.
   * 
   * @example
   * Sample job error details
   */
  data?: any;
  /**
   * @remarks
   * The error code. This field is empty if the operation is successful.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is empty if the operation is successful.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code in the response body. This field is empty if the query is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID for troubleshooting.
   * 
   * @example
   * 4C10A9B2-301D-4D8F-A772-7EC99C000001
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
      data: 'any',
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

