// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTlsInspectRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the CA certificate.
   * 
   * > You can call the ListTlsInspectCACertificates operation to query existing PCA certificates. If you do not have a PCA certificate, you can purchase one from Certificate Management Service.
   * 
   * @example
   * C3E91391-16CD-1BFC-A133-******D429
   */
  caCertId?: string;
  /**
   * @remarks
   * The verification mode for the server certificate. Valid values: enable (enables verification) and disable (disables verification). Default value: disable. If SniVerifyMode is set to strict, this parameter must be set to enable.
   * 
   * @example
   * enable
   */
  certVerifyMode?: string;
  /**
   * @remarks
   * The matching mode for Domains. Valid values: exclusion (excludes the domain names in the list and performs TLS offloading only for the remaining domain names) and inclusion (performs TLS offloading only for the domain names in the list). Default value: exclusion. An empty list does not exclude any custom domain names in exclusion mode and does not offload any domain names in inclusion mode. Built-in excluded domain names are controlled by ExcludeBuiltInDomains.
   * 
   * @example
   * exclusion
   */
  domainMatchMode?: string;
  /**
   * @remarks
   * The list of custom domain names for TLS inspection. The domain names are included or excluded based on DomainMatchMode. Default value: an empty list. You can specify up to 1,000 domain names. Exact duplicates are not allowed. Regular domain names, wildcard domain names prefixed with *., and a single * to match all domain names are supported.
   */
  domains?: string[];
  /**
   * @remarks
   * The action that the policy takes on TLS connections that use Encrypted Client Hello (ECH). Valid values:
   * 
   * - **block**: Blocks the connection (default).
   * - **bypass**: Allows the connection and skips TLS inspection.
   * 
   * When InspectMode is set to offload, the only valid value is block.
   * 
   * @example
   * block
   */
  echAction?: string;
  /**
   * @remarks
   * Specifies whether to add built-in domain names to the TLS offloading exclusion list. Valid values: true (excludes built-in domain names) and false (does not automatically exclude built-in domain names). Default value: true. This parameter takes effect only when DomainMatchMode is set to exclusion.
   */
  excludeBuiltInDomains?: boolean;
  /**
   * @remarks
   * The bypass validity period after a TLS handshake failure. Unit: seconds. Valid values: 0 to 3153600000. Default value: 0. If HandshakeFailPolicy is set to businessFirst, this value must be greater than 0.
   * 
   * @example
   * 3600
   */
  handshakeFailBypassTtl?: string;
  /**
   * @remarks
   * The processing policy after a TLS handshake failure. Valid values: securityFirst (prioritizes security and disconnects the session) and businessFirst (prioritizes business and does not perform TLS offloading for subsequent requests within the bypass validity period). Default value: securityFirst. If this parameter is set to businessFirst, HandshakeFailBypassTtl must be greater than 0.
   * 
   * @example
   * businessFirst
   */
  handshakeFailPolicy?: string;
  /**
   * @remarks
   * The TLS inspection pattern. Valid values: 
   * 
   * - **offload**: TLS uninstall and decryption inspection (default).
   * - **certOnly**: Inspects only certificates without decrypting service traffic.
   * 
   * @example
   * offload
   */
  inspectMode?: string;
  /**
   * @remarks
   * The consistency verification mode between the SNI and the server certificate. Valid values: disable (disables verification), enable (returns the SAN information in the certificate to the client when they are inconsistent), and strict (disconnects the session when they are inconsistent). Default value: disable. If this parameter is set to strict, CertVerifyMode must be set to enable.
   * 
   * @example
   * strict
   */
  sniVerifyMode?: string;
  /**
   * @remarks
   * The description of the policy. The description can be up to 256 bytes in length.
   * 
   * @example
   * Description1
   */
  tlsInspectRuleDescription?: string;
  /**
   * @remarks
   * Policy Name of the policy. Policy Name can be up to 256 bytes in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Policy1
   */
  tlsInspectRuleName?: string;
  static names(): { [key: string]: string } {
    return {
      caCertId: 'CaCertId',
      certVerifyMode: 'CertVerifyMode',
      domainMatchMode: 'DomainMatchMode',
      domains: 'Domains',
      echAction: 'EchAction',
      excludeBuiltInDomains: 'ExcludeBuiltInDomains',
      handshakeFailBypassTtl: 'HandshakeFailBypassTtl',
      handshakeFailPolicy: 'HandshakeFailPolicy',
      inspectMode: 'InspectMode',
      sniVerifyMode: 'SniVerifyMode',
      tlsInspectRuleDescription: 'TlsInspectRuleDescription',
      tlsInspectRuleName: 'TlsInspectRuleName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caCertId: 'string',
      certVerifyMode: 'string',
      domainMatchMode: 'string',
      domains: { 'type': 'array', 'itemType': 'string' },
      echAction: 'string',
      excludeBuiltInDomains: 'boolean',
      handshakeFailBypassTtl: 'string',
      handshakeFailPolicy: 'string',
      inspectMode: 'string',
      sniVerifyMode: 'string',
      tlsInspectRuleDescription: 'string',
      tlsInspectRuleName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domains)) {
      $dara.Model.validateArray(this.domains);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

