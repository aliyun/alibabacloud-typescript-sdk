// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifySmsCodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * - If OK is returned, the request is successful.
   * 
   * - For other error codes, see [Server-side API response codes](https://help.aliyun.com/document_detail/85198.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * Specifies whether the verification is successful. Valid values:
   * 
   * - **true**: The verification is successful.
   * 
   * - **false**: The verification failed.
   * 
   * @example
   * true
   */
  data?: boolean;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * Request succeeded
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8906582E-6722
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'boolean',
      message: 'string',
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

