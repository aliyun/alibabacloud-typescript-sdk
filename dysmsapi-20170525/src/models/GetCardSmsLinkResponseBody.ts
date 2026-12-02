// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCardSmsLinkResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The mobile phone numbers that support card messages.
   * 
   * @example
   * [\"1390000****\",\"1370000****\"]
   */
  cardPhoneNumbers?: string;
  /**
   * @remarks
   * The text message signatures used to apply for the short links of the card messages. When sending messages, the signature, recipient mobile phone number, and short link must correspond to each other one by one.
   * 
   * @example
   * ["Alibaba Cloud","Alibaba Cloud 2"]
   */
  cardSignNames?: string;
  /**
   * @remarks
   * The short links for the card messages.
   * 
   * @example
   * [\"mw2m.cn/LAaGGa\",\"mw2m.cn/LAAaes\"]
   */
  cardSmsLinks?: string;
  /**
   * @remarks
   * The review status of the card message template. Valid values:
   * - **0**: Under review.
   * - **1**: Approved.
   * - **2**: Rejected.
   * 
   * > Messages that are not approved fall back to standard text messages.
   * 
   * @example
   * 0
   */
  cardTmpState?: number;
  /**
   * @remarks
   * The mobile phone numbers that do not support card messages.
   * 
   * @example
   * 1390000****
   */
  notMediaMobiles?: string;
  static names(): { [key: string]: string } {
    return {
      cardPhoneNumbers: 'CardPhoneNumbers',
      cardSignNames: 'CardSignNames',
      cardSmsLinks: 'CardSmsLinks',
      cardTmpState: 'CardTmpState',
      notMediaMobiles: 'NotMediaMobiles',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardPhoneNumbers: 'string',
      cardSignNames: 'string',
      cardSmsLinks: 'string',
      cardTmpState: 'number',
      notMediaMobiles: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCardSmsLinkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code. Valid values:
   * - OK: The request is successful.
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetCardSmsLinkResponseBodyData;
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
   * Indicates whether the API call is successful. Valid values:
   * 
   * - **true**: The call is successful.
   * - **false**: The call fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetCardSmsLinkResponseBodyData,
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

