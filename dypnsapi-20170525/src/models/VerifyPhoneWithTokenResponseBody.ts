// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyPhoneWithTokenResponseBodyGateVerify extends $dara.Model {
  /**
   * @remarks
   * The serial number.
   * 
   * @example
   * 12134****
   */
  verifyId?: string;
  /**
   * @remarks
   * The verification result. Valid values:
   * 
   * - PASS: Consistent.
   * 
   * - REJECT: Inconsistent.
   * 
   * - UNKNOWN: Unable to determine.
   * 
   * @example
   * PASS
   */
  verifyResult?: string;
  static names(): { [key: string]: string } {
    return {
      verifyId: 'VerifyId',
      verifyResult: 'VerifyResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      verifyId: 'string',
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

export class VerifyPhoneWithTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * - If OK is returned, the request is successful.
   * 
   * - For other error codes, see [Server-side API response codes](https://help.aliyun.com/document_detail/85198.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The struct.
   */
  gateVerify?: VerifyPhoneWithTokenResponseBodyGateVerify;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * Request successful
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
      gateVerify: 'GateVerify',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      gateVerify: VerifyPhoneWithTokenResponseBodyGateVerify,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.gateVerify && typeof (this.gateVerify as any).validate === 'function') {
      (this.gateVerify as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

