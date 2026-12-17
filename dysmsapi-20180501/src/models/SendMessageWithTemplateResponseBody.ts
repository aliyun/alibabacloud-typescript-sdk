// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendMessageWithTemplateResponseBodyNumberDetail extends $dara.Model {
  /**
   * @remarks
   * The carrier network to which the phone number belongs.
   * 
   * @example
   * China Mobile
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
   * Nanjing, Jiangsu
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

export class SendMessageWithTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * 1**************3
   */
  messageId?: string;
  /**
   * @remarks
   * The details of the phone number.
   */
  numberDetail?: SendMessageWithTemplateResponseBodyNumberDetail;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8D23D6
   */
  requestId?: string;
  /**
   * @remarks
   * The submission status of the text message.
   * 
   * @example
   * OK
   */
  responseCode?: string;
  /**
   * @remarks
   * The detailed description of the text message submission status.
   * 
   * @example
   * The SMS Send Request was accepted
   */
  responseDescription?: string;
  /**
   * @remarks
   * The number of billed text message segments.
   * 
   * @example
   * 1
   */
  segments?: string;
  /**
   * @remarks
   * The phone number of the recipient. Format: country code + phone number. Example: 861503871\*\*\*\*.
   * 
   * @example
   * 861503871****
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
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
      messageId: 'string',
      numberDetail: SendMessageWithTemplateResponseBodyNumberDetail,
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

