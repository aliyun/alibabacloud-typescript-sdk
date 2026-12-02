// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySingleSmsQualificationResponseBodyDataBusinessLicensePics extends $dara.Model {
  /**
   * @remarks
   * The file path parameter of the business license.
   * 
   * @example
   * 123456/111.png
   */
  licensePic?: string;
  /**
   * @remarks
   * The full path URL of the business license file.
   * 
   * @example
   * https://******.aliyuncs.com/******
   */
  picUrl?: string;
  /**
   * @remarks
   * The type of the business license. Valid values:
   * 
   * - socialCreditLicense: Social credit code certificate.
   * - businessLicense: Business license.
   * - signLegalLicense: Legal representative certificate of a public institution.
   * - otherLicense: Other types of licenses.
   * 
   * @example
   * businessLicense
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      licensePic: 'LicensePic',
      picUrl: 'PicUrl',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      licensePic: 'string',
      picUrl: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySingleSmsQualificationResponseBodyDataOtherFiles extends $dara.Model {
  /**
   * @remarks
   * The file path parameter of the additional materials.
   * 
   * @example
   * 123456/111.png
   */
  licensePic?: string;
  /**
   * @remarks
   * The full path URL of the additional materials file.
   * 
   * @example
   * https://******.aliyuncs.com/******
   */
  picUrl?: string;
  static names(): { [key: string]: string } {
    return {
      licensePic: 'LicensePic',
      picUrl: 'PicUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      licensePic: 'string',
      picUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySingleSmsQualificationResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The validity period of the administrator\"s ID card. Format: YYYY-MM-DD~YYYY-MM-DD.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  adminIDCardExpDate?: string;
  /**
   * @remarks
   * The full path URL of the front side (the side with the national emblem) photo of the administrator\"s ID card.
   * 
   * @example
   * https://******.aliyuncs.com/******
   */
  adminIDCardFrontFace?: string;
  /**
   * @remarks
   * The ID card number of the administrator.
   * 
   * @example
   * 511391********5123
   */
  adminIDCardNo?: string;
  /**
   * @remarks
   * The full path URL of the back side (the side with the portrait) image of the administrator\"s ID card.
   * 
   * @example
   * https://******.aliyuncs.com/******
   */
  adminIDCardPic?: string;
  /**
   * @remarks
   * The type of the administrator\"s ID card. Valid values:
   * 
   * - identityCard: ID card.
   * - passport: Passport.
   * - homeReturnPermit: Mainland Travel Permit for Hong Kong and Macao Residents.
   * - TaiwanCompatriotPermit: Mainland Travel Permit for Taiwan Residents.
   * - residencePermit: Residence Permit for Hong Kong, Macao, and Taiwan Residents.
   * - other: Other.
   * 
   * @example
   * identityCard
   */
  adminIDCardType?: string;
  /**
   * @remarks
   * The name of the administrator.
   * 
   * @example
   * Li Hua
   */
  adminName?: string;
  /**
   * @remarks
   * The mobile phone number of the administrator.
   * 
   * @example
   * 137*******
   */
  adminPhoneNo?: string;
  /**
   * @remarks
   * The business license information of the enterprise.
   */
  businessLicensePics?: QuerySingleSmsQualificationResponseBodyDataBusinessLicensePics[];
  /**
   * @remarks
   * The industry type.
   * 
   * @example
   * dysms
   */
  businessType?: string;
  /**
   * @remarks
   * The enterprise name.
   * 
   * @example
   * Alibaba Cloud Communications Co., Ltd
   */
  companyName?: string;
  /**
   * @remarks
   * The enterprise type. Valid values:
   * 
   * - COMPANY: Enterprise.
   * - NON_PROFIT_ORGANIZATION: Government agency or public institution.
   * 
   * @example
   * COMPANY
   */
  companyType?: string;
  /**
   * @remarks
   * The validity period of the business license. Format: YYYY-MM-DD~YYYY-MM-DD.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  effTimeStr?: string;
  /**
   * @remarks
   * The ID card number of the legal representative.
   * 
   * @example
   * 511391********5123
   */
  legalPersonIDCardNo?: string;
  /**
   * @remarks
   * The type of the legal representative\"s ID card. Valid values:
   * 
   * - identityCard: ID card.
   * - passport: Passport.
   * - homeReturnPermit: Mainland Travel Permit for Hong Kong and Macao Residents.
   * - TaiwanCompatriotPermit: Mainland Travel Permit for Taiwan Residents.
   * - residencePermit: Residence Permit for Hong Kong, Macao, and Taiwan Residents.
   * - other: Other.
   * 
   * @example
   * identityCard
   */
  legalPersonIDCardType?: string;
  /**
   * @remarks
   * The validity period of the legal representative\"s ID card. Format: YYYY-MM-DD~YYYY-MM-DD.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  legalPersonIdCardEffTime?: string;
  /**
   * @remarks
   * The name of the legal representative.
   * 
   * @example
   * Li Hua
   */
  legalPersonName?: string;
  /**
   * @remarks
   * The unified social credit code.
   * 
   * @example
   * 910X********0012
   */
  organizationCode?: string;
  /**
   * @remarks
   * The additional materials.
   */
  otherFiles?: QuerySingleSmsQualificationResponseBodyDataOtherFiles[];
  /**
   * @remarks
   * The qualification ID.
   * 
   * @example
   * 10000****
   */
  qualificationGroupId?: number;
  /**
   * @remarks
   * The qualification name.
   * 
   * @example
   * Alibaba Cloud Communications Co., Ltd. qualification Li Hua
   */
  qualificationName?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * None
   */
  remark?: string;
  /**
   * @remarks
   * The review status. Valid values:
   * 
   * - INT: Under review.
   * - FAILED: Review failed.
   * - PASSED: Review passed.
   * - NOT_FINISH: Information to be supplemented.
   * - CANCELED: Withdrawn.
   * 
   * > This operation does not return review remarks. To query review remarks (`AuditRemark`), use [Query qualification list](~~QuerySmsQualificationRecord~~).
   * 
   * @example
   * PASSED
   */
  state?: string;
  /**
   * @remarks
   * The purpose of the qualification application. Valid values:
   * 
   * - **true**: For self-use.
   * - **false**: For use by others.
   * 
   * @example
   * false
   */
  useBySelf?: boolean;
  /**
   * @remarks
   * Qualification authorization. Specifies whether you agree to share the qualification with other cloud communication services, such as domestic voice and domestic number privacy protection. The qualification can be shared and reused only when you apply for a **self-use qualification** and the qualification information **matches the certified enterprise information of the current Alibaba Cloud account**. It is invalid in other cases. Valid values:
   * 
   * - true: Agree. Your qualification information can be invoked during the qualification review phase of other cloud communication services, exempting you from repeated review.
   * - false: Disagree.
   * 
   * @example
   * false
   */
  whetherShare?: boolean;
  /**
   * @remarks
   * The review ticket ID.
   * 
   * @example
   * 2001****
   */
  workOrderId?: number;
  static names(): { [key: string]: string } {
    return {
      adminIDCardExpDate: 'AdminIDCardExpDate',
      adminIDCardFrontFace: 'AdminIDCardFrontFace',
      adminIDCardNo: 'AdminIDCardNo',
      adminIDCardPic: 'AdminIDCardPic',
      adminIDCardType: 'AdminIDCardType',
      adminName: 'AdminName',
      adminPhoneNo: 'AdminPhoneNo',
      businessLicensePics: 'BusinessLicensePics',
      businessType: 'BusinessType',
      companyName: 'CompanyName',
      companyType: 'CompanyType',
      effTimeStr: 'EffTimeStr',
      legalPersonIDCardNo: 'LegalPersonIDCardNo',
      legalPersonIDCardType: 'LegalPersonIDCardType',
      legalPersonIdCardEffTime: 'LegalPersonIdCardEffTime',
      legalPersonName: 'LegalPersonName',
      organizationCode: 'OrganizationCode',
      otherFiles: 'OtherFiles',
      qualificationGroupId: 'QualificationGroupId',
      qualificationName: 'QualificationName',
      remark: 'Remark',
      state: 'State',
      useBySelf: 'UseBySelf',
      whetherShare: 'WhetherShare',
      workOrderId: 'WorkOrderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adminIDCardExpDate: 'string',
      adminIDCardFrontFace: 'string',
      adminIDCardNo: 'string',
      adminIDCardPic: 'string',
      adminIDCardType: 'string',
      adminName: 'string',
      adminPhoneNo: 'string',
      businessLicensePics: { 'type': 'array', 'itemType': QuerySingleSmsQualificationResponseBodyDataBusinessLicensePics },
      businessType: 'string',
      companyName: 'string',
      companyType: 'string',
      effTimeStr: 'string',
      legalPersonIDCardNo: 'string',
      legalPersonIDCardType: 'string',
      legalPersonIdCardEffTime: 'string',
      legalPersonName: 'string',
      organizationCode: 'string',
      otherFiles: { 'type': 'array', 'itemType': QuerySingleSmsQualificationResponseBodyDataOtherFiles },
      qualificationGroupId: 'number',
      qualificationName: 'string',
      remark: 'string',
      state: 'string',
      useBySelf: 'boolean',
      whetherShare: 'boolean',
      workOrderId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.businessLicensePics)) {
      $dara.Model.validateArray(this.businessLicensePics);
    }
    if(Array.isArray(this.otherFiles)) {
      $dara.Model.validateArray(this.otherFiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySingleSmsQualificationResponseBody extends $dara.Model {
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
   * The status code of the request.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see the error code list in this topic or the product [error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The details of the single qualification.
   */
  data?: QuerySingleSmsQualificationResponseBodyData;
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
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 25D5AFDE-8EBC-132E-8909-1FDC071DA
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful. Valid values:
   * 
   * - **true**: The call is successful.
   * - **false**: The call fails.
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
      data: QuerySingleSmsQualificationResponseBodyData,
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

