// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSmsQualificationRequestBusinessLicensePics extends $dara.Model {
  /**
   * @remarks
   * The business license image. Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Enter the file path parameter of the file uploaded to OSS. The name of the file to be uploaded cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * 
   * >Notice: 
   * 
   * The color original of the certificate does not need to be stamped. If you upload a photocopy or a black-and-white photo, you must affix the official red seal of the enterprise on the photocopy and upload the photo.
   * 
   * @example
   * 123456/111.png
   */
  licensePic?: string;
  /**
   * @remarks
   * The type of the business license. Valid values:
   * 
   * - socialCreditLicense: Unified social credit code certificate.
   * - businessLicense: Enterprise business license.
   * - signLegalLicense: Legal person certificate of a public institution.
   * - otherLicense: Other.
   * 
   * Select one type to upload. The certificate must contain the enterprise name, unified social credit code, and certificate validity period.
   * 
   * @example
   * businessLicense
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      licensePic: 'LicensePic',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      licensePic: 'string',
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

export class SubmitSmsQualificationRequestOtherFiles extends $dara.Model {
  /**
   * @remarks
   * The additional material file. Only PNG, JPG, JPEG, DOC, DOCX, and PDF formats are supported. The file size cannot exceed 5 MB. Enter the file path parameter of the file uploaded to OSS. The name of the file to be uploaded cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * @example
   * 123456/111.png
   */
  licensePic?: string;
  static names(): { [key: string]: string } {
    return {
      licensePic: 'LicensePic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      licensePic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSmsQualificationRequest extends $dara.Model {
  /**
   * @remarks
   * The validity period of the administrator\"s ID card. Format: YYYY-MM-DD~YYYY-MM-DD.
   * > If the ID card has a long-term validity period, you can enter 2099-12-31 as the end date.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  adminIDCardExpDate?: string;
  /**
   * @remarks
   * The front-side photo of the administrator\"s ID card (the side with the national emblem). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Enter the file path parameter of the file uploaded to OSS. The name of the file to be uploaded cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * >Notice: 
   * The color original of the certificate does not need to be stamped. If you upload a photocopy or a black-and-white photo, you must affix the official red seal of the enterprise on the photocopy and upload the photo.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456/111.png
   */
  adminIDCardFrontFace?: string;
  /**
   * @remarks
   * The ID card number of the administrator.
   * 
   * This parameter is required.
   * 
   * @example
   * 511391********5123
   */
  adminIDCardNo?: string;
  /**
   * @remarks
   * The back-side photo of the administrator\"s ID card (the side with the portrait). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Enter the file path parameter of the file uploaded to OSS. The name of the file to be uploaded cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * >Notice: 
   * The color original of the certificate does not need to be stamped. If you upload a photocopy or a black-and-white photo, you must affix the official red seal of the enterprise on the photocopy and upload the photo.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456/111.png
   */
  adminIDCardPic?: string;
  /**
   * @remarks
   * The type of the administrator\"s ID card. Valid values:
   * 
   * - identityCard: Resident identity card.
   * - passport: Passport.
   * - homeReturnPermit: Mainland Travel Permit for Hong Kong and Macao Residents.
   * - TaiwanCompatriotPermit: Mainland Travel Permit for Taiwan Residents.
   * - residencePermit: Residence Permit for Hong Kong, Macao, and Taiwan Residents.
   * - other: Other.
   * 
   * This parameter is required.
   * 
   * @example
   * identityCard
   */
  adminIDCardType?: string;
  /**
   * @remarks
   * The name of the administrator. The length cannot exceed 50 characters. **Under the current [real-name registration requirements for SMS signatures](https://help.aliyun.com/document_detail/2873145.html), if the same administrator applies for qualifications for multiple different enterprises, the registration will fail. Ensure one administrator per enterprise to improve the registration success rate.**
   * 
   * > The administrator (also known as the handler) refers to the person who logs on to the Alibaba Cloud account and manages the SMS business. Generally, this is the operations personnel who manages the qualifications, signatures, and templates under this Alibaba Cloud account and sends SMS messages, and whose mobile phone number can receive verification codes. The administrator is not necessarily the administrator of this Alibaba Cloud account, and the administrator can be the same person as the legal person of the enterprise.
   * 
   * This parameter is required.
   * 
   * @example
   * Li Hua
   */
  adminName?: string;
  /**
   * @remarks
   * The mobile phone number of the administrator. Format: +, +86, 0086, 86, or a mobile phone number without any prefix, such as 1390000****.
   * 
   * This parameter is required.
   * 
   * @example
   * 137****1234
   */
  adminPhoneNo?: string;
  /**
   * @remarks
   * The enterprise business license information. This parameter is required when `UseBySelf` is set to `false` (third-party use).
   * > - According to the real-name registration and regulatory requirements of carriers, provide the relevant field information. Otherwise, the probability of review failure or carrier registration failure significantly increases.
   */
  businessLicensePics?: SubmitSmsQualificationRequestBusinessLicensePics[];
  /**
   * @remarks
   * The validity period of the business license. Format: YYYY-MM-DD~YYYY-MM-DD.
   * > If the certificate has a long-term validity period, you can enter 2099-12-31 as the end date.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  bussinessLicenseExpDate?: string;
  /**
   * @remarks
   * The mobile phone verification code. Call the [RequiredPhoneCode](~~RequiredPhoneCode~~) operation and pass in the **administrator\"s mobile phone number**, and then enter the received SMS verification code here.
   * 
   * > You can use [ValidPhoneCode](~~ValidPhoneCode~~) to verify whether the SMS verification code is correct before passing it in.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  certifyCode?: string;
  /**
   * @remarks
   * The enterprise name. Supported symbols include the middle dot `·`, Chinese brackets `【】` and `（）`, English parentheses `()`, and spaces. Other symbols or pure digits are not allowed. The length cannot exceed 150 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud Communications Co., Ltd
   */
  companyName?: string;
  /**
   * @remarks
   * The type of the enterprise. Valid values:
   * 
   * - COMPANY: Enterprise.
   * 
   * - NON_PROFIT_ORGANIZATION: Government agency or public institution.
   * 
   * This parameter is required.
   * 
   * @example
   * COMPANY
   */
  companyType?: string;
  /**
   * @remarks
   * The ID card number of the legal representative.
   * 
   * This parameter is required.
   * 
   * @example
   * 511391********5123
   */
  legalPersonIDCardNo?: string;
  /**
   * @remarks
   * The type of the legal representative\"s ID card. Valid values:
   * 
   * - identityCard: Resident identity card.
   * - passport: Passport.
   * - homeReturnPermit: Mainland Travel Permit for Hong Kong and Macao Residents.
   * - TaiwanCompatriotPermit: Mainland Travel Permit for Taiwan Residents.
   * - residencePermit: Residence Permit for Hong Kong, Macao, and Taiwan Residents.
   * - other: Other.
   * 
   * This parameter is required.
   * 
   * @example
   * identityCard
   */
  legalPersonIDCardType?: string;
  /**
   * @remarks
   * The back-side photo of the legal representative\"s ID card (the side with the portrait). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Enter the file path parameter of the file uploaded to OSS. The name of the file to be uploaded cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * > The system verifies the information based on the legal person\"s name and ID card number you entered. If the verification fails, you must upload the photo of the legal representative\"s ID card.
   * 
   * @example
   * 123456/111.png
   */
  legalPersonIdCardBackSide?: string;
  /**
   * @remarks
   * The validity period of the legal representative\"s ID card. Format: YYYY-MM-DD~YYYY-MM-DD.
   * > If the ID card has a long-term validity period, you can enter 2099-12-31 as the end date.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  legalPersonIdCardEffTime?: string;
  /**
   * @remarks
   * The front-side photo of the legal representative\"s ID card (the side with the national emblem). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Enter the file path parameter of the file uploaded to OSS. The name of the file to be uploaded cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * 
   * > The system verifies the information based on the legal person\"s name and ID card number you entered. If the verification fails, you must upload the photo of the legal representative\"s ID card.
   * 
   * @example
   * 123456/111.png
   */
  legalPersonIdCardFrontSide?: string;
  /**
   * @remarks
   * The name of the legal representative. The length cannot exceed 50 characters.
   * 
   * > - If the organization certificate does not contain information about the legal representative but contains information about the person in charge or chief representative, prepare the ID card photo of the corresponding person in charge or chief representative on the certificate.
   * > - If the organization certificate does not contain information about the legal representative or any person in charge, prepare the name and ID card photo of the main person in charge of the business.
   * 
   * This parameter is required.
   * 
   * @example
   * Li Hua
   */
  legalPersonName?: string;
  /**
   * @remarks
   * The unified social credit code. The length cannot exceed 150 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * 910X********0012
   */
  organizationCode?: string;
  /**
   * @remarks
   * Additional materials. If you have other certificates, remark materials, or photos, you can upload them here.
   */
  otherFiles?: SubmitSmsQualificationRequestOtherFiles[];
  ownerId?: number;
  /**
   * @remarks
   * The name of the qualification. It is used to manage and distinguish multiple qualifications you apply for and does not appear in SMS content. The name cannot be the same as an existing qualification name. It supports only Chinese characters, English letters, or a combination of letters and digits. Symbols and pure digits are not supported. The length cannot exceed 100 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud Communications Co., Ltd. qualification Li Hua
   */
  qualificationName?: string;
  /**
   * @remarks
   * The remarks. If you have other information to explain or need to leave notes for the qualification verification personnel, you can add a description here.
   * 
   * @example
   * None
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The purpose of the qualification application. Valid values:
   * 
   * - **true**: **Self-use**. The entity to which the signature belongs is the same as the entity that has completed the real-name verification for this account.
   * - **false**: **Third-party use**. The entity to which the signature belongs is different from the entity that has completed the real-name verification for this account.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  useBySelf?: boolean;
  /**
   * @remarks
   * Qualification authorization. Specifies whether you agree to share qualifications with other Cloud Communications products (such as domestic voice and domestic number privacy protection). Qualifications can be shared and reused only when you apply for a **self-use qualification** and the qualification information **is consistent with the enterprise information verified for the current Alibaba Cloud account**. It is invalid in other cases. Valid values:
   * 
   * - true: Agree. Your qualification information can be invoked during the qualification verification phase of other Cloud Communications products, exempting you from repeated verification.
   * - false: Disagree.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  whetherShare?: boolean;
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
      bussinessLicenseExpDate: 'BussinessLicenseExpDate',
      certifyCode: 'CertifyCode',
      companyName: 'CompanyName',
      companyType: 'CompanyType',
      legalPersonIDCardNo: 'LegalPersonIDCardNo',
      legalPersonIDCardType: 'LegalPersonIDCardType',
      legalPersonIdCardBackSide: 'LegalPersonIdCardBackSide',
      legalPersonIdCardEffTime: 'LegalPersonIdCardEffTime',
      legalPersonIdCardFrontSide: 'LegalPersonIdCardFrontSide',
      legalPersonName: 'LegalPersonName',
      organizationCode: 'OrganizationCode',
      otherFiles: 'OtherFiles',
      ownerId: 'OwnerId',
      qualificationName: 'QualificationName',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      useBySelf: 'UseBySelf',
      whetherShare: 'WhetherShare',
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
      businessLicensePics: { 'type': 'array', 'itemType': SubmitSmsQualificationRequestBusinessLicensePics },
      bussinessLicenseExpDate: 'string',
      certifyCode: 'string',
      companyName: 'string',
      companyType: 'string',
      legalPersonIDCardNo: 'string',
      legalPersonIDCardType: 'string',
      legalPersonIdCardBackSide: 'string',
      legalPersonIdCardEffTime: 'string',
      legalPersonIdCardFrontSide: 'string',
      legalPersonName: 'string',
      organizationCode: 'string',
      otherFiles: { 'type': 'array', 'itemType': SubmitSmsQualificationRequestOtherFiles },
      ownerId: 'number',
      qualificationName: 'string',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      useBySelf: 'boolean',
      whetherShare: 'boolean',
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

