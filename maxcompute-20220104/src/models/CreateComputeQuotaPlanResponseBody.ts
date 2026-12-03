// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateComputeQuotaPlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * Returns success if the operation is successful.
   * 
   * @example
   * success
   */
  data?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * OBJECT_NOT_EXIST
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * this quota is not exist.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code.
   * - 1xx: Informational - The request was received and is being processed.
   * - 2xx: Success - The request was successfully received, understood, and accepted by the server.
   * - 3xx: Redirection - The request was redirected, and further action is required to complete it.
   * - 4xx: Client error - The request contains bad syntax, invalid parameters, or cannot be fulfilled due to specific request conditions.
   * - 5xx: Server error - The server failed to fulfill the request due to other reasons.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0b87b7e716665825896565060e87a4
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

