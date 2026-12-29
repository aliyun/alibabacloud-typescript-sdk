// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUploadInstanceCertificatesResponseBodyCertificateList extends $dara.Model {
  /**
   * @remarks
   * The encryption algorithm type of the certificate. Valid values:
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
   * The global certificate ID. The format is Certificate ID + "-" + site region ID. This ID is commonly used across various Alibaba Cloud services.
   * - For the China site, the format is Certificate ID + "-cn-hangzhou".
   * - For the international site, the format is Certificate ID + "-ap-southeast-1".
   * 
   * For example, if the certificate ID is 123, the CertIdentifier for the China site is "123-cn-hangzhou", and the CertIdentifier for the international site is "123-ap-southeast-1".
   * 
   * @example
   * 21589515-cn-hangzhou
   */
  certIdentifier?: string;
  /**
   * @remarks
   * The ID of the certificate.
   * 
   * @example
   * 17281539
   */
  certificateId?: string;
  /**
   * @remarks
   * The name of the certificate.
   * 
   * @example
   * test
   */
  certificateName?: string;
  /**
   * @remarks
   * The SHA value of the certificate.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  certificateSha?: string;
  /**
   * @remarks
   * The status of the certificate. Valid values:
   * - **issued**: Issued.
   * - **revoked**: Revoked.
   * - **willExpire**: Expiring soon.
   * - **expired**: Expired.
   * 
   * @example
   * issued
   */
  certificateStatus?: string;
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
   * The domain names bound to the certificate. Multiple domain names are separated by commas.
   * 
   * @example
   * test.com
   */
  domain?: string;
  /**
   * @remarks
   * Indicates whether the certificate has a private key. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  existPrivateKey?: boolean;
  /**
   * @remarks
   * The public key fingerprint.
   * 
   * @example
   * 123
   */
  fingerPrint?: string;
  /**
   * @remarks
   * The instance ID of the certificate.
   * 
   * @example
   * cas-cn-v***
   */
  instanceId?: string;
  /**
   * @remarks
   * The certification authority.
   * 
   * @example
   * DigiCert
   */
  issuer?: string;
  /**
   * @remarks
   * The key length of the algorithm.
   * - The length of the RSA algorithm is generally 2048, 3072, or 4096.
   * - The length of the ECC and SM2 algorithms is generally 256.
   * 
   * @example
   * 2048
   */
  keySize?: number;
  /**
   * @remarks
   * The end time of the certificate validity period.
   * 
   * @example
   * 1749580567000
   */
  notAfter?: number;
  /**
   * @remarks
   * The start time of the certificate validity period.
   * 
   * @example
   * 1760745600000
   */
  notBefore?: number;
  /**
   * @remarks
   * The certificate serial number. This parameter is returned when the input parameter OrderType is set to CERT or UPLOAD.
   * 
   * @example
   * 5e0f82eb73aae74e4017d637994640ee
   */
  serialNo?: string;
  /**
   * @remarks
   * The branch name, tag name, or commit version.
   * 
   * @example
   * g_master
   */
  sha?: string;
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
   * The subject alternative names of the certificate.
   */
  subjectAlternativeNames?: string[];
  /**
   * @remarks
   * The cloud services.
   */
  usingProductList?: string[];
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      certIdentifier: 'CertIdentifier',
      certificateId: 'CertificateId',
      certificateName: 'CertificateName',
      certificateSha: 'CertificateSha',
      certificateStatus: 'CertificateStatus',
      commonName: 'CommonName',
      domain: 'Domain',
      existPrivateKey: 'ExistPrivateKey',
      fingerPrint: 'FingerPrint',
      instanceId: 'InstanceId',
      issuer: 'Issuer',
      keySize: 'KeySize',
      notAfter: 'NotAfter',
      notBefore: 'NotBefore',
      serialNo: 'SerialNo',
      sha: 'Sha',
      signAlgorithm: 'SignAlgorithm',
      subjectAlternativeNames: 'SubjectAlternativeNames',
      usingProductList: 'UsingProductList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      certIdentifier: 'string',
      certificateId: 'string',
      certificateName: 'string',
      certificateSha: 'string',
      certificateStatus: 'string',
      commonName: 'string',
      domain: 'string',
      existPrivateKey: 'boolean',
      fingerPrint: 'string',
      instanceId: 'string',
      issuer: 'string',
      keySize: 'number',
      notAfter: 'number',
      notBefore: 'number',
      serialNo: 'string',
      sha: 'string',
      signAlgorithm: 'string',
      subjectAlternativeNames: { 'type': 'array', 'itemType': 'string' },
      usingProductList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.subjectAlternativeNames)) {
      $dara.Model.validateArray(this.subjectAlternativeNames);
    }
    if(Array.isArray(this.usingProductList)) {
      $dara.Model.validateArray(this.usingProductList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListUploadInstanceCertificatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The certificate information.
   */
  certificateList?: ListUploadInstanceCertificatesResponseBodyCertificateList[];
  /**
   * @remarks
   * The maximum number of entries to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query. If NextToken is empty, no more results are available.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * EECA10D5-BD0F-4EF1-B3EA-B4578E5C6F8E
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of certificate instances.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      certificateList: 'CertificateList',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateList: { 'type': 'array', 'itemType': ListUploadInstanceCertificatesResponseBodyCertificateList },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.certificateList)) {
      $dara.Model.validateArray(this.certificateList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

