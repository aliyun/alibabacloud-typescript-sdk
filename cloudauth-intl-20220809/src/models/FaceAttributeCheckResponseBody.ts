// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FaceAttributeCheckResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * Detects the facial attributes of the primary face in the uploaded image. The primary face is the one closest to the camera, with the largest facial area, and clearly visible. The detection result is returned as a string for decision-making.
   * 
   * The returned fields are defined as follows:
   * 
   * **gender**: The gender of the primary person. A value of 1 indicates male, and 0 indicates female.
   * 
   * **glasses**: Indicates whether the primary person is wearing glasses. A value of 1 indicates that glasses are detected, and 0 indicates that no glasses are detected.
   * 
   * **hat**: Indicates whether the primary person is wearing a hat, including a headscarf or veil. A value of 1 indicates that a hat is detected, and 0 indicates that no hat is detected.
   * 
   * **mask**: Indicates whether the primary person is wearing a mask. A value of 1 indicates that a mask is detected, and 0 indicates that no mask is detected.
   * 
   * **tattoo**: Indicates whether the primary person has a visible tattoo. A value of 1 indicates that a tattoo is detected, and 0 indicates that no tattoo is detected.
   * 
   * **smoking**: Indicates whether the primary person is smoking. A value of 1 indicates that smoking is detected, and 0 indicates that no smoking is detected.
   * 
   * **others**: Indicates whether other people appear in the image besides the primary person. A value of 1 indicates that other people are detected, and 0 indicates that no other people are detected.
   * 
   * **env**: The environment where the primary person is located, such as an office, factory, hospital, or inside a vehicle. Valid values: office, hospital, factory, vehical, and other.
   * 
   * **expression**: Indicates whether the primary person has an exaggerated expression, which refers to a strong facial expression that significantly differs from a natural or calm state. A value of 1 indicates that an exaggerated expression is detected, and 0 indicates that no exaggerated expression is detected.
   * 
   * **age**: The actual age in years of the primary person.
   * 
   * @example
   * {
   *         gender: 1
   *         glasses: 0
   *         hat: 1
   *         mask: 1
   *         tattoo: 0
   *         smoking: 0
   *         others: 1
   *         env：office
   *         expression：1
   *         age：16
   * }
   */
  faceAttributeInfo?: string;
  /**
   * @remarks
   * Indicates whether the authentication is passed. Valid values:
   * 
   * - Y: Passed.
   * - N: Not passed.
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
   * hk573be80f944d95ac812e0*******a8
   */
  transactionId?: string;
  static names(): { [key: string]: string } {
    return {
      faceAttributeInfo: 'FaceAttributeInfo',
      passed: 'Passed',
      subCode: 'SubCode',
      transactionId: 'TransactionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      faceAttributeInfo: 'string',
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

export class FaceAttributeCheckResponseBody extends $dara.Model {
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
   * The return message.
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
   * The return result.
   * 
   * @example
   * {
   *     "Passed": "Y",
   *     "FaceAttributeInfo": "{\"glasses\":0,\"tattoo\":0,\"expression\":0,\"gender\":1,\"smoking\":0,\"hat\":0,\"env\":\"other\",\"age\":37,\"others\":0,\"mask\":0}",
   *     "SubCode": "200",
   *     "TransactionId": "hk573be80f944d95ac812e0*******"
   *   }
   */
  result?: FaceAttributeCheckResponseBodyResult;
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
      result: FaceAttributeCheckResponseBodyResult,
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

