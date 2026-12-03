// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMobileResponseBodyGetMobileResultDTO extends $dara.Model {
  /**
   * @remarks
   * The retrieved mobile phone number.
   * >Notice: The example value of this field is desensitized. An 11-digit plaintext mobile phone number is returned when the number is successfully retrieved.
   * 
   * @example
   * 139****1234
   */
  mobile?: string;
  static names(): { [key: string]: string } {
    return {
      mobile: 'Mobile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mobile: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMobileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see [Server API response codes](https://help.aliyun.com/document_detail/85198.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The struct.
   */
  getMobileResultDTO?: GetMobileResponseBodyGetMobileResultDTO;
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
      getMobileResultDTO: 'GetMobileResultDTO',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      getMobileResultDTO: GetMobileResponseBodyGetMobileResultDTO,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.getMobileResultDTO && typeof (this.getMobileResultDTO as any).validate === 'function') {
      (this.getMobileResultDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

