// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FaceQualityCheckResponseBodyResultExtFaceInfo extends $dara.Model {
  /**
   * @remarks
   * The overall quality score.
   * 
   * @example
   * 39.04
   */
  faceQualityScore?: number;
  /**
   * @remarks
   * The illumination score.
   * 
   * @example
   * 0.02
   */
  illuminationScore?: number;
  /**
   * @remarks
   * The key area occlusion score.
   * 
   * @example
   * 20
   */
  kaOcclusionScore?: number;
  /**
   * @remarks
   * The occlusion score.
   * 
   * @example
   * 50.26
   */
  occlusionScore?: number;
  /**
   * @remarks
   * The sharpness score.
   * 
   * @example
   * 86.47
   */
  sharpnessScore?: number;
  static names(): { [key: string]: string } {
    return {
      faceQualityScore: 'FaceQualityScore',
      illuminationScore: 'IlluminationScore',
      kaOcclusionScore: 'KaOcclusionScore',
      occlusionScore: 'OcclusionScore',
      sharpnessScore: 'SharpnessScore',
    };
  }

  static types(): { [key: string]: any } {
    return {
      faceQualityScore: 'number',
      illuminationScore: 'number',
      kaOcclusionScore: 'number',
      occlusionScore: 'number',
      sharpnessScore: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FaceQualityCheckResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The related result information.
   * 
   * @example
   * {
   *   "FaceQualityScore": 76.69,
   *   "SharpnessScore": 60.78,
   *   "KaOcclusionScore": 100,
   *   "OcclusionScore": 99.99,
   *   "IlluminationScore": 97.43
   * }
   */
  extFaceInfo?: FaceQualityCheckResponseBodyResultExtFaceInfo;
  /**
   * @remarks
   * Indicates whether the authentication is passed. Valid values:
   * - Y: Passed.
   * - N: Failed.
   * 
   * @example
   * Y
   */
  passed?: string;
  /**
   * @remarks
   * The description of the authentication result.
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
   * shsf35a86887d3c3e937a2fed304764e
   */
  transactionId?: string;
  static names(): { [key: string]: string } {
    return {
      extFaceInfo: 'ExtFaceInfo',
      passed: 'Passed',
      subCode: 'SubCode',
      transactionId: 'TransactionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extFaceInfo: FaceQualityCheckResponseBodyResultExtFaceInfo,
      passed: 'string',
      subCode: 'string',
      transactionId: 'string',
    };
  }

  validate() {
    if(this.extFaceInfo && typeof (this.extFaceInfo as any).validate === 'function') {
      (this.extFaceInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FaceQualityCheckResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The returned message.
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
   * 01A1E753-4906-5161-B1E5-80EB688D5920
   */
  requestId?: string;
  /**
   * @remarks
   * The returned result.
   * 
   * @example
   * {
   *     "Passed": "Y",
   *     "ExtFaceInfo": {
   *       "FaceQualityScore": 74.39,
   *       "SharpnessScore": 79.59,
   *       "KaOcclusionScore": 100,
   *       "OcclusionScore": 99.99,
   *       "IlluminationScore": 79.3
   *     },
   *     "SubCode": "200",
   *     "TransactionId": "shsf35a86887d3c3e9**********"
   *   }
   */
  result?: FaceQualityCheckResponseBodyResult;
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
      result: FaceQualityCheckResponseBodyResult,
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

