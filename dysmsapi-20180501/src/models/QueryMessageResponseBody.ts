// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class QueryMessageResponseBodyNumberDetail extends $dara.Model {
  /**
   * @remarks
   * The carrier network to which the number belongs.
   * 
   * @example
   * CMI
   */
  carrier?: string;
  /**
   * @remarks
   * The country to which the number belongs.
   * 
   * @example
   * China
   */
  country?: string;
  /**
   * @remarks
   * The region to which the number belongs.
   * 
   * @example
   * HongKong
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      carrier: 'Carrier',
      country: 'Country',
      region: 'Region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      carrier: 'string',
      country: 'string',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryMessageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The delivery status code of the SMS message.
   * 
   * @example
   * DELIVERED
   */
  errorCode?: string;
  /**
   * @remarks
   * The description of the SMS delivery status code.
   * 
   * @example
   * success
   */
  errorDescription?: string;
  /**
   * @remarks
   * The content of the SMS message.
   * 
   * @example
   * Hello!
   */
  message?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * 1008030xxx3003
   */
  messageId?: string;
  /**
   * @remarks
   * The number details.
   */
  numberDetail?: QueryMessageResponseBodyNumberDetail;
  /**
   * @remarks
   * The time when the carrier receipt is received for the sent SMS message.
   * 
   * @example
   * Mon, 24 Dec 2018 16:58:22 +0800
   */
  receiveDate?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8D28D0
   */
  requestId?: string;
  /**
   * @remarks
   * The submission status of the SMS message.
   * 
   * @example
   * OK
   */
  responseCode?: string;
  /**
   * @remarks
   * The detailed description of the SMS submission status.
   * 
   * @example
   * The SMS Send Request was accepted
   */
  responseDescription?: string;
  /**
   * @remarks
   * The time when the SMS message is forwarded to the carrier.
   * 
   * @example
   * Mon, 24 Dec 2018 16:58:22 +0800
   */
  sendDate?: string;
  /**
   * @remarks
   * The delivery status of the SMS message. Valid values:
   * - 1: Delivered.
   * - 2: Delivery failed. 
   * - 3: Delivering.
   * 
   * @example
   * 1
   */
  status?: string;
  /**
   * @remarks
   * The recipient number.
   * 
   * @example
   * 6581xxx810
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorDescription: 'ErrorDescription',
      message: 'Message',
      messageId: 'MessageId',
      numberDetail: 'NumberDetail',
      receiveDate: 'ReceiveDate',
      requestId: 'RequestId',
      responseCode: 'ResponseCode',
      responseDescription: 'ResponseDescription',
      sendDate: 'SendDate',
      status: 'Status',
      to: 'To',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorDescription: 'string',
      message: 'string',
      messageId: 'string',
      numberDetail: QueryMessageResponseBodyNumberDetail,
      receiveDate: 'string',
      requestId: 'string',
      responseCode: 'string',
      responseDescription: 'string',
      sendDate: 'string',
      status: 'string',
      to: 'string',
    };
  }

  validate() {
    if(this.numberDetail && typeof (this.numberDetail as any).validate === 'function') {
      (this.numberDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

