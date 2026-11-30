// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeFaceVerifyResponseBodyResultObject extends $dara.Model {
  /**
   * @remarks
   * The result of degraded authentication.
   * 
   * @example
   * {\"certifyId\":\"ab110b7bbfea6631b37bc472797ac923\",\"degradeType\":\"ALIPAY\",\"passed\":\"T\"}
   */
  degradeInfo?: string;
  /**
   * @remarks
   * The device risk tag.
   * 
   * @example
   * ROOT,VPN,HOOK
   */
  deviceRisk?: string;
  /**
   * @remarks
   * The device token.
   * 
   * @example
   * McozS1ZWRcRZStlERcZZo_QOytx5jcgZoZJEoRLOxxxxxxx
   */
  deviceToken?: string;
  /**
   * @remarks
   * The subject information of the authentication. This parameter is empty in common authentication scenarios.
   * 
   * @example
   * null
   */
  identityInfo?: string;
  /**
   * @remarks
   * The attachment information of the authenticated subject, which mainly includes image materials. The value is in JSON format. For more information, see the following example.
   * 
   * @example
   * {"faceAttack": "F","facialPictureFront": {"qualityScore": 88.3615493774414,"pictureUrl": "https://cn-shanghai-aliyun-cloudauth-xxxxxx.oss-cn-shanghai.aliyuncs.com/verify/xxxxx/xxxxx.jpeg","ossBucketName": "cn-shanghai-aliyun-cloudauth-1260051251634779","ossObjectName": "verify/1260051251634779/6ba7bcfccf33f56cdb44ed086f36ce3e0.jpeg"}}
   */
  materialInfo?: string;
  /**
   * @remarks
   * Specifies whether the authentication is passed. Valid values:
   * - T: Passed.
   * - F: Not passed.
   * 
   * @example
   * T
   */
  passed?: string;
  /**
   * @remarks
   * The description of the authentication result. For more information, see the SubCode description below.
   * 
   * @example
   * 200
   */
  subCode?: string;
  /**
   * @remarks
   * Indicates whether the response is successful.
   * 
   * @example
   * True
   */
  success?: string;
  /**
   * @remarks
   * The identity information entered by the user and the corresponding encoding recorded in the rare character mode. The returned data is a JSON-formatted string. If the name does not contain rare characters, an empty string is returned.
   * 
   * - name: The name entered by the user.
   * 
   * - verifyName: The final name encoding that passes the verification. For example, if a rare character is verified through transcoding, the user enters "Wang Xiansheng" but the actual verified name is "Wang Xiansheng".
   * 
   * - number: The ID card number entered by the user.
   * 
   * @example
   * {
   *   "number": "610***********1110",
   *   "name": "Mr. Wang",
   *   "verifyName": "Mr. W"
   * }
   */
  userInfo?: string;
  static names(): { [key: string]: string } {
    return {
      degradeInfo: 'DegradeInfo',
      deviceRisk: 'DeviceRisk',
      deviceToken: 'DeviceToken',
      identityInfo: 'IdentityInfo',
      materialInfo: 'MaterialInfo',
      passed: 'Passed',
      subCode: 'SubCode',
      success: 'Success',
      userInfo: 'UserInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      degradeInfo: 'string',
      deviceRisk: 'string',
      deviceToken: 'string',
      identityInfo: 'string',
      materialInfo: 'string',
      passed: 'string',
      subCode: 'string',
      success: 'string',
      userInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeFaceVerifyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success, and other values indicate failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The error message.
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
   * 130A2C10-B9EE-4D84-88E3-5384FF039795
   */
  requestId?: string;
  /**
   * @remarks
   * The returned result information.
   */
  resultObject?: DescribeFaceVerifyResponseBodyResultObject;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      resultObject: 'ResultObject',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      resultObject: DescribeFaceVerifyResponseBodyResultObject,
    };
  }

  validate() {
    if(this.resultObject && typeof (this.resultObject as any).validate === 'function') {
      (this.resultObject as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

