// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeToRCSSignatureResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the chatbot.
   * 
   * @example
   * RCS_CHATBOT_123410123
   */
  chatbotCode?: string;
  /**
   * @remarks
   * The unique identifier of the signature.
   * 
   * @example
   * 100000
   */
  signId?: number;
  static names(): { [key: string]: string } {
    return {
      chatbotCode: 'ChatbotCode',
      signId: 'SignId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chatbotCode: 'string',
      signId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpgradeToRCSSignatureResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details returned when access is denied.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code. A return value of OK indicates that the request was successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: UpgradeToRCSSignatureResponseBodyData;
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
   * The ID of the request.
   * 
   * @example
   * A90E4451-FED7-49D2-87C8-00700A8C4D0D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * - **true**: The call was successful.
   * - **false**: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: UpgradeToRCSSignatureResponseBodyData,
      message: 'string',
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

