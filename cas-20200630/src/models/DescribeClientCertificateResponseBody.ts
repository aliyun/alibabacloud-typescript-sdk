// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeClientCertificateResponseBodyCertificateTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * testKey
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * [{\"tag\":\"PROPERTY_TYPE\",\"values\":[]}]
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

export class DescribeClientCertificateResponseBodyCertificate extends $dara.Model {
  /**
   * @remarks
   * The expiration date of the certificate. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1665819958000
   */
  afterDate?: number;
  /**
   * @remarks
   * The encryption algorithm type of the certificate. Valid values:
   * 
   * - **RSA**: RSA algorithm
   * - **ECC**: ECC algorithm
   * - **SM2**: SM2 algorithm
   * 
   * @example
   * RSA
   */
  algorithm?: string;
  /**
   * @remarks
   * The name of the issued certificate.
   * 
   * @example
   * rsa_root_2048
   */
  aliasName?: string;
  /**
   * @remarks
   * The issuance date of the certificate. The value is a timestamp in milliseconds.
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
   * cert
   * -----END CERTIFICATE-----
   * -----BEGIN CERTIFICATE-----
   * subCA
   * -----END CERTIFICATE-----
   * -----BEGIN CERTIFICATE-----
   * rootCA
   * -----END CERTIFICATE-----
   */
  certChain?: string;
  /**
   * @remarks
   * The type of the certificate. Valid values:
   * 
   * - **CLIENT**: client certificate
   * - **SERVER**: server certificate
   * 
   * @example
   * SERVER
   */
  certificateType?: string;
  /**
   * @remarks
   * The common name of the certificate.
   * 
   * @example
   * aliyun.com
   */
  commonName?: string;
  /**
   * @remarks
   * The code of the country where the organization that is associated with the intermediate CA certificate that issued the certificate is located.
   * 
   * For more information about country codes, see the **Country code** section in [Manage company information](https://help.aliyun.com/document_detail/198289.html).
   * 
   * @example
   * CN
   */
  countryCode?: string;
  /**
   * @remarks
   * The custom identifier, which serves as a unique key.
   * 
   * @example
   * ***3a32d96883a6650e672ea0276****
   */
  customIdentifier?: string;
  /**
   * @remarks
   * The validity period of the certificate. Unit: days.
   * 
   * @example
   * 365
   */
  days?: number;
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
   * The ID of the data source to which the certificate order belongs.
   * 
   * @example
   * 1137354
   */
  id?: number;
  /**
   * @remarks
   * The unique identifier of the certificate.
   * 
   * @example
   * d3b95700998e47afc4d95f886579****
   */
  identifier?: string;
  /**
   * @remarks
   * The key length of the certificate.
   * 
   * @example
   * 4096
   */
  keySize?: number;
  /**
   * @remarks
   * The name of the city where the organization that is associated with the intermediate CA certificate that issued the certificate is located.
   * 
   * @example
   * Hangzhou
   */
  locality?: string;
  /**
   * @remarks
   * The MD5 fingerprint of the certificate.
   * 
   * @example
   * d3b95700998e47afc4d95f886579****
   */
  md5?: string;
  /**
   * @remarks
   * The name of the organization that is associated with the intermediate CA certificate that issued the certificate.
   * 
   * @example
   * Aliyun
   */
  organization?: string;
  /**
   * @remarks
   * The name of the department under the organization that is associated with the intermediate CA certificate that issued the certificate.
   * 
   * @example
   * Security
   */
  organizationUnit?: string;
  /**
   * @remarks
   * The unique identifier of the intermediate CA certificate that issued the certificate.
   * 
   * @example
   * 160ae6bb538d538c70c01f81dcf2****
   */
  parentIdentifier?: string;
  /**
   * @remarks
   * The ID of the resource group to which the certificate belongs.
   * 
   * @example
   * rg-acfmxllajdpw3fi
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The Subject Alternative Name (SAN) extension attribute of the certificate, which indicates other domain names and IP addresses that are associated with the certificate.
   * 
   * The value of this parameter is a string that is converted from a JSON array. Each element in the JSON array is a struct that corresponds to a SAN extension.
   * Each SAN extension struct includes the following parameters:
   * 
   * - **Type**: the type of the extension. This parameter is of the INTEGER type. Valid values:
   * 	- **1**: email address
   * 	- **2**: domain name
   * 	- **6**: Uniform Resource Identifier (URI)
   * 	- **7**: IP address
   * - **Value**: the content of the extension. This parameter is of the STRING type.
   * 
   * @example
   * [ {"Type": 7, "Value": "192.0.XX.XX"}, {"Type": 2, "Value": "www.aliyundoc.com"}, ]
   */
  sans?: string;
  /**
   * @remarks
   * The serial number of the certificate.
   * 
   * @example
   * 62b2b943a32d96883a6650e672ea0276****
   */
  serialNumber?: string;
  /**
   * @remarks
   * The SHA-256 fingerprint of the certificate.
   * 
   * @example
   * 14dcc8afc7578e1fcec36d658f7e20de18f6957bbac42b373a66bc9de4e9****
   */
  sha2?: string;
  /**
   * @remarks
   * The signature algorithm of the certificate.
   * 
   * @example
   * SHA256WITHRSA
   */
  signAlgorithm?: string;
  /**
   * @remarks
   * <props="china">The name of the province, municipality, or autonomous region where the organization that is associated with the intermediate CA certificate that issued the certificate is located.
   * <props="intl">The name of the province or state where the organization that is associated with the intermediate CA certificate that issued the certificate is located.
   * 
   * @example
   * Zhejiang
   */
  state?: string;
  /**
   * @remarks
   * The status of the certificate. Valid values:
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
   * The distinguished name (DN) attribute of the certificate, which indicates the subject of the certificate. The attribute includes the following information:
   * 
   * - **C**: Country.
   * - **O**: Organization.
   * - **OU**: Organizational unit.
   * - **L**: Locality.
   * <props="china">- **ST**: Province, municipality, or autonomous region.
   * <props="intl">- **ST**: Province or state.
   * - **CN**: Common name.
   * 
   * @example
   * C=CN,O=Aliyun,OU=Security,L=Hangzhou,ST=Zhejiang,CN=Aliyun
   */
  subjectDN?: string;
  /**
   * @remarks
   * The list of tags.
   * 
   * @example
   * mtls
   */
  tags?: DescribeClientCertificateResponseBodyCertificateTags[];
  /**
   * @remarks
   * Indicates whether the synchronization of the digital certificate to the Certificate Service is complete.
   * 
   * @example
   * 1
   */
  uploadFlag?: number;
  /**
   * @remarks
   * The content of the certificate.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----  ...... -----END CERTIFICATE-----
   */
  x509Certificate?: string;
  static names(): { [key: string]: string } {
    return {
      afterDate: 'AfterDate',
      algorithm: 'Algorithm',
      aliasName: 'AliasName',
      beforeDate: 'BeforeDate',
      certChain: 'CertChain',
      certificateType: 'CertificateType',
      commonName: 'CommonName',
      countryCode: 'CountryCode',
      customIdentifier: 'CustomIdentifier',
      days: 'Days',
      fullAlgorithm: 'FullAlgorithm',
      id: 'Id',
      identifier: 'Identifier',
      keySize: 'KeySize',
      locality: 'Locality',
      md5: 'Md5',
      organization: 'Organization',
      organizationUnit: 'OrganizationUnit',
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
      uploadFlag: 'UploadFlag',
      x509Certificate: 'X509Certificate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      afterDate: 'number',
      algorithm: 'string',
      aliasName: 'string',
      beforeDate: 'number',
      certChain: 'string',
      certificateType: 'string',
      commonName: 'string',
      countryCode: 'string',
      customIdentifier: 'string',
      days: 'number',
      fullAlgorithm: 'string',
      id: 'number',
      identifier: 'string',
      keySize: 'number',
      locality: 'string',
      md5: 'string',
      organization: 'string',
      organizationUnit: 'string',
      parentIdentifier: 'string',
      resourceGroupId: 'string',
      sans: 'string',
      serialNumber: 'string',
      sha2: 'string',
      signAlgorithm: 'string',
      state: 'string',
      status: 'string',
      subjectDN: 'string',
      tags: { 'type': 'array', 'itemType': DescribeClientCertificateResponseBodyCertificateTags },
      uploadFlag: 'number',
      x509Certificate: 'string',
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

export class DescribeClientCertificateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the client certificate or server certificate.
   */
  certificate?: DescribeClientCertificateResponseBodyCertificate;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 15C66C7B-671A-4297-9187-2C4477247A74
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      certificate: 'Certificate',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificate: DescribeClientCertificateResponseBodyCertificate,
      requestId: 'string',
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

