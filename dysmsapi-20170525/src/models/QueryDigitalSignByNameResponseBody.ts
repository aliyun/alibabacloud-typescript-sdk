// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDigitalSignByNameResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial. This field is returned only when RAM authentication fails.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code. A value of OK indicates success, and other values indicate error codes.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * - gmtModified: The last modification time.
   * - creator: The ID of the creator.
   * - signName: The name of the SMS signature.
   * - qualificationId: The qualification ID, which is the ID of the qualification created by using the API operation or the console.
   * - signIndustry: The industry type. Valid values: 0: General (GENERAL). 1: E-commerce and retail (ECOMMERCE).
   * - signVersion: The signature version. The number is updated upon version iteration. The current value is 1.
   * - telecomRegisterStatus: The registration status with China Telecom. Valid values: 0: Registration failed. 3: Registration succeeded. -1: Registering. -2: Not registered.
   * - signCode: The code of the SMS signature.
   * - gmtCreate: The creation time.
   * - signId: The signature ID, which is the unique identifier of the signature in the system.
   * - mobileRegisterStatus: The registration status with China Mobile.
   * - SignSource: The source of the signature. Valid values: 0: The full name or abbreviation of an enterprise or institution. 2: The full name or abbreviation of an app. 5: The full name or abbreviation of a trademark. 7: E-commerce or flagship store (this type can only be created by using the API operation).
   * - mobileAvailableStatus: The availability on China Mobile. Valid values: 0: Unavailable. 1: Available. When creating a template or sending a digital SMS message, select an available signature whenever possible.
   * - unicomRegisterStatus: The registration status with China Unicom. Valid values: 0: Registration failed. 3: Registration succeeded. -1: Registering. -2: Not registered.
   * - unicomAvailableStatus: The availability on China Unicom. Valid values: 0: Unavailable. 1: Available. When creating a template or sending a digital SMS message, select an available signature whenever possible.
   * - telecomAvailableStatus: The availability on China Telecom. Valid values: 0: Unavailable. 1: Available. When creating a template or sending a digital SMS message, select an available signature whenever possible.
   * 
   * @example
   * {"gmtModified":1770005896000,"creator":"UID:1498275912899720","signName":"Rejection reason","qualificationId":2757722,"qualificationVersion":1768974751432,"signIndustry":0,"registerStatueReason":{},"signVersion":1,"remark":"","telecomRegisterStatus":-1,"signCode":"DIGSIGN_100000168688001_1769050485148_pYZu1","gmtCreate":1769050485000,"signId":22784769,"mobileRegisterStatus":-1,"signSource":0,"mobileAvailableStatus":0,"attachmentList":[],"unicomRegisterStatus":3,"unicomAvailableStatus":1,"signType":1,"telecomAvailableStatus":0,"extendMessage":"{}"}
   */
  data?: { [key: string]: any };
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
   * F655A8D5-B967-440B-8683-DAD6FF8DE990
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values: true: Successful. false: Failed.
   * 
   * @example
   * false
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data) {
      $dara.Model.validateMap(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

