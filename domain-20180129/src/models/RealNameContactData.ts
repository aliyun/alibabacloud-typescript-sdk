// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class RealNameContactDataContactor extends $dara.Model {
  /**
   * @remarks
   * The address in English.
   * 
   * @example
   * 1 Example Road
   */
  address?: string;
  /**
   * @remarks
   * The city in English.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * The pinyin of the registrant name.
   * 
   * @example
   * Shi Li Ke Ji You Xian Gong Si
   */
  companyPinyin?: string;
  /**
   * @remarks
   * The abbreviation of the registrant name.
   * 
   * @example
   * SLKJ
   */
  companySuoxie?: string;
  /**
   * @remarks
   * The organization type.
   * 
   * @example
   * S18
   */
  companyType?: string;
  /**
   * @remarks
   * The country or region code.
   * 
   * @example
   * CN
   */
  country?: string;
  /**
   * @remarks
   * The email address of the new registrant.
   * 
   * @example
   * holder@example.com
   */
  email?: string;
  /**
   * @remarks
   * The international area code of the fax number.
   * 
   * @example
   * 86
   */
  faxArea?: string;
  /**
   * @remarks
   * The fax extension number.
   * 
   * @example
   * 1234
   */
  faxExt?: string;
  /**
   * @remarks
   * The fax number.
   * 
   * @example
   * 00000000
   */
  faxNumber?: string;
  /**
   * @remarks
   * The regional area code of the fax number.
   * 
   * @example
   * 571
   */
  faxZone?: string;
  /**
   * @remarks
   * The first name of the contact in English.
   * 
   * @example
   * Example
   */
  firstName?: string;
  /**
   * @remarks
   * The last name of the contact in English.
   * 
   * @example
   * Li
   */
  lastName?: string;
  /**
   * @remarks
   * The person in charge.
   * 
   * @example
   * Sample person in charge
   */
  leader?: string;
  /**
   * @remarks
   * The mobile phone number.
   * 
   * @example
   * 1380000****
   */
  mobile?: string;
  /**
   * @remarks
   * The postal code.
   * 
   * @example
   * 310000
   */
  postalCode?: string;
  /**
   * @remarks
   * The province in English.
   * 
   * @example
   * Zhejiang
   */
  province?: string;
  /**
   * @remarks
   * The purpose of the domain name.
   * 
   * @example
   * Corporate website
   */
  purpose?: string;
  /**
   * @remarks
   * The name of the registrant in English.
   * 
   * @example
   * Example Technology Co., Ltd.
   */
  registrantOrganization?: string;
  /**
   * @remarks
   * The registrant type. Valid values: 1: Individual. 2: Enterprise.
   * 
   * @example
   * 2
   */
  registrantType?: string;
  /**
   * @remarks
   * The international area code of the telephone number.
   * 
   * @example
   * 86
   */
  telArea?: string;
  /**
   * @remarks
   * The telephone extension number.
   * 
   * @example
   * 1234
   */
  telExt?: string;
  /**
   * @remarks
   * The regional area code of the telephone number.
   * 
   * @example
   * 571
   */
  telZone?: string;
  /**
   * @remarks
   * The telephone number.
   * 
   * @example
   * 00000000
   */
  telephone?: string;
  /**
   * @remarks
   * The website address.
   * 
   * @example
   * https://www.example.com
   */
  url?: string;
  /**
   * @remarks
   * The address in Chinese.
   * 
   * @example
   * 示例路 1 号
   */
  zhAddress?: string;
  /**
   * @remarks
   * The city in Chinese.
   * 
   * @example
   * 杭州
   */
  zhCity?: string;
  /**
   * @remarks
   * The province in Chinese.
   * 
   * @example
   * 浙江
   */
  zhProvince?: string;
  /**
   * @remarks
   * The name of the contact in Chinese.
   * 
   * @example
   * 示例联系人
   */
  zhRegistrantName?: string;
  /**
   * @remarks
   * The name of the registrant in Chinese.
   * 
   * @example
   * 示例科技有限公司
   */
  zhRegistrantOrganization?: string;
  static names(): { [key: string]: string } {
    return {
      address: 'Address',
      city: 'City',
      companyPinyin: 'CompanyPinyin',
      companySuoxie: 'CompanySuoxie',
      companyType: 'CompanyType',
      country: 'Country',
      email: 'Email',
      faxArea: 'FaxArea',
      faxExt: 'FaxExt',
      faxNumber: 'FaxNumber',
      faxZone: 'FaxZone',
      firstName: 'FirstName',
      lastName: 'LastName',
      leader: 'Leader',
      mobile: 'Mobile',
      postalCode: 'PostalCode',
      province: 'Province',
      purpose: 'Purpose',
      registrantOrganization: 'RegistrantOrganization',
      registrantType: 'RegistrantType',
      telArea: 'TelArea',
      telExt: 'TelExt',
      telZone: 'TelZone',
      telephone: 'Telephone',
      url: 'Url',
      zhAddress: 'ZhAddress',
      zhCity: 'ZhCity',
      zhProvince: 'ZhProvince',
      zhRegistrantName: 'ZhRegistrantName',
      zhRegistrantOrganization: 'ZhRegistrantOrganization',
    };
  }

  static types(): { [key: string]: any } {
    return {
      address: 'string',
      city: 'string',
      companyPinyin: 'string',
      companySuoxie: 'string',
      companyType: 'string',
      country: 'string',
      email: 'string',
      faxArea: 'string',
      faxExt: 'string',
      faxNumber: 'string',
      faxZone: 'string',
      firstName: 'string',
      lastName: 'string',
      leader: 'string',
      mobile: 'string',
      postalCode: 'string',
      province: 'string',
      purpose: 'string',
      registrantOrganization: 'string',
      registrantType: 'string',
      telArea: 'string',
      telExt: 'string',
      telZone: 'string',
      telephone: 'string',
      url: 'string',
      zhAddress: 'string',
      zhCity: 'string',
      zhProvince: 'string',
      zhRegistrantName: 'string',
      zhRegistrantOrganization: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RealNameContactDataProductContacts extends $dara.Model {
  /**
   * @remarks
   * The extension fields for the suffix and applicable product, passed as a JSON object while retaining the value types and nested structure.
   * 
   * @example
   * {"nexusCategory":"C21","appPurpose":"P2"}
   */
  extensions?: { [key: string]: any };
  /**
   * @remarks
   * The optional target product ID. An empty value indicates general information for the suffix, and a non-empty value indicates product-specific information.
   * 
   * @example
   * 123456
   */
  productId?: string;
  /**
   * @remarks
   * The full domain name suffix without a leading dot, such as com and com.cn.
   * 
   * This parameter is required.
   * 
   * @example
   * us
   */
  suffix?: string;
  static names(): { [key: string]: string } {
    return {
      extensions: 'Extensions',
      productId: 'ProductId',
      suffix: 'Suffix',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extensions: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      productId: 'string',
      suffix: 'string',
    };
  }

  validate() {
    if(this.extensions) {
      $dara.Model.validateMap(this.extensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RealNameContactDataRealNameCredentials extends $dara.Model {
  /**
   * @remarks
   * The standard Base64 content of the original file bytes, encoded in a single line.
   * 
   * This parameter is required.
   * 
   * @example
   * iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aR2kAAAAASUVORK5CYII=
   */
  credentialsFileContent?: string;
  /**
   * @remarks
   * The file name of the material, including the file name extension. This parameter is optional if the original material has no name.
   * 
   * @example
   * business-license.png
   */
  credentialsFileName?: string;
  /**
   * @remarks
   * The certificate number. This parameter is optional for SQB and QT, but required for other types.
   * 
   * @example
   * 91330000**********
   */
  credentialsNo?: string;
  /**
   * @remarks
   * The code of the original certificate type, validated against the types supported by the common module.
   * 
   * This parameter is required.
   * 
   * @example
   * YYZZ
   */
  credentialsType?: string;
  /**
   * @remarks
   * The existing certificate purpose for the current material. For registration, you can pass SUBJECT, CONTACT, or SUPPLEMENT. This parameter is optional if missing.
   * 
   * @example
   * SUBJECT
   */
  realNameRole?: string;
  static names(): { [key: string]: string } {
    return {
      credentialsFileContent: 'CredentialsFileContent',
      credentialsFileName: 'CredentialsFileName',
      credentialsNo: 'CredentialsNo',
      credentialsType: 'CredentialsType',
      realNameRole: 'RealNameRole',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentialsFileContent: 'string',
      credentialsFileName: 'string',
      credentialsNo: 'string',
      credentialsType: 'string',
      realNameRole: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RealNameContactDataRealNameEvidenceResults extends $dara.Model {
  /**
   * @remarks
   * The actual audit channel. Available successful results must include the channel.
   * 
   * @example
   * cn
   */
  auditInterface?: string;
  /**
   * @remarks
   * The failure category of the original audit result.
   * 
   * @example
   * RealNameVerificationFailed
   */
  errorCode?: string;
  /**
   * @remarks
   * The security failure description of the original audit result.
   * 
   * @example
   * Real-name verification failed
   */
  errorMessage?: string;
  /**
   * @remarks
   * The IANA ID of the registrar, keeping the actual value.
   * 
   * @example
   * 1599
   */
  ianaId?: number;
  /**
   * @remarks
   * The registry contact ID of the successful result.
   * 
   * @example
   * EXAMPLE-REGISTRANT
   */
  registrantId?: string;
  /**
   * @remarks
   * The initial audit status, which uses the Basic result.
   * 
   * @example
   * SUCCESS
   */
  registrarAuditStatus?: string;
  /**
   * @remarks
   * The registry to which the real-name verification result applies, such as cnnic and cnnic_intl.
   * 
   * @example
   * cnnic
   */
  registry?: string;
  /**
   * @remarks
   * The identifier of the actual audit result. This parameter is optional if the result is not generated or is missing historically.
   * 
   * @example
   * 123456789
   */
  resultId?: string;
  /**
   * @remarks
   * The real-name verification code of the successful result.
   * 
   * @example
   * EXAMPLE-RNVC
   */
  rnvc?: string;
  /**
   * @remarks
   * The actual audit stage of the audit target.
   * 
   * @example
   * COMPLETED
   */
  stage?: string;
  /**
   * @remarks
   * The result status of the audit target, which uses the status values of Basic.
   * 
   * This parameter is required.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The vendor contact ID of the successful result.
   * 
   * @example
   * 12345678
   */
  vspContactId?: string;
  static names(): { [key: string]: string } {
    return {
      auditInterface: 'AuditInterface',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      ianaId: 'IanaId',
      registrantId: 'RegistrantId',
      registrarAuditStatus: 'RegistrarAuditStatus',
      registry: 'Registry',
      resultId: 'ResultId',
      rnvc: 'Rnvc',
      stage: 'Stage',
      status: 'Status',
      vspContactId: 'VspContactId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditInterface: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      ianaId: 'number',
      registrantId: 'string',
      registrarAuditStatus: 'string',
      registry: 'string',
      resultId: 'string',
      rnvc: 'string',
      stage: 'string',
      status: 'string',
      vspContactId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RealNameContactDataRealNameEvidence extends $dara.Model {
  /**
   * @remarks
   * The real-name verification results for each audit target, passed as a JSON array.
   * 
   * This parameter is required.
   */
  results?: RealNameContactDataRealNameEvidenceResults[];
  /**
   * @remarks
   * The status of the entire set of real-name verification results, which uses the status values of Basic.
   * 
   * This parameter is required.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      results: 'Results',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      results: { 'type': 'array', 'itemType': RealNameContactDataRealNameEvidenceResults },
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RealNameContactData extends $dara.Model {
  /**
   * @remarks
   * The registrant and contact information, including names or organization names in Chinese and English, as well as telephone and fax numbers.
   * 
   * This parameter is required.
   */
  contactor?: RealNameContactDataContactor;
  /**
   * @remarks
   * The unique non-empty alias for the information within the current request, which is referenced by ContactInfoKey in the domain name details.
   * 
   * This parameter is required.
   * 
   * @example
   * contact-1
   */
  key?: string;
  /**
   * @remarks
   * The additional information provided by full suffix and optional target product. This parameter is optional if not needed.
   */
  productContacts?: RealNameContactDataProductContacts[];
  /**
   * @remarks
   * The existing set of real-name certificates for the contact.
   */
  realNameCredentials?: RealNameContactDataRealNameCredentials[];
  /**
   * @remarks
   * The existing real-name verification results of the contact. A single audit artifact comes from the same applicable successful result.
   */
  realNameEvidence?: RealNameContactDataRealNameEvidence;
  static names(): { [key: string]: string } {
    return {
      contactor: 'Contactor',
      key: 'Key',
      productContacts: 'ProductContacts',
      realNameCredentials: 'RealNameCredentials',
      realNameEvidence: 'RealNameEvidence',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactor: RealNameContactDataContactor,
      key: 'string',
      productContacts: { 'type': 'array', 'itemType': RealNameContactDataProductContacts },
      realNameCredentials: { 'type': 'array', 'itemType': RealNameContactDataRealNameCredentials },
      realNameEvidence: RealNameContactDataRealNameEvidence,
    };
  }

  validate() {
    if(this.contactor && typeof (this.contactor as any).validate === 'function') {
      (this.contactor as any).validate();
    }
    if(Array.isArray(this.productContacts)) {
      $dara.Model.validateArray(this.productContacts);
    }
    if(Array.isArray(this.realNameCredentials)) {
      $dara.Model.validateArray(this.realNameCredentials);
    }
    if(this.realNameEvidence && typeof (this.realNameEvidence as any).validate === 'function') {
      (this.realNameEvidence as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

