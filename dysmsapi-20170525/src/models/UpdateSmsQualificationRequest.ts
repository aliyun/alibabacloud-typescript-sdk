// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSmsQualificationRequestBusinessLicensePics extends $dara.Model {
  /**
   * @remarks
   * The business certificate image. Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Specify the file path of the image uploaded to OSS. The file name cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * >Notice: 
   * Color originals of the certificate do not require a seal. If you upload a photocopy or a black-and-white photo, you must affix the official red seal of the enterprise on the photocopy and upload a photo of it.
   * 
   * @example
   * 123456/111.png
   */
  licensePic?: string;
  /**
   * @remarks
   * The business certificate type. Valid values:
   * 
   * - socialCreditLicense: Social credit code certificate.
   * - businessLicense: Enterprise business license.
   * - signLegalLicense: Legal person certificate of a public institution.
   * - otherLicense: Other.
   * 
   * Upload one of the preceding certificates. The certificate must contain the enterprise name, unified social credit code, and certificate validity period.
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

export class UpdateSmsQualificationRequestOtherFiles extends $dara.Model {
  /**
   * @remarks
   * The additional material file. Only PNG, JPG, JPEG, DOC, DOCX, and PDF formats are supported. The file size cannot exceed 5 MB. Specify the file path of the file uploaded to OSS. The file name cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects to OSS](https://help.aliyun.com/document_detail/2833114.html).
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

export class UpdateSmsQualificationRequest extends $dara.Model {
  /**
   * @remarks
   * The validity period of the administrator\"s ID card. Format: YYYY-MM-DD~YYYY-MM-DD.
   * > If the ID card has a long-term validity period, you can set the end date to 2099-12-31.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  adminIDCardExpDate?: string;
  /**
   * @remarks
   * The front photo of the administrator\"s ID card (the side with the national emblem). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Specify the file path of the image uploaded to OSS. The file name cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * >Notice: 
   * Color originals of the certificate do not require a seal. If you upload a photocopy or a black-and-white photo, you must affix the official red seal of the enterprise on the photocopy and upload a photo of it.
   * 
   * @example
   * 123456/111.png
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
   * The back photo of the administrator\"s ID card (the side with the portrait). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Specify the file path of the image uploaded to OSS. The file name cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * 
   * >Notice: 
   * Color originals of the certificate do not require a seal. If you upload a photocopy or a black-and-white photo, you must affix the official red seal of the enterprise on the photocopy and upload a photo of it.
   * 
   * @example
   * 123456/111.png
   */
  adminIDCardPic?: string;
  /**
   * @remarks
   * The ID card type of the administrator. Valid values:
   * 
   * - identityCard: Resident identity card.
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
   * > The administrator (also known as the handler) refers to the person who logs on to the Alibaba Cloud account and manages the SMS business. This is typically the operations personnel who manages the qualifications, signatures, and templates under the Alibaba Cloud account, sends SMS messages, and can receive verification codes on their mobile phone. The administrator is not necessarily the account administrator of the Alibaba Cloud account, and the administrator can be the same person as the legal representative of the enterprise.
   * 
   * @example
   * Li Hua
   */
  adminName?: string;
  /**
   * @remarks
   * The mobile phone number of the administrator. Format: a mobile phone number with the +, +86, 0086, or 86 prefix, or without any prefix, such as 1390000****.
   * 
   * This parameter is required.
   * 
   * @example
   * 137********
   */
  adminPhoneNo?: string;
  /**
   * @remarks
   * The enterprise business certificate information. This parameter is required when the purpose of the qualification to be modified is for third-party use.
   */
  businessLicensePics?: UpdateSmsQualificationRequestBusinessLicensePics[];
  /**
   * @remarks
   * The validity period of the business certificate. Format: YYYY-MM-DD~YYYY-MM-DD.
   * > If the certificate has a long-term validity period, you can set the end date to 2099-12-31.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  bussinessLicenseExpDate?: string;
  /**
   * @remarks
   * The mobile phone verification code. Call the [RequiredPhoneCode](~~RequiredPhoneCode~~) operation and pass in the **administrator mobile phone number**, and then enter the received SMS verification code here.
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
   * The enterprise name. Supported symbols include the middle dot (·), Chinese brackets (【】 and （）), English parentheses (()), and spaces. The name cannot contain other symbols or consist only of digits. The maximum length is 150 characters.
   * 
   * @example
   * Alibaba Cloud Communications Co., Ltd
   */
  companyName?: string;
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
   * The ID card type of the legal representative. Valid values:
   * 
   * - identityCard: Resident identity card.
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
   * The back photo of the legal representative\"s ID card (the side with the portrait). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Specify the file path of the image uploaded to OSS. The file name cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * > The system verifies the information based on the legal representative\"s name and ID card number that you provide. If the verification fails, you must upload the photo of the legal representative\"s ID card.
   * 
   * @example
   * 123456/111.png
   */
  legalPersonIdCardBackSide?: string;
  /**
   * @remarks
   * The validity period of the legal representative\"s ID card. Format: YYYY-MM-DD~YYYY-MM-DD.
   * > If the ID card has a long-term validity period, you can set the end date to 2099-12-31.
   * 
   * @example
   * 2023-01-01~2033-01-01
   */
  legalPersonIdCardEffTime?: string;
  /**
   * @remarks
   * The front photo of the legal representative\"s ID card (the side with the national emblem). Only JPG, PNG, GIF, and JPEG formats are supported. The image size cannot exceed 5 MB. Specify the file path of the image uploaded to OSS. The file name cannot contain Chinese characters or special characters. For more information about the upload operation, see [Upload objects to OSS](https://help.aliyun.com/document_detail/2833114.html).
   * > The system verifies the information based on the legal representative\"s name and ID card number that you provide. If the verification fails, you must upload the photo of the legal representative\"s ID card.
   * 
   * @example
   * 123456/111.png
   */
  legalPersonIdCardFrontSide?: string;
  /**
   * @remarks
   * The name of the legal representative.
   * 
   * > - If the organization certificate does not contain information about the legal representative but contains information about the person in charge or chief representative, prepare the ID card photo of the corresponding person in charge or chief representative on the certificate.
   * > - If the organization certificate does not contain information about the legal representative or any person in charge, prepare the name and ID card photo of the primary person in charge of the business.
   * 
   * @example
   * Li Hua
   */
  legalPersonName?: string;
  /**
   * @remarks
   * The review order ID. You can obtain the qualifications and their corresponding review order IDs under the current account by [querying the qualification list](~~QuerySmsQualificationRecord~~).
   * 
   * This parameter is required.
   * 
   * @example
   * 2001*****
   */
  orderId?: number;
  /**
   * @remarks
   * The additional materials. If you have other supporting documents, remark materials, or photos, you can upload them here.
   */
  otherFiles?: UpdateSmsQualificationRequestOtherFiles[];
  ownerId?: number;
  /**
   * @remarks
   * The qualification ID, which is the ID returned when you [apply for an SMS qualification](~~SubmitSmsQualification~~). You can obtain the qualification IDs under the current account by [querying the qualification list](~~QuerySmsQualificationRecord~~).
   * 
   * This parameter is required.
   * 
   * @example
   * 10000****
   */
  qualificationGroupId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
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
      legalPersonIDCardNo: 'LegalPersonIDCardNo',
      legalPersonIDCardType: 'LegalPersonIDCardType',
      legalPersonIdCardBackSide: 'LegalPersonIdCardBackSide',
      legalPersonIdCardEffTime: 'LegalPersonIdCardEffTime',
      legalPersonIdCardFrontSide: 'LegalPersonIdCardFrontSide',
      legalPersonName: 'LegalPersonName',
      orderId: 'OrderId',
      otherFiles: 'OtherFiles',
      ownerId: 'OwnerId',
      qualificationGroupId: 'QualificationGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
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
      businessLicensePics: { 'type': 'array', 'itemType': UpdateSmsQualificationRequestBusinessLicensePics },
      bussinessLicenseExpDate: 'string',
      certifyCode: 'string',
      companyName: 'string',
      legalPersonIDCardNo: 'string',
      legalPersonIDCardType: 'string',
      legalPersonIdCardBackSide: 'string',
      legalPersonIdCardEffTime: 'string',
      legalPersonIdCardFrontSide: 'string',
      legalPersonName: 'string',
      orderId: 'number',
      otherFiles: { 'type': 'array', 'itemType': UpdateSmsQualificationRequestOtherFiles },
      ownerId: 'number',
      qualificationGroupId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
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

