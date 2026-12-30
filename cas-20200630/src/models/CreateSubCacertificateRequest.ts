// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSubCACertificateRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * testKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * test
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSubCACertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The key algorithm type of the subordinate CA certificate. The key algorithm is represented in the <Encryption algorithm>_<Key length> format. Valid values:
   * - **RSA_1024**: corresponds to the Sha256WithRSA signature algorithm.
   * - **RSA_2048**: corresponds to the Sha256WithRSA signature algorithm.
   * - **RSA_4096**: corresponds to the Sha256WithRSA signature algorithm.
   * - **ECC_256**: corresponds to the Sha256WithECDSA signature algorithm.
   * - **SM2_256**: corresponds to the SM3WithSM2 signature algorithm.
   * 
   * 
   * The encryption algorithm of the subordinate CA certificate must be the same as that of the root CA certificate, but the key length can be different. For example, if the key algorithm of the root CA certificate is **RSA_2048**, the key algorithm of the subordinate CA certificate must be **RSA_1024**, **RSA_2048**, or **RSA_4096**.
   * 
   * > You can call [DescribeCACertificate](https://help.aliyun.com/document_detail/465954.html) to query the key algorithm of the root CA certificate.
   * 
   * This parameter is required.
   * 
   * @example
   * RSA_2048
   */
  algorithm?: string;
  /**
   * @remarks
   * The maximum validity period of the issued certificate, which is specified by the certMaxTime parameter of the CA. Unit: days.
   * 
   * @example
   * 30
   */
  certMaxTime?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain a maximum of 64 ASCII characters and cannot contain non-ASCII characters.
   * 
   * @example
   * create-sub-ca-20261110-6e2b9f4a
   */
  clientToken?: string;
  /**
   * @remarks
   * The common name or abbreviation of the organization. Chinese and English characters are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Aliyun
   */
  commonName?: string;
  /**
   * @remarks
   * The code of the country or region where the organization is located, represented by a two-letter or three-letter uppercase English abbreviation. For example, **CN** indicates China, and **US** indicates the United States.
   * 
   * For more information about country codes, see the **International codes** section in [Manage company information](https://help.aliyun.com/document_detail/198289.html).
   * 
   * @example
   * CN
   */
  countryCode?: string;
  /**
   * @remarks
   * The validity period of the CRL. Valid values: 1 to 365. Unit: days.
   * 
   * @example
   * 30
   */
  crlDay?: number;
  /**
   * @remarks
   * Specifies whether to enable the Certificate Revocation List (CRL) service. Valid values:
   * 
   * - false: No.
   * - true: Yes.
   * 
   * @example
   * true
   */
  enableCrl?: boolean;
  /**
   * @remarks
   * The extended key usages.
   */
  extendedKeyUsages?: string[];
  /**
   * @remarks
   * The name of the city where the organization is located. Chinese and English characters are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Hangzhou
   */
  locality?: string;
  /**
   * @remarks
   * The name of the organization (corresponding to your enterprise or institution) associated with the subordinate CA certificate. Chinese and English characters are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba
   */
  organization?: string;
  /**
   * @remarks
   * The name of the department or branch under the organization. Chinese and English characters are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Security
   */
  organizationUnit?: string;
  /**
   * @remarks
   * The unique identifier of the root CA certificate.
   * 
   * 
   * > You can call [DescribeCACertificateList](https://help.aliyun.com/document_detail/465957.html) to query the unique identifiers of all CA certificates.
   * 
   * @example
   * 1a83bcbb89e562885e40aa0108f5****
   */
  parentIdentifier?: string;
  /**
   * @remarks
   * The path length constraint of the certificate. Default value: 0.
   * 
   * @example
   * 0
   */
  pathLenConstraint?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-ae****vty
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * <props="china">The name of the province, municipality, or autonomous region where the organization is located. Chinese and English characters are supported.
   * <props="intl">The name of the province or state where the organization is located. Chinese and English characters are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * Zhejiang
   */
  state?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: CreateSubCACertificateRequestTags[];
  /**
   * @remarks
   * The validity period of the subordinate CA certificate. Unit: years.
   * 
   * Set this parameter to a value from 5 to 10.
   * 
   * 
   * > The validity period of the subordinate CA certificate cannot exceed the validity period of the root CA certificate. You can call [DescribeCACertificate](https://help.aliyun.com/document_detail/465954.html) to query the validity period of the root CA certificate.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  years?: number;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      certMaxTime: 'CertMaxTime',
      clientToken: 'ClientToken',
      commonName: 'CommonName',
      countryCode: 'CountryCode',
      crlDay: 'CrlDay',
      enableCrl: 'EnableCrl',
      extendedKeyUsages: 'ExtendedKeyUsages',
      locality: 'Locality',
      organization: 'Organization',
      organizationUnit: 'OrganizationUnit',
      parentIdentifier: 'ParentIdentifier',
      pathLenConstraint: 'PathLenConstraint',
      resourceGroupId: 'ResourceGroupId',
      state: 'State',
      tags: 'Tags',
      years: 'Years',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      certMaxTime: 'number',
      clientToken: 'string',
      commonName: 'string',
      countryCode: 'string',
      crlDay: 'number',
      enableCrl: 'boolean',
      extendedKeyUsages: { 'type': 'array', 'itemType': 'string' },
      locality: 'string',
      organization: 'string',
      organizationUnit: 'string',
      parentIdentifier: 'string',
      pathLenConstraint: 'number',
      resourceGroupId: 'string',
      state: 'string',
      tags: { 'type': 'array', 'itemType': CreateSubCACertificateRequestTags },
      years: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.extendedKeyUsages)) {
      $dara.Model.validateArray(this.extendedKeyUsages);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

