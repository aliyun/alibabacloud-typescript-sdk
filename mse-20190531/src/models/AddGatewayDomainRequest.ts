// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddGatewayDomainRequestTlsCipherSuitesConfigJSON extends $dara.Model {
  /**
   * @remarks
   * The cipher suite configuration type.
   * 
   * @example
   * DEFAULT
   */
  configType?: string;
  /**
   * @remarks
   * The list of cipher suite names.
   */
  tlsCipherSuites?: string[];
  static names(): { [key: string]: string } {
    return {
      configType: 'ConfigType',
      tlsCipherSuites: 'TlsCipherSuites',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configType: 'string',
      tlsCipherSuites: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.tlsCipherSuites)) {
      $dara.Model.validateArray(this.tlsCipherSuites);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddGatewayDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the response. Valid values:
   * 
   * - zh: Chinese.
   * - en: English.
   * 
   * @example
   * zh
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The content of the CA certificate.
   * 
   * @example
   * -----BEGIN CERTIFICATE-----
   * MIIDSzCCAjOgAwIBAgIUAngAo2mZE3uw2TFdzajHtkDaUqkwDQYJKoZIhvcNAQEL
   * BQAwNTEhMB8GA1UEAwwYRXhhbXBsZSBEb2N1bWVudGF0aW9uIENBMRAwDgYDVQQK
   * DAdFeGFtcGxlMB4XDTI2MTEwOTEwNDMwMFoXDTM2MTEwNjEwNDMwMFowNTEhMB8G
   * A1UEAwwYRXhhbXBsZSBEb2N1bWVudGF0aW9uIENBMRAwDgYDVQQKDAdFeGFtcGxl
   * MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA6QboIT4iLGkDjP2zqrQH
   * KlN05Xp3z/XN49XblFonqp3gnc25pPo+E/lwyNUcO3f8mqOd1lOQuPng+1ObmOsA
   * t1OhrpW/oW+OuFs0sWd154uV9Vuc+YaOX9Mho+Qr8Z2jH8Pycgz5reYQiDRCWtz3
   * L+f2MUM5kGfYQq3BVvvi1qggl5eP7wWSvyTEq46SJy8uCmCUsdVmXVlJnmS8sW5J
   * brQtzbQez8Of1xa9qZnjbeC7B8XRJkTcmnK0E/ldUMdxAEeq9wHgRuaQyIuFzGqP
   * md4BRfIrDhwbtI/vTFhIw1zfjo18nw8A4dAEHVbaRtI+ibSOxJSzZBjNy4qmjchI
   * JQIDAQABo1MwUTAdBgNVHQ4EFgQULK2QNZfuVGESi84fz1yr8g0kZEkwHwYDVR0j
   * BBgwFoAULK2QNZfuVGESi84fz1yr8g0kZEkwDwYDVR0TAQH/BAUwAwEB/zANBgkq
   * hkiG9w0BAQsFAAOCAQEAnht5RsasmZiOeknLWB+/T5uzLNOpy9n3E7Axj3dV/bp0
   * eG7tLeGgyFwIYZ17Hl9cpLOYuHBshG7TQUP2c+Ji3LWWY8IwGKgf8rNMWVMMNROm
   * 5IVfJc8wpAt2yY9brtZgxRX1xVVj+/GE9weXcswK4wJo0iXVQLqh6whq8g9NB2QO
   * sbJtEdXGdHnyZlhodox4ActdIKlQcfa3wagup/1uCU4Zrv1b2T7nep98nJGg2Tza
   * xGD1IVb97Zs9Z3yhzZBWYgsvk3BEf//MUPKd2gPSvETSIHBQH2kRKbIrBvCZxP1C
   * cPbbKj9sMRMi0u7g2eRkljl7Pqv2TqKU5UqVh4zWVQ==
   * -----END CERTIFICATE-----
   */
  caCertIdentifier?: string;
  /**
   * @remarks
   * The certificate ID.
   * 
   * @example
   * 6828169-cn-hangzhou
   */
  certIdentifier?: string;
  /**
   * @remarks
   * The unique ID of the gateway.
   * 
   * @example
   * gw-86575c0bc9f04ecfbacb92b8e392****
   */
  gatewayUniqueId?: string;
  /**
   * @remarks
   * Specifies whether to enable `Http2`. Valid values:
   * - `open`: enables `Http2`.
   * - `close`: disables `Http2`.
   * - `globalConfig`: uses the global configuration.
   * 
   * @example
   * close
   */
  http2?: string;
  /**
   * @remarks
   * Specifies whether to enable mTLS.
   */
  mtlsEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable HTTPS.
   * 
   * @example
   * true
   */
  mustHttps?: boolean;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * test.com
   */
  name?: string;
  /**
   * @remarks
   * The protocol type. Valid values:
   * - `HTTP`
   * - `HTTPS`
   * 
   * @example
   * HTTP
   */
  protocol?: string;
  /**
   * @remarks
   * The TLS cipher suite configuration.
   */
  tlsCipherSuitesConfigJSON?: AddGatewayDomainRequestTlsCipherSuitesConfigJSON;
  /**
   * @remarks
   * The maximum TLS version.
   * 
   * @example
   * TLS 1.3
   */
  tlsMax?: string;
  /**
   * @remarks
   * The minimum TLS version.
   * 
   * @example
   * TLS 1.0
   */
  tlsMin?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      caCertIdentifier: 'CaCertIdentifier',
      certIdentifier: 'CertIdentifier',
      gatewayUniqueId: 'GatewayUniqueId',
      http2: 'Http2',
      mtlsEnabled: 'MtlsEnabled',
      mustHttps: 'MustHttps',
      name: 'Name',
      protocol: 'Protocol',
      tlsCipherSuitesConfigJSON: 'TlsCipherSuitesConfigJSON',
      tlsMax: 'TlsMax',
      tlsMin: 'TlsMin',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      caCertIdentifier: 'string',
      certIdentifier: 'string',
      gatewayUniqueId: 'string',
      http2: 'string',
      mtlsEnabled: 'boolean',
      mustHttps: 'boolean',
      name: 'string',
      protocol: 'string',
      tlsCipherSuitesConfigJSON: AddGatewayDomainRequestTlsCipherSuitesConfigJSON,
      tlsMax: 'string',
      tlsMin: 'string',
    };
  }

  validate() {
    if(this.tlsCipherSuitesConfigJSON && typeof (this.tlsCipherSuitesConfigJSON as any).validate === 'function') {
      (this.tlsCipherSuitesConfigJSON as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

