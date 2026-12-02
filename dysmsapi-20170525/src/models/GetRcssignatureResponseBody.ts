// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRCSSignatureResponseBodyDataRegisterResultListRegisterStatusReasons extends $dara.Model {
  /**
   * @remarks
   * The reason code of the registration status.
   * 
   * @example
   * 1001
   */
  reasonCode?: string;
  /**
   * @remarks
   * The list of reason descriptions.
   */
  reasonDescList?: string[];
  static names(): { [key: string]: string } {
    return {
      reasonCode: 'ReasonCode',
      reasonDescList: 'ReasonDescList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reasonCode: 'string',
      reasonDescList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.reasonDescList)) {
      $dara.Model.validateArray(this.reasonDescList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRCSSignatureResponseBodyDataRegisterResultList extends $dara.Model {
  /**
   * @remarks
   * The carrier code.
   * 
   * @example
   * mobile
   */
  operatorCode?: string;
  /**
   * @remarks
   * The product type.
   * 
   * @example
   * 1
   */
  productType?: number;
  /**
   * @remarks
   * The time when the registration was completed, in the format of YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2026-04-01 00:00:00
   */
  registerCompleteTime?: string;
  /**
   * @remarks
   * The registration status. Valid values:
   * 
   * - **1**: Registration in progress.
   * - **2**: Registration failed.
   * - **3**: Registration succeeded.
   * 
   * @example
   * 3
   */
  registerStatus?: number;
  /**
   * @remarks
   * The list of registration status reasons.
   */
  registerStatusReasons?: GetRCSSignatureResponseBodyDataRegisterResultListRegisterStatusReasons[];
  static names(): { [key: string]: string } {
    return {
      operatorCode: 'OperatorCode',
      productType: 'ProductType',
      registerCompleteTime: 'RegisterCompleteTime',
      registerStatus: 'RegisterStatus',
      registerStatusReasons: 'RegisterStatusReasons',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operatorCode: 'string',
      productType: 'number',
      registerCompleteTime: 'string',
      registerStatus: 'number',
      registerStatusReasons: { 'type': 'array', 'itemType': GetRCSSignatureResponseBodyDataRegisterResultListRegisterStatusReasons },
    };
  }

  validate() {
    if(Array.isArray(this.registerStatusReasons)) {
      $dara.Model.validateArray(this.registerStatusReasons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRCSSignatureResponseBodyDataShelfResultListShelfStatusReasons extends $dara.Model {
  /**
   * @remarks
   * The reason code of the listing status.
   * 
   * @example
   * 1001
   */
  reasonCode?: string;
  /**
   * @remarks
   * The list of reason descriptions.
   */
  reasonDescList?: string[];
  static names(): { [key: string]: string } {
    return {
      reasonCode: 'ReasonCode',
      reasonDescList: 'ReasonDescList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reasonCode: 'string',
      reasonDescList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.reasonDescList)) {
      $dara.Model.validateArray(this.reasonDescList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRCSSignatureResponseBodyDataShelfResultList extends $dara.Model {
  /**
   * @remarks
   * The carrier code.
   * 
   * @example
   * mobile
   */
  operatorCode?: string;
  /**
   * @remarks
   * The product type.
   * 
   * @example
   * 1
   */
  productType?: number;
  /**
   * @remarks
   * The listing status. Valid values:
   * 
   * - **1**: Listing in progress.
   * - **2**: Listing succeeded.
   * - **3**: Listing failed.
   * 
   * @example
   * 2
   */
  shelfStatus?: number;
  /**
   * @remarks
   * The list of listing status reasons.
   */
  shelfStatusReasons?: GetRCSSignatureResponseBodyDataShelfResultListShelfStatusReasons[];
  static names(): { [key: string]: string } {
    return {
      operatorCode: 'OperatorCode',
      productType: 'ProductType',
      shelfStatus: 'ShelfStatus',
      shelfStatusReasons: 'ShelfStatusReasons',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operatorCode: 'string',
      productType: 'number',
      shelfStatus: 'number',
      shelfStatusReasons: { 'type': 'array', 'itemType': GetRCSSignatureResponseBodyDataShelfResultListShelfStatusReasons },
    };
  }

  validate() {
    if(Array.isArray(this.shelfStatusReasons)) {
      $dara.Model.validateArray(this.shelfStatusReasons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRCSSignatureResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The industry type code.
   * 
   * @example
   * 9
   */
  category?: number;
  /**
   * @remarks
   * The unique identifier of the Chatbot.
   * 
   * @example
   * RCS_CHATBOT_123410123
   */
  chatbotCode?: string;
  /**
   * @remarks
   * The name of the Chatbot.
   * 
   * @example
   * Chinese name example
   */
  chatbotName?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Aliyun official Chatbot
   */
  description?: string;
  /**
   * @remarks
   * The latitude of the address. The value is in numeric format with up to 3 decimal places.
   * 
   * @example
   * 30.000
   */
  latitude?: string;
  /**
   * @remarks
   * The fileKey of the logo image.
   */
  logo?: string;
  /**
   * @remarks
   * The longitude of the address. The value is in numeric format with up to 3 decimal places.
   * 
   * @example
   * 120.000
   */
  longitude?: string;
  /**
   * @remarks
   * The office address.
   * 
   * @example
   * No.XX, XX Road, Xihu District, Hangzhou
   */
  officeAddress?: string;
  /**
   * @remarks
   * The list of registration results.
   */
  registerResultList?: GetRCSSignatureResponseBodyDataRegisterResultList[];
  /**
   * @remarks
   * The service email address.
   * 
   * @example
   * service@example.com
   */
  serviceEmail?: string;
  /**
   * @remarks
   * The service phone number.
   * 
   * @example
   * 400-800-****
   */
  servicePhone?: string;
  /**
   * @remarks
   * The URL of the terms of service.
   * 
   * @example
   * https://www.example.com/terms
   */
  serviceTerms?: string;
  /**
   * @remarks
   * The URL of the official service website.
   * 
   * @example
   * https://www.example.com
   */
  serviceWebsite?: string;
  /**
   * @remarks
   * The list of listing results.
   */
  shelfResultList?: GetRCSSignatureResponseBodyDataShelfResultList[];
  /**
   * @remarks
   * The unique identifier of the signature.
   * 
   * @example
   * 100000
   */
  signId?: number;
  /**
   * @remarks
   * The signature name.
   * 
   * @example
   * Chinese name example
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      chatbotCode: 'ChatbotCode',
      chatbotName: 'ChatbotName',
      description: 'Description',
      latitude: 'Latitude',
      logo: 'Logo',
      longitude: 'Longitude',
      officeAddress: 'OfficeAddress',
      registerResultList: 'RegisterResultList',
      serviceEmail: 'ServiceEmail',
      servicePhone: 'ServicePhone',
      serviceTerms: 'ServiceTerms',
      serviceWebsite: 'ServiceWebsite',
      shelfResultList: 'ShelfResultList',
      signId: 'SignId',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'number',
      chatbotCode: 'string',
      chatbotName: 'string',
      description: 'string',
      latitude: 'string',
      logo: 'string',
      longitude: 'string',
      officeAddress: 'string',
      registerResultList: { 'type': 'array', 'itemType': GetRCSSignatureResponseBodyDataRegisterResultList },
      serviceEmail: 'string',
      servicePhone: 'string',
      serviceTerms: 'string',
      serviceWebsite: 'string',
      shelfResultList: { 'type': 'array', 'itemType': GetRCSSignatureResponseBodyDataShelfResultList },
      signId: 'number',
      signName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.registerResultList)) {
      $dara.Model.validateArray(this.registerResultList);
    }
    if(Array.isArray(this.shelfResultList)) {
      $dara.Model.validateArray(this.shelfResultList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetRCSSignatureResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details returned when access is denied.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code. OK indicates that the request was successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetRCSSignatureResponseBodyData;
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
   * A90E4451-FED7-49D2-87C8-00700A8C4D0D
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. Valid values:
   * 
   * - **true**: The call was successful.
   * - **false**: The call failed.
   * 
   * @example
   * true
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
      data: GetRCSSignatureResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

