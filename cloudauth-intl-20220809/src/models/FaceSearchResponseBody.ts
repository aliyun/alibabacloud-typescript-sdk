// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FaceSearchResponseBodyResultExtFaceInfo extends $dara.Model {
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

export class FaceSearchResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The duplicate face search result. This parameter is returned when a similar face is retrieved.
   * 
   * The returned fields are defined as follows:
   * 
   * - faceGroupCode: the code of the face library to which the similar face belongs.
   * - faceId: the ID of the similar face.
   * - merchantUserId: the unique user ID of the similar face.
   * - score: the similarity score of the similar face.
   * 
   * @example
   * [
   *     {
   *         "faceGroupCode": "sg7****uzt",
   *         "faceId": "f5a921*******9e792ec84c8f0ca592a",
   *         "merchantUserId": "fa****01"
   *     }
   * ]
   */
  duplicateFace?: string;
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
  extFaceInfo?: FaceSearchResponseBodyResultExtFaceInfo;
  /**
   * @remarks
   * Indicates whether the authentication is passed.
   * 
   * - Y: passed.
   * - N: not passed.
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
   * hksb7ba1b28130d24e015d694361****
   */
  transactionId?: string;
  static names(): { [key: string]: string } {
    return {
      duplicateFace: 'DuplicateFace',
      extFaceInfo: 'ExtFaceInfo',
      passed: 'Passed',
      subCode: 'SubCode',
      transactionId: 'TransactionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      duplicateFace: 'string',
      extFaceInfo: FaceSearchResponseBodyResultExtFaceInfo,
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

export class FaceSearchResponseBody extends $dara.Model {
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
   * 01A2106E-8705-599A-8435-E2F11C18D96C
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
   *     "TransactionId": "hksb7ba1b28130d24e015d694361****"
   *   }
   */
  result?: FaceSearchResponseBodyResult;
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
      result: FaceSearchResponseBodyResult,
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

