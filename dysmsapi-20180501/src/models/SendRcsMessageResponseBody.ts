// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRcsMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The diagnostic information returned when partial permission verification fails, used to troubleshoot denied operations. Restrict access scope and mask sensitive information when logging.
   * 
   * @example
   * {"AuthAction":"dysms:SendRcsMessage"}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request processing result code. Returns OK when accepted successfully. If the call fails, troubleshoot the cause based on the error code. For example, InvalidParameter indicates invalid request parameters.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The description of the request processing result for troubleshooting reference. Determine the acceptance result based on Success and Code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The business result returned when the request is accepted successfully. Save the original value of the messageId field to associate subsequent message status receipts. If a successful response lacks this field, keep the RequestId for verification to avoid automatic resending.
   * 
   * @example
   * {"messageId":"52ea74aa-bf6a-4c33-b995-7bdb0204f661"}
   */
  model?: { [key: string]: any };
  /**
   * @remarks
   * The request ID of this API call. Save this value for troubleshooting. Use Model.messageId to associate message receipts.
   * 
   * @example
   * B7418E45-4A09-4A9B-8B07-3E9233012F12
   */
  requestId?: string;
  /**
   * @remarks
   * Specifies whether the send request has been accepted. A value of true and a Code of OK indicate that the platform has accepted the request. Refer to the corresponding status receipt to check whether the message is delivered or read.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      message: 'Message',
      model: 'Model',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      message: 'string',
      model: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.model) {
      $dara.Model.validateMap(this.model);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

