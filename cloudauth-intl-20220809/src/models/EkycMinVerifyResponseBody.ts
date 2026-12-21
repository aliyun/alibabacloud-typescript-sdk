// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EkycMinVerifyResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The face verification results in JSON string format.
   * 
   * @example
   * {
   *   "facePassed": "Y",
   *   "faceAttack": "N",
   *   "faceComparisonScore": 92.5,
   *   "faceQuality": 85.2,
   *   "faceOcclusion": "N"
   * }
   */
  extFaceInfo?: string;
  /**
   * @remarks
   * The ID document OCR and anti-spoofing results in JSON string format.
   * 
   * @example
   * {
   *   "ocrIdPassed": "Y",
   *   "ocrIdInfoData": {
   *     "01": {
   *       "ocrIdPassed": "Y",
   *       "ocrIdInfo": {
   *         "name": "zhang*",
   *         "id_number": "11010119900101****"
   *       },
   *       "spoofInfo": {
   *         "spoofResult": "N",
   *         "spoofType": []
   *       }
   *     }
   *   }
   * }
   */
  extIdInfo?: string;
  /**
   * @remarks
   * The verification details of the authoritative data source in JSON string format. This parameter is returned only when Authorize is set to T and the corresponding data source is actually called.
   * 
   * @example
   * {
   *   "authorityPassed": "Y",
   *   "authorityComparisonScore": 88.6
   * }
   */
  extSourceInfo?: string;
  /**
   * @remarks
   * Indicates whether the authentication is passed. Valid values:
   * - Y: Passed.
   * - N: Not passed.
   * 
   * @example
   * Y
   */
  passed?: string;
  /**
   * @remarks
   * The description of the authentication result. For more information, see the description of Result.SubCode authentication result subcodes.
   * 
   * @example
   * 200
   */
  subCode?: string;
  /**
   * @remarks
   * The unique identifier of the authentication request.
   * 
   * @example
   * hk573be80f944d95ac812e0*******a8
   */
  transactionId?: string;
  static names(): { [key: string]: string } {
    return {
      extFaceInfo: 'ExtFaceInfo',
      extIdInfo: 'ExtIdInfo',
      extSourceInfo: 'ExtSourceInfo',
      passed: 'Passed',
      subCode: 'SubCode',
      transactionId: 'TransactionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extFaceInfo: 'string',
      extIdInfo: 'string',
      extSourceInfo: 'string',
      passed: 'string',
      subCode: 'string',
      transactionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EkycMinVerifyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response code.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 86C40EC3-5940-5F47-995C-BFE90B70E540
   */
  requestId?: string;
  /**
   * @remarks
   * The response result.
   */
  result?: EkycMinVerifyResponseBodyResult;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      result: EkycMinVerifyResponseBodyResult,
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

