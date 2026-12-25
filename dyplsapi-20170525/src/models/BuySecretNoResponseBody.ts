// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BuySecretNoResponseBodySecretBuyInfoDTO extends $dara.Model {
  /**
   * @remarks
   * The private number, which is the X number.
   * 
   * @example
   * 1390000****
   */
  secretNo?: string;
  static names(): { [key: string]: string } {
    return {
      secretNo: 'SecretNo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      secretNo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BuySecretNoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code of the request.
   * * A value of OK indicates that the request is successful.
   * * For other error codes, see [Error codes](https://help.aliyun.com/document_detail/109196.html).
   * 
   * @example
   * OK
   */
  code?: string;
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
   * 2D1AEB96-96D0-454E-B0DC-AE2A8DF08020
   */
  requestId?: string;
  /**
   * @remarks
   * The struct returned after the operation is successfully called.
   */
  secretBuyInfoDTO?: BuySecretNoResponseBodySecretBuyInfoDTO;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      secretBuyInfoDTO: 'SecretBuyInfoDTO',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      secretBuyInfoDTO: BuySecretNoResponseBodySecretBuyInfoDTO,
    };
  }

  validate() {
    if(this.secretBuyInfoDTO && typeof (this.secretBuyInfoDTO as any).validate === 'function') {
      (this.secretBuyInfoDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

