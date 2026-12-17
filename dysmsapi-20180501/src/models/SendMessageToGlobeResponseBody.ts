// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendMessageToGlobeResponseBodyNumberDetail extends $dara.Model {
  /**
   * @remarks
   * The carrier network to which the phone number belongs.
   * 
   * @example
   * CMI
   */
  carrier?: string;
  /**
   * @remarks
   * The country to which the phone number belongs.
   * 
   * @example
   * China
   */
  country?: string;
  /**
   * @remarks
   * The region to which the phone number belongs.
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

export class SendMessageToGlobeResponseBody extends $dara.Model {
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
   * The message ID.
   * 
   * @example
   * 1008030300****
   */
  messageId?: string;
  /**
   * @remarks
   * The details of the phone number.
   */
  numberDetail?: SendMessageToGlobeResponseBodyNumberDetail;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8DE990
   */
  requestId?: string;
  /**
   * @remarks
   * The submit status code of the text message.
   * 
   * @example
   * OK
   */
  responseCode?: string;
  /**
   * @remarks
   * The description of the submit status code.
   * 
   * @example
   * The SMS Send Request was accepted
   */
  responseDescription?: string;
  /**
   * @remarks
   * The number of billed message segments.
   * 
   * @example
   * 1
   */
  segments?: string;
  /**
   * @remarks
   * The recipient phone number.
   * 
   * @example
   * 1380000****
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'From',
      messageId: 'MessageId',
      numberDetail: 'NumberDetail',
      requestId: 'RequestId',
      responseCode: 'ResponseCode',
      responseDescription: 'ResponseDescription',
      segments: 'Segments',
      to: 'To',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      messageId: 'string',
      numberDetail: SendMessageToGlobeResponseBodyNumberDetail,
      requestId: 'string',
      responseCode: 'string',
      responseDescription: 'string',
      segments: 'string',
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

