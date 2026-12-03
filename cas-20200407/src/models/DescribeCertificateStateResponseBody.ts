// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCertificateStateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the certificate.
   * 
   * > This parameter is returned when the certificate is issued.
   * 
   * @example
   * 111111
   */
  certId?: string;
  /**
   * @remarks
   * The content of the certificate in PEM format. For more information about the PEM format and how to transform the certificate format (Convert the format of a certificate), refer to [What are the formats of mainstream digital certificates?](https://help.aliyun.com/document_detail/42214.html).
   * 
   * > This parameter is returned only when **Type** is set to **certificate** (which indicates that the certificate is issued).
   * 
   * @example
   * -----BEGIN CERTIFICATE----- …… -----END CERTIFICATE-----
   */
  certificate?: string;
  /**
   * @remarks
   * The content that you must write to the newly created file when file verification is used for domain name verification.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage) and **ValidateType** is set to **FILE** (which indicates file verification).
   * 
   * @example
   * http://example.com/.well-known/pki-validation/fileauth.txt
   */
  content?: string;
  /**
   * @remarks
   * The domain name to be verified when file verification is used for domain name verification. You must connect to the server corresponding to the domain name and create a specified file (that is, **Uri**) on the server.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage) and **ValidateType** is set to **FILE** (which indicates file verification).
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The content of the certificate private key in PEM format. For more information about the PEM format and how to transform the certificate format (Convert the format of a certificate), refer to [What are the formats of mainstream digital certificates?](https://help.aliyun.com/document_detail/42214.html).
   * 
   * > This parameter is returned only when **Type** is set to **certificate** (which indicates that the certificate is issued).
   * 
   * @example
   * -----BEGIN RSA PRIVATE KEY-----…… -----END RSA PRIVATE KEY-----
   */
  privateKey?: string;
  /**
   * @remarks
   * The host record that you must configure when DNS verification is used for domain name verification.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage) and **ValidateType** is set to **DNS** (which indicates DNS verification).
   * 
   * @example
   * _dnsauth
   */
  recordDomain?: string;
  /**
   * @remarks
   * The type of the DNS record that you must add when DNS verification is used for domain name verification. Valid values:
   * 
   * - **TXT**: indicates a text record.
   * - **CNAME**: indicates a canonical name (CNAME) record.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage) and **ValidateType** is set to **DNS** (which indicates DNS verification).
   * 
   * @example
   * TXT
   */
  recordType?: string;
  /**
   * @remarks
   * The value of the DNS record that you must add when DNS verification is used for domain name verification.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage) and **ValidateType** is set to **DNS** (which indicates DNS verification).
   * 
   * @example
   * 20200420000000223erigacv46uhaubchcm0o7spxi7i2isvjq59mlx9lucnkqcy
   */
  recordValue?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 082FAB35-6AB9-4FD5-8750-D36673548E76
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the certificate application order. Valid values:
   * 
   * - **domain_verify**: **Pending verification**. This value indicates that you have not completed domain name verification after submitting the certificate application.
   * 
   *     > After you submit a certificate application, you must manually complete domain name ownership verification before the application can enter the review process. If you have not completed the domain name verification, you can refer to the response data of this operation to complete the verification.
   * 
   * - **process**: **Under review**. This value indicates that the certificate application is under review by the CA.
   * - **verify_fail**: **Review failed**. This value indicates that the certificate application failed the review.
   * 
   *     > The review may fail because the certificate application information you submitted is incorrect. We recommend that you call the [DeleteCertificateRequest](https://help.aliyun.com/document_detail/455294.html) operation to delete the order that failed the review (deleted orders do not consume the quota of the certificate resource plan) and resubmit the certificate application.
   * 
   * - **certificate**: **Issued**. This value indicates that the certificate is issued.
   * 
   * - **payed**: **Pending application**. This value indicates that the certificate is pending application.
   * 
   * - **unknow**: **Unknown status**.
   * 
   * @example
   * domain_verify
   */
  type?: string;
  /**
   * @remarks
   * The file that you must create on the domain name server when file verification is used for domain name verification. **Uri** includes the file path and name.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage) and **ValidateType** is set to **FILE** (which indicates file verification).
   * 
   * @example
   * /.well-known/pki-validation/fileauth.txt
   */
  uri?: string;
  /**
   * @remarks
   * The domain name verification method selected when the certificate application is submitted. Valid values:
   * 
   * - **DNS**: indicates DNS verification. This method verifies domain name ownership by adding a specified DNS record for the domain name on the DNS management platform of the domain name.
   * - **FILE**: indicates file verification. This method verifies domain name ownership by creating a specified file on the domain name server.
   * 
   * > This parameter is returned only when **Type** is set to **domain_verify** (which indicates the domain name verification stage).
   * 
   * @example
   * FILE
   */
  validateType?: string;
  static names(): { [key: string]: string } {
    return {
      certId: 'CertId',
      certificate: 'Certificate',
      content: 'Content',
      domain: 'Domain',
      privateKey: 'PrivateKey',
      recordDomain: 'RecordDomain',
      recordType: 'RecordType',
      recordValue: 'RecordValue',
      requestId: 'RequestId',
      type: 'Type',
      uri: 'Uri',
      validateType: 'ValidateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certId: 'string',
      certificate: 'string',
      content: 'string',
      domain: 'string',
      privateKey: 'string',
      recordDomain: 'string',
      recordType: 'string',
      recordValue: 'string',
      requestId: 'string',
      type: 'string',
      uri: 'string',
      validateType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

