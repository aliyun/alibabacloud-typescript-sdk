// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsSignResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code.
   * 
   * * A value of OK indicates that the request is successful.
   * * For other error codes, see [Error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The date and time when the SMS signature was created.
   * 
   * @example
   * 2019-01-08 16:44:13
   */
  createDate?: string;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The review remarks.
   * 
   * - If the review status is **Approved** or **Under review**, the Reason parameter displays "No review remarks".
   * - If the review status is **Rejected**, the Reason parameter displays the specific reason for the rejection.
   * 
   * @example
   * The file cannot prove the authenticity of the information. Upload it again
   */
  reason?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CC89A90C-978F-46AC-B80D-54738371E7CA
   */
  requestId?: string;
  /**
   * @remarks
   * The SMS signature.
   * 
   * @example
   * Alibaba Cloud
   */
  signName?: string;
  /**
   * @remarks
   * The review status of the signature. Valid values:
   * 
   * - **0**: Under review.
   * - **1**: Approved.
   * - **2**: Rejected. Check the Reason response parameter for the reason.
   * - **10**: Canceled.
   * 
   * @example
   * 1
   */
  signStatus?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      createDate: 'CreateDate',
      message: 'Message',
      reason: 'Reason',
      requestId: 'RequestId',
      signName: 'SignName',
      signStatus: 'SignStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      createDate: 'string',
      message: 'string',
      reason: 'string',
      requestId: 'string',
      signName: 'string',
      signStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

