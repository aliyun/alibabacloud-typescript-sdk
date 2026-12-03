// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendSmsVerifyCodeResponseBodyModel extends $dara.Model {
  /**
   * @remarks
   * The business ID.
   * 
   * @example
   * 112231421412414124123^4
   */
  bizId?: string;
  /**
   * @remarks
   * The external serial number.
   * 
   * @example
   * 1231231313
   */
  outId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * a3671ccf-0102-4c8e-8797-a3678e091d09
   */
  requestId?: string;
  /**
   * @remarks
   * The verification code.
   * 
   * @example
   * 4232
   */
  verifyCode?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      outId: 'OutId',
      requestId: 'RequestId',
      verifyCode: 'VerifyCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      outId: 'string',
      requestId: 'string',
      verifyCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendSmsVerifyCodeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code. A value of OK indicates that the request is successful. For other error codes, refer to [List of return codes](https://www.alibabacloud.com/help/en/pnvs/developer-reference/api-return-code).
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
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The request result data.
   */
  model?: SendSmsVerifyCodeResponseBodyModel;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CC3BB6D2-2FDF-4321-9DCE-B38165CE4C47
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - **true**: The request is successful.
   * 
   * - **false**: The request fails.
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
      model: SendSmsVerifyCodeResponseBodyModel,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.model && typeof (this.model as any).validate === 'function') {
      (this.model as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

