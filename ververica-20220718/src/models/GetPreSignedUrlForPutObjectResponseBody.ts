// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { GetPreSignedUrlForObjectResult } from "./GetPreSignedUrlForObjectResult";


export class GetPreSignedUrlForPutObjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The file upload URL.
   */
  data?: GetPreSignedUrlForObjectResult;
  /**
   * @remarks
   * The business error code. This parameter is not empty when success is false, and is empty when success is true.
   * 
   * @example
   * 990301
   */
  errorCode?: string;
  /**
   * @remarks
   * The business error message. This parameter is not empty when success is false, and is empty when success is true.
   * 
   * @example
   * The file does not exist
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code, which is always 200. The success parameter indicates whether the request is successful.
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
   * 1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      httpCode: 'httpCode',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetPreSignedUrlForObjectResult,
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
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

