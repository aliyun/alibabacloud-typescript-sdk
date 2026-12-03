// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CheckSmsVerifyCodeResponseBodyModel extends $dara.Model {
  /**
   * @remarks
   * The external serial number.
   * 
   * @example
   * 1212312
   */
  outId?: string;
  /**
   * @remarks
   * The SMS verification code verification result. Valid values:
   * 
   * - PASS: The SMS verification code verification succeeded.
   * 
   * - UNKNOWN: The SMS verification code verification failed.
   * 
   * @example
   * PASS
   */
  verifyResult?: string;
  static names(): { [key: string]: string } {
    return {
      outId: 'OutId',
      verifyResult: 'VerifyResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      outId: 'string',
      verifyResult: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CheckSmsVerifyCodeResponseBody extends $dara.Model {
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
   * The status code of the API request.
   * 
   * - A value of OK indicates that the request succeeded.
   * 
   * - For other error codes, see [Return codes](https://www.alibabacloud.com/help/en/pnvs/developer-reference/api-return-code).
   * <notice>A successful API request does not mean that the SMS verification code verification succeeded. The verification result is subject only to the return value of the `Model.VerifyResult` parameter.</notice>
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
  model?: CheckSmsVerifyCodeResponseBodyModel;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CF8854E5-DB21-3E5D-A9B1-DDC752FD7384
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call succeeded. Valid values:
   * 
   * - true: The API call succeeded.
   * 
   * - false: The API call failed.
   * <notice>A successful API call does not mean that the SMS verification code verification succeeded. The verification result is subject only to the return value of the `Model.VerifyResult` parameter.</notice>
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
      model: CheckSmsVerifyCodeResponseBodyModel,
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

