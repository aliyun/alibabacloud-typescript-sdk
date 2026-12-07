// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveLogviewResponseBody extends $dara.Model {
  /**
   * @remarks
   * The file stream in the HTTP response. Read this stream upon a successful download.
   * 
   * @example
   * {"currentEpochMilli":1767225600000,"subStatusHistory":[],"operationHistory":[]}
   */
  data?: any;
  /**
   * @remarks
   * The error code. This field is empty upon success.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is empty upon success.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The status code in the response body. This field is empty upon a successful query.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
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

