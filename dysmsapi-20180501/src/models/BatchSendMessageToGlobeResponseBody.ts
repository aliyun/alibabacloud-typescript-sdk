// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchSendMessageToGlobeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of numbers to which the text messages failed to be sent.
   * 
   * @example
   * ["931520581****","931530581****"]
   */
  failedList?: string;
  /**
   * @remarks
   * The sender ID. The value is the sender ID that you specified in the request.
   * 
   * @example
   * Alicloud321
   */
  from?: string;
  /**
   * @remarks
   * The IDs of the messages that were successfully sent.
   * 
   * @example
   * ["123****","124****"]
   */
  messageIdList?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8D28D3
   */
  requestId?: string;
  /**
   * @remarks
   * The response code. A value of OK indicates that the request is successful. For other error codes, see [Error codes](https://www.alibabacloud.com/help/zh/short-message-service/latest/error-codes).
   * 
   * @example
   * OK
   */
  responseCode?: string;
  /**
   * @remarks
   * The description of the response code.
   * 
   * @example
   * The SMS Send Request was accepted
   */
  responseDescription?: string;
  /**
   * @remarks
   * The number of text messages that were successfully sent.
   * 
   * @example
   * 2
   */
  successCount?: string;
  static names(): { [key: string]: string } {
    return {
      failedList: 'FailedList',
      from: 'From',
      messageIdList: 'MessageIdList',
      requestId: 'RequestId',
      responseCode: 'ResponseCode',
      responseDescription: 'ResponseDescription',
      successCount: 'SuccessCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedList: 'string',
      from: 'string',
      messageIdList: 'string',
      requestId: 'string',
      responseCode: 'string',
      responseDescription: 'string',
      successCount: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

