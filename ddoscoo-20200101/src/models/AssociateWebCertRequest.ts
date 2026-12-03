// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AssociateWebCertRequest extends $dara.Model {
  /**
   * @remarks
   * The public key of the certificate to associate. This parameter must be used together with CertName and Key. 
   * 
   * > If you specify CertName, Cert, and Key, you do not need to specify CertId.
   * 
   * @example
   * -----BEGIN CERTIFICATE----- 62EcYPWd2Oy1vs6MTXcJSf*************************************************************************************************************************************************************************ZIo2ZUhl02SIDNggIEeg== -----END CERTIFICATE-----
   */
  cert?: string;
  /**
   * @remarks
   * The certificate ID.
   * > If you specify the certificate ID, you do not need to specify CertName, Cert, or Key. This parameter cannot be used together with CertIdentifier.
   * 
   * @example
   * 2404693
   */
  certId?: number;
  /**
   * @remarks
   * The global certificate ID, which is in the format of certificate ID + "-cn-hangzhou". For example, if the certificate ID is 123, set CertIdentifier to "123-cn-hangzhou".
   * > This parameter cannot be used together with CertId.
   * 
   * @example
   * 9430680-cn-hangzhou
   */
  certIdentifier?: string;
  /**
   * @remarks
   * The certificate name. 
   * 
   * > The name of the certificate to associate. This parameter must be used together with Cert and Key.
   * 
   * @example
   * example-cert
   */
  certName?: string;
  /**
   * @remarks
   * The region where the certificate is stored. Valid values: **cn-hangzhou** and **ap-southeast-1**. Default value: **cn-hangzhou**.
   * 
   * @example
   * cn-hangzhou
   */
  certRegion?: string;
  /**
   * @remarks
   * The domain name of the website service.
   * > The domain name must have a website forwarding rule configured. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyun.com
   */
  domain?: string;
  /**
   * @remarks
   * The private key of the certificate to associate. This parameter must be used together with CertName and Cert. 
   * 
   * > If you specify CertName, Cert, and Key, you do not need to specify CertId.
   * 
   * @example
   * -----BEGIN RSA PRIVATE KEY----- DADTPZoOHd9WtZ3UKHJT**************************************************************************************************************************************************************************qf0YF8bv5UK5G04RtKadOw== -----END RSA PRIVATE KEY-----
   */
  key?: string;
  static names(): { [key: string]: string } {
    return {
      cert: 'Cert',
      certId: 'CertId',
      certIdentifier: 'CertIdentifier',
      certName: 'CertName',
      certRegion: 'CertRegion',
      domain: 'Domain',
      key: 'Key',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cert: 'string',
      certId: 'number',
      certIdentifier: 'string',
      certName: 'string',
      certRegion: 'string',
      domain: 'string',
      key: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

