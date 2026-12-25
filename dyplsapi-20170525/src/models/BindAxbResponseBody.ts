// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BindAxbResponseBodySecretBindDTO extends $dara.Model {
  /**
   * @remarks
   * This parameter is not applicable to the BindAxb operation. Ignore this response parameter.
   * 
   * @example
   * 130
   */
  extension?: string;
  /**
   * @remarks
   * The purchased private number, which is Number X.
   * 
   * @example
   * 171****1893
   */
  secretNo?: string;
  /**
   * @remarks
   * The number binding ID.
   * 
   * > You can use the returned **number binding ID** to call the [QuerySubscriptionDetail](https://www.alibabacloud.com/help/en/pnp/developer-reference/api-dyplsapi-2017-05-25-querysubscriptiondetail) operation to query the details of the number binding.
   * 
   * @example
   * 100017838816****
   */
  subsId?: string;
  static names(): { [key: string]: string } {
    return {
      extension: 'Extension',
      secretNo: 'SecretNo',
      subsId: 'SubsId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extension: 'string',
      secretNo: 'string',
      subsId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BindAxbResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/109196.html).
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
   * The request ID.
   * 
   * @example
   * 9297B722-A016-43FB-B51A-E54050******
   */
  requestId?: string;
  /**
   * @remarks
   * The struct returned after the number is successfully bound.
   */
  secretBindDTO?: BindAxbResponseBodySecretBindDTO;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      secretBindDTO: 'SecretBindDTO',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      secretBindDTO: BindAxbResponseBodySecretBindDTO,
    };
  }

  validate() {
    if(this.secretBindDTO && typeof (this.secretBindDTO as any).validate === 'function') {
      (this.secretBindDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

