// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCACertificateResponseBodyCertificateTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * Usage status
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag.
   * 
   * @example
   * BMS
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'TagKey',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeCACertificateResponseBodyCertificate extends $dara.Model {
  /**
   * @remarks
   * The expiration date of the CA certificate. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1665819958000
   */
  afterDate?: number;
  /**
   * @remarks
   * The encryption algorithm type of the CA certificate. Valid values:
   * 
   * - **RSA**: RSA algorithm.
   * - **ECC**: ECC algorithm.
   * - **SM2**: SM2 algorithm.
   * 
   * @example
   * RSA
   */
  algorithm?: string;
  /**
   * @remarks
   * The issuance date of the CA certificate. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1634283958000
   */
  beforeDate?: number;
  /**
   * @remarks
   * The complete certificate chain.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----
   * -----END CERTIFICATE-----
   * 
   * -----BEGIN CERTIFICATE-----
   * -----END CERTIFICATE-----
   * 
   * -----BEGIN CERTIFICATE-----
   * -----END CERTIFICATE-----
   */
  caCertChain?: string;
  /**
   * @remarks
   * The number of certificates that have been issued by the private CA instance.
   * 
   * @example
   * 10
   */
  certIssuedCount?: number;
  /**
   * @remarks
   * The maximum validity period of an issued certificate, which is specified by the certMaxTime parameter of the CA. Unit: days.
   * 
   * @example
   * 30
   */
  certMaxTime?: number;
  /**
   * @remarks
   * The number of remaining certificate quotas that can be allocated.
   * 
   * @example
   * 30
   */
  certRemainingCount?: number;
  /**
   * @remarks
   * The total number of purchased certificate quotas.
   * 
   * @example
   * 40
   */
  certTotalCount?: number;
  /**
   * @remarks
   * The type of the CA certificate. Valid values:
   * 
   * - **ROOT**: root CA certificate.
   * - **SUB_ROOT**: subordinate CA certificate.
   * 
   * @example
   * SUB_ROOT
   */
  certificateType?: string;
  /**
   * @remarks
   * The identifier of the hardware security module (HSM) cluster. This parameter is returned when the CA is enabled by using an HSM.
   * 
   * @example
   * XXX-id
   */
  clusterId?: string;
  /**
   * @remarks
   * The common name or abbreviation of the organization associated with the CA certificate.
   * 
   * @example
   * Aliyun
   */
  commonName?: string;
  /**
   * @remarks
   * The country code of the organization associated with the CA certificate.
   * 
   * For more information about country codes, see the **Country codes** section in [Manage company information](https://help.aliyun.com/document_detail/198289.html).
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
   * 90
   */
  crlDay?: number;
  /**
   * @remarks
   * The status of the certificate revocation list (CRL).
   * 
   * @example
   * ACTIVE
   */
  crlStatus?: string;
  /**
   * @remarks
   * The URL of the CRL.
   * 
   * @example
   * https://crl-cn-publish.oss-cn-hangzhou.aliyuncs.com/pca/crl/1925647866611395/1ed40789-483f-6023-b6b8-29ddd3bb0a9a.crl
   */
  crlUrl?: string;
  /**
   * @remarks
   * The algorithm that includes the key length.
   * 
   * @example
   * RSA_2048
   */
  fullAlgorithm?: string;
  /**
   * @remarks
   * The unique identifier of the CA certificate.
   * 
   * @example
   * 160ae6bb538d538c70c01f81dcf2****
   */
  identifier?: string;
  /**
   * @remarks
   * The authority that issued the CA. Valid values:
   * 
   * - local: private certificate.
   * - iTrusChina: compliant CA.
   * - external: externally imported.
   * 
   * @example
   * local
   */
  issuerType?: string;
  /**
   * @remarks
   * The index of the HSM key. This parameter is returned when the CA is enabled by using an HSM.
   * 
   * @example
   * 8
   */
  keyIndex?: number;
  /**
   * @remarks
   * The key length of the CA certificate.
   * 
   * @example
   * 2048
   */
  keySize?: number;
  /**
   * @remarks
   * The name of the city where the organization associated with the CA certificate is located.
   * 
   * @example
   * Hangzhou
   */
  locality?: string;
  /**
   * @remarks
   * The MD5 fingerprint of the CA certificate.
   * 
   * @example
   * 160ae6bb538d538c70c01f81dcf2****
   */
  md5?: string;
  /**
   * @remarks
   * The name of the organization associated with the CA certificate.
   * 
   * @example
   * aliyun
   */
  organization?: string;
  /**
   * @remarks
   * The name of the department in the organization associated with the CA certificate.
   * 
   * @example
   * Security
   */
  organizationUnit?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the CA owner. This parameter is returned only when the CA is shared by another account to the current account.
   * 
   * @example
   * 1234567890123456
   */
  ownerUserId?: number;
  /**
   * @remarks
   * The unique identifier of the root CA certificate that issued the CA certificate.
   * 
   * > This parameter is returned only when **CertificateType** is set to **SUB_ROOT**, which indicates a subordinate CA certificate.
   * 
   * @example
   * 1a83bcbb89e562885e40aa0108f5****
   */
  parentIdentifier?: string;
  /**
   * @remarks
   * The ID of the resource group to which the certificate belongs.
   * 
   * @example
   * rg-aek2pxd7ekpoo2y
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The subject alternative names (SANs) of the certificate.
   * 
   * @example
   * test.com
   */
  sans?: string;
  /**
   * @remarks
   * The serial number of the CA certificate.
   * 
   * @example
   * 70e3b2566d92805173767869727fb92e****
   */
  serialNumber?: string;
  /**
   * @remarks
   * The SHA-256 fingerprint of the CA certificate.
   * 
   * @example
   * 14dcc8afc7578e1fcec36d658f7e20de18f6957bbac42b373a66bc9de4e9****
   */
  sha2?: string;
  /**
   * @remarks
   * The signature algorithm of the CA certificate.
   * 
   * @example
   * SHA256WITHRSA
   */
  signAlgorithm?: string;
  /**
   * @remarks
   * <props="china">The name of the province, municipality, or autonomous region where the organization associated with the CA certificate is located.
   * <props="intl">The name of the province or state where the organization associated with the CA certificate is located.
   * 
   * @example
   * Zhejiang
   */
  state?: string;
  /**
   * @remarks
   * The status of the CA certificate. Valid values:
   * 
   * - **ISSUE**: The certificate is issued.
   * - **REVOKE**: The certificate is revoked.
   * 
   * @example
   * ISSUE
   */
  status?: string;
  /**
   * @remarks
   * The subject attributes of the CA certificate. The attributes include the following information:
   * 
   * - **C**: the country code of the organization.
   * - **O**: the name of the organization.
   * - **OU**: the department in the organization.
   * - **L**: the city where the organization is located.
   * <props="china">- **ST**: the province, municipality, or autonomous region where the organization is located.
   * <props="intl">- **ST**: the province or state where the organization is located.
   * - **CN**: the common name or abbreviation of the organization.
   * 
   * @example
   * C=CN,O=aliyun,OU=Security,L=Hangzhou,ST=Zhejiang,CN=Aliyun
   */
  subjectDN?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: DescribeCACertificateResponseBodyCertificateTags[];
  /**
   * @remarks
   * The content of the CA certificate.
   * 
   * @example
   * -----BEGIN CERTIFICATE----- …… -----END CERTIFICATE-----
   */
  x509Certificate?: string;
  /**
   * @remarks
   * The validity period of the CA certificate. Unit: years.
   * 
   * @example
   * 1
   */
  years?: number;
  static names(): { [key: string]: string } {
    return {
      afterDate: 'AfterDate',
      algorithm: 'Algorithm',
      beforeDate: 'BeforeDate',
      caCertChain: 'CaCertChain',
      certIssuedCount: 'CertIssuedCount',
      certMaxTime: 'CertMaxTime',
      certRemainingCount: 'CertRemainingCount',
      certTotalCount: 'CertTotalCount',
      certificateType: 'CertificateType',
      clusterId: 'ClusterId',
      commonName: 'CommonName',
      countryCode: 'CountryCode',
      crlDay: 'CrlDay',
      crlStatus: 'CrlStatus',
      crlUrl: 'CrlUrl',
      fullAlgorithm: 'FullAlgorithm',
      identifier: 'Identifier',
      issuerType: 'IssuerType',
      keyIndex: 'KeyIndex',
      keySize: 'KeySize',
      locality: 'Locality',
      md5: 'Md5',
      organization: 'Organization',
      organizationUnit: 'OrganizationUnit',
      ownerUserId: 'OwnerUserId',
      parentIdentifier: 'ParentIdentifier',
      resourceGroupId: 'ResourceGroupId',
      sans: 'Sans',
      serialNumber: 'SerialNumber',
      sha2: 'Sha2',
      signAlgorithm: 'SignAlgorithm',
      state: 'State',
      status: 'Status',
      subjectDN: 'SubjectDN',
      tags: 'Tags',
      x509Certificate: 'X509Certificate',
      years: 'Years',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterDate: 'number',
      algorithm: 'string',
      beforeDate: 'number',
      caCertChain: 'string',
      certIssuedCount: 'number',
      certMaxTime: 'number',
      certRemainingCount: 'number',
      certTotalCount: 'number',
      certificateType: 'string',
      clusterId: 'string',
      commonName: 'string',
      countryCode: 'string',
      crlDay: 'number',
      crlStatus: 'string',
      crlUrl: 'string',
      fullAlgorithm: 'string',
      identifier: 'string',
      issuerType: 'string',
      keyIndex: 'number',
      keySize: 'number',
      locality: 'string',
      md5: 'string',
      organization: 'string',
      organizationUnit: 'string',
      ownerUserId: 'number',
      parentIdentifier: 'string',
      resourceGroupId: 'string',
      sans: 'string',
      serialNumber: 'string',
      sha2: 'string',
      signAlgorithm: 'string',
      state: 'string',
      status: 'string',
      subjectDN: 'string',
      tags: { 'type': 'array', 'itemType': DescribeCACertificateResponseBodyCertificateTags },
      x509Certificate: 'string',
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

export class DescribeCACertificateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the CA certificate.
   */
  certificate?: DescribeCACertificateResponseBodyCertificate;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 15C66C7B-671A-4297-9187-2C4477247A74
   */
  requestId?: string;
  /**
   * @remarks
   * The validity period of the CA certificate. Unit: years.
   * 
   * @example
   * 10
   */
  years?: number;
  static names(): { [key: string]: string } {
    return {
      certificate: 'Certificate',
      requestId: 'RequestId',
      years: 'Years',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificate: DescribeCACertificateResponseBodyCertificate,
      requestId: 'string',
      years: 'number',
    };
  }

  validate() {
    if(this.certificate && typeof (this.certificate as any).validate === 'function') {
      (this.certificate as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

