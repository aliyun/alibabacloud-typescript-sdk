// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutCnameRequestCertificateConfiguration extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the certificate in Alibaba Cloud Certificate Management Service. The certificate must belong to the Alibaba Cloud account where the target project resides. This parameter is mutually exclusive with `publicKey` and `privateKey`, and cannot be passed together with `deleteCertificate: true`.
   * 
   * @example
   * 12345678-cn-hangzhou
   */
  certIdentifier?: string;
  /**
   * @remarks
   * Specifies whether to clear the managed certificate for the current domain name and disable HTTPS. Default value: `false`. If this parameter is set to `true`, you cannot pass `certIdentifier`, `publicKey`, or `privateKey` at the same time. Valid values:
   * 
   * - `true`: Clears the managed certificate.
   * - `false`: Does not clear the managed certificate.
   * 
   * @example
   * false
   */
  deleteCertificate?: boolean;
  /**
   * @remarks
   * The PEM-encoded, password-free private key. The size must not exceed 20 KB. This parameter must be passed in pairs with `publicKey` and is mutually exclusive with `certIdentifier` and `deleteCertificate: true`.
   * 
   * @example
   * -----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----
   */
  privateKey?: string;
  /**
   * @remarks
   * The PEM-encoded public key certificate, which supports certificate chains. The size must not exceed 20 KB. This parameter must be passed in pairs with `privateKey` and is mutually exclusive with `certIdentifier` and `deleteCertificate: true`.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----\nMIIE...\n-----END CERTIFICATE-----
   */
  publicKey?: string;
  static names(): { [key: string]: string } {
    return {
      certIdentifier: 'certIdentifier',
      deleteCertificate: 'deleteCertificate',
      privateKey: 'privateKey',
      publicKey: 'publicKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certIdentifier: 'string',
      deleteCertificate: 'boolean',
      privateKey: 'string',
      publicKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PutCnameRequest extends $dara.Model {
  /**
   * @remarks
   * The HTTPS certificate configuration object. If this parameter is not passed, no certificate is managed for new bindings, and the original certificate configuration is retained for existing domain names.
   */
  certificateConfiguration?: PutCnameRequestCertificateConfiguration;
  /**
   * @remarks
   * The custom domain name to be bound or whose certificate configuration is to be updated. Only standard lowercase ASCII domain names are supported. Uppercase letters and trailing dots (`.`) are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * logs.example.com
   */
  domain?: string;
  static names(): { [key: string]: string } {
    return {
      certificateConfiguration: 'certificateConfiguration',
      domain: 'domain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateConfiguration: PutCnameRequestCertificateConfiguration,
      domain: 'string',
    };
  }

  validate() {
    if(this.certificateConfiguration && typeof (this.certificateConfiguration as any).validate === 'function') {
      (this.certificateConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

