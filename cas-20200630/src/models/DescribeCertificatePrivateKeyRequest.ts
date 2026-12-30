// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCertificatePrivateKeyRequest extends $dara.Model {
  /**
   * @remarks
   * The password used to encrypt the private key. It can contain uppercase letters, lowercase letters, digits, and special characters such as `,`, `.`, `+`, `-`, `_`, and `#`. The maximum length is 32 bytes.
   * 
   * >Warning:  Remember the password that you specify. You will need this password to decrypt the private key in encrypted format. If you forget the password, you cannot decrypt the private key obtained in this call, and you must call this operation again.
   * 
   * This parameter is required.
   * 
   * @example
   * !Demo@WS3ed
   */
  encryptedCode?: string;
  /**
   * @remarks
   * The unique identifier of the client certificate or server certificate whose private key you want to retrieve.
   * 
   * > You can call the [ListClientCertificate](https://help.aliyun.com/document_detail/465990.html) operation to query the unique identifiers of all client and server certificates.
   * 
   * END_ENTITY certificates are not supported by this operation. If you pass the identifier of an END_ENTITY certificate, NotFound is returned.
   * The private keys of some CLIENT or SERVER certificates cannot be exported due to isolation policies. In this case, OperationDenied.NotSupport is returned. We recommend that you filter out END_ENTITY certificates based on the CertificateType parameter in the response of the ListClientCertificate operation before you call this operation.
   * 
   * This parameter is required.
   * 
   * @example
   * bc37133bb7ed68c7938d928fd26d****
   */
  identifier?: string;
  /**
   * @remarks
   * The ID of the resource group to which the certificate belongs.
   * 
   * @example
   * test
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      encryptedCode: 'EncryptedCode',
      identifier: 'Identifier',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      encryptedCode: 'string',
      identifier: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

