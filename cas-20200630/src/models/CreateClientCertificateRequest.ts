// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateClientCertificateRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * account
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * 1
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

export class CreateClientCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the client certificate. The value is a UNIX timestamp. Unit: seconds.
   * >The **BeforeTime** and **AfterTime** parameters must be both empty or both specified.
   * 
   * @example
   * 1665819958
   */
  afterTime?: number;
  /**
   * @remarks
   * The key algorithm of the client certificate. The key algorithm is in the `<Encryption algorithm>_<Key length>` format. Valid values:
   * 
   * - **RSA_1024**: Corresponds to the Sha256WithRSA signature algorithm.
   * - **RSA_2048**: Corresponds to the Sha256WithRSA signature algorithm.
   * - **RSA_4096**: Corresponds to the Sha256WithRSA signature algorithm.
   * - **ECC_256**: Corresponds to the Sha256WithECDSA signature algorithm.
   * - **ECC_384**: Corresponds to the Sha256WithECDSA signature algorithm.
   * - **ECC_512**: Corresponds to the Sha256WithECDSA signature algorithm.
   * - **SM2_256**: Corresponds to the SM3WithSM2 signature algorithm.
   * 
   * The encryption algorithm of the client certificate must be the same as that of the subordinate CA certificate, but the key length can be different. For example, if the key algorithm of the subordinate CA certificate is RSA_2048, the key algorithm of the client certificate must be RSA_1024, RSA_2048, or RSA_4096.
   * 
   * >You can call [DescribeCACertificate](https://help.aliyun.com/document_detail/465954.html) to query the key algorithm of the subordinate CA certificate.
   * 
   * @example
   * RSA_2048
   */
  algorithm?: string;
  /**
   * @remarks
   * The name of the issued certificate.
   * 
   * @example
   * cert-name
   */
  aliasName?: string;
  /**
   * @remarks
   * The asynchronous processing flag. If you set this parameter to true, the backend service applies for the certificate asynchronously. After the request is submitted, you can call the ListClientCertificate operation to obtain the latest certificate.
   * 
   * @example
   * false
   */
  asynchronousFlag?: boolean;
  /**
   * @remarks
   * The issuance time of the client certificate. The value is a UNIX timestamp. The default value is the time when you call this operation. Unit: seconds.
   * 
   * >The **BeforeTime** and **AfterTime** parameters must be both empty or both specified.
   * 
   * @example
   * 1634283958
   */
  beforeTime?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * create-client-cert-20261110-3a8f6c1d
   */
  clientToken?: string;
  /**
   * @remarks
   * The name of the certificate subject. The subject of a client authentication certificate is typically a natural person, company, organization, or application. Enter the common name of the subject. Examples: Zhang San, Alibaba, Alibaba Cloud Cryptography Platform, and Tmall Genie.
   * 
   * @example
   * aliyun
   */
  commonName?: string;
  /**
   * @remarks
   * The country or region. Default value: CN.
   * 
   * @example
   * CN
   */
  country?: string;
  /**
   * @remarks
   * The custom identifier, which serves as a unique key.
   * 
   * @example
   * ****6bb538d538c70c01f81jh2****
   */
  customIdentifier?: string;
  /**
   * @remarks
   * The validity period of the client certificate. Unit: days.
   * The **Days**, **BeforeTime**, and **AfterTime** parameters cannot be left empty at the same time. The **BeforeTime** and **AfterTime** parameters must be both empty or both specified. The configuration instructions are as follows:
   * 
   * - If you specify the **Days** parameter, you can choose to specify both the **BeforeTime** and **AfterTime** parameters or leave them empty.
   * - If you do not specify the **Days** parameter, you must specify both the **BeforeTime** and **AfterTime** parameters.
   * 
   * >- If you specify the **Days**, **BeforeTime**, and **AfterTime** parameters at the same time, the validity period of the client certificate is subject to the value of the **Days** parameter.
   * - The validity period of the client certificate cannot exceed the validity period of the subordinate CA certificate. You can call [DescribeCACertificate](https://help.aliyun.com/document_detail/465954.html) to view the validity period of the subordinate CA certificate.
   * 
   * @example
   * 365
   */
  days?: number;
  /**
   * @remarks
   * Specifies whether to include the Certificate Revocation List (CRL) URL. Valid values:
   * 
   * - **0**: No.
   * - **1**: Yes.
   * 
   * @example
   * 1
   */
  enableCrl?: number;
  /**
   * @remarks
   * Specifies whether to immediately return the digital certificate. Valid values:
   * - **0**: Does not return the certificate. This is the default value.
   * - **1**: Returns the certificate.
   * - **2**: Returns the certificate and its certificate chain.
   * 
   * @example
   * 1
   */
  immediately?: number;
  /**
   * @remarks
   * The name of the city where the organization is located. Chinese and English characters are supported. The default value is the name of the city where the organization of the subordinate CA certificate that issues the certificate is located.
   * 
   * @example
   * Hangzhou
   */
  locality?: string;
  /**
   * @remarks
   * The purchase duration of the certificate. Unit: months.
   * 
   * @example
   * 1
   */
  months?: number;
  /**
   * @remarks
   * The name of the organization. Default value: Alibaba Inc.
   * 
   * @example
   * Alibaba Cloud
   */
  organization?: string;
  /**
   * @remarks
   * The name of the organizational unit. Default value: Aliyun CDN.
   * 
   * @example
   * IT
   */
  organizationUnit?: string;
  /**
   * @remarks
   * The unique identifier of the subordinate CA certificate that issues the certificate. The private CA instance (PrivateCaInstanceId) bound to the subordinate CA must be valid and not expired.
   * >You can call [DescribeCACertificateList] to query the unique identifier of the subordinate CA certificate.
   * 
   * @example
   * 273ae6bb538d538c70c01f81jh2****
   */
  parentIdentifier?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek****wia
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The type of the Subject Alternative Name (SAN) extension supported by the client certificate. Valid values:
   * 
   * - **1**: Email address.
   * - **6**: Uniform Resource Identifier (URI).
   * 
   * @example
   * 1
   */
  sanType?: number;
  /**
   * @remarks
   * The specific extension information of the client certificate. You can specify multiple extensions. Separate multiple extensions with commas (,).
   * 
   * @example
   * somebody@example.com
   */
  sanValue?: string;
  /**
   * @remarks
   * <props="china">The name of the province, municipality, or autonomous region where the organization is located. Chinese and English characters are supported. The default value is the name of the province, municipality, or autonomous region where the organization of the subordinate CA certificate that issues the certificate is located.
   * <props="intl">The name of the province or state where the organization is located. Chinese and English characters are supported. The default value is the name of the province or state where the organization of the subordinate CA certificate that issues the certificate is located.
   * 
   * @example
   * Zhejiang
   */
  state?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: CreateClientCertificateRequestTags[];
  /**
   * @remarks
   * The purchase duration of the certificate. Unit: years.
   * 
   * @example
   * 5
   */
  years?: number;
  static names(): { [key: string]: string } {
    return {
      afterTime: 'AfterTime',
      algorithm: 'Algorithm',
      aliasName: 'AliasName',
      asynchronousFlag: 'AsynchronousFlag',
      beforeTime: 'BeforeTime',
      clientToken: 'ClientToken',
      commonName: 'CommonName',
      country: 'Country',
      customIdentifier: 'CustomIdentifier',
      days: 'Days',
      enableCrl: 'EnableCrl',
      immediately: 'Immediately',
      locality: 'Locality',
      months: 'Months',
      organization: 'Organization',
      organizationUnit: 'OrganizationUnit',
      parentIdentifier: 'ParentIdentifier',
      resourceGroupId: 'ResourceGroupId',
      sanType: 'SanType',
      sanValue: 'SanValue',
      state: 'State',
      tags: 'Tags',
      years: 'Years',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterTime: 'number',
      algorithm: 'string',
      aliasName: 'string',
      asynchronousFlag: 'boolean',
      beforeTime: 'number',
      clientToken: 'string',
      commonName: 'string',
      country: 'string',
      customIdentifier: 'string',
      days: 'number',
      enableCrl: 'number',
      immediately: 'number',
      locality: 'string',
      months: 'number',
      organization: 'string',
      organizationUnit: 'string',
      parentIdentifier: 'string',
      resourceGroupId: 'string',
      sanType: 'number',
      sanValue: 'string',
      state: 'string',
      tags: { 'type': 'array', 'itemType': CreateClientCertificateRequestTags },
      years: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

