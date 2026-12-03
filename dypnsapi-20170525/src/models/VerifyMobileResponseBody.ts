// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyMobileResponseBodyGateVerifyResultDTO extends $dara.Model {
  /**
   * @remarks
   * The serial number.
   * 
   * @example
   * 121343241
   */
  verifyId?: string;
  /**
   * @remarks
   * The verification result. Valid values:
   * 
   * - **PASS**: Consistent.
   * 
   * - **REJECT**: Inconsistent.
   *  
   * - **UNKNOWN**: Unable to determine.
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

export class VerifyMobileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * - A value of OK indicates that the request is successful.
   * 
   * - For other error codes, see [Server API return codes](https://help.aliyun.com/document_detail/85198.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The struct.
   */
  gateVerifyResultDTO?: VerifyMobileResponseBodyGateVerifyResultDTO;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * The request is successful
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
      gateVerifyResultDTO: 'GateVerifyResultDTO',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      gateVerifyResultDTO: VerifyMobileResponseBodyGateVerifyResultDTO,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.gateVerifyResultDTO && typeof (this.gateVerifyResultDTO as any).validate === 'function') {
      (this.gateVerifyResultDTO as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

