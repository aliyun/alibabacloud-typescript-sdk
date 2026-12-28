// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTlsInspectRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the CA certificate.
   * 
   * > You can call the ListTlsInspectCACertificates operation to query existing CA certificates.
   * 
   * @example
   * C3E91391-16CD-1BFC-A133-******D429
   */
  caCertId?: string;
  /**
   * @remarks
   * The server certificate verification mode. Valid values: enable (enables verification) and disable (disables verification). If this parameter is not specified, the original value is retained. If an empty string is explicitly passed, the value is reset to disable. If SniVerifyMode is set to strict, this parameter must be set to enable.
   * 
   * @example
   * enable
   */
  certVerifyMode?: string;
  /**
   * @remarks
   * Specifies whether to clear the custom domain name list. Valid values: true (clears the list) and false (does not actively clear the list, and updates the list based on the Domains parameter). Default value: false. If this parameter is set to true, a non-empty Domains list must not be passed at the same time. This parameter does not modify DomainMatchMode or the built-in domain name exclusion settings.
   */
  clearDomains?: boolean;
  /**
   * @remarks
   * The matching mode for Domains. Valid values: exclusion (excludes the domain names in the list and performs TLS offloading only for the remaining domain names) and inclusion (performs TLS offloading only for the domain names in the list). If this parameter is not specified, the original value is retained. If an empty string is explicitly passed, the value is reset to exclusion. An empty list does not exclude any custom domain names in exclusion mode, and does not offload any domain names in inclusion mode.
   * 
   * @example
   * exclusion
   */
  domainMatchMode?: string;
  /**
   * @remarks
   * The list of custom domain names for TLS inspection. The domain names are included or excluded based on DomainMatchMode. If this parameter is not specified, the original list is retained. If an empty list is passed, the list is cleared. A maximum of 1,000 domain names are supported, and exact duplicates are not allowed. If ClearDomains is set to true, a non-empty list must not be passed.
   */
  domains?: string[];
  /**
   * @remarks
   * The processing method of the policy for TLS connections that use Encrypted Client Hello (ECH). Valid values:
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
   * Specifies whether to add built-in domain names to the TLS offloading exclusion list. Valid values: true (excludes built-in domain names) and false (does not automatically exclude built-in domain names). If this parameter is not specified, the original value is retained. This parameter takes effect only when DomainMatchMode is set to exclusion.
   */
  excludeBuiltInDomains?: boolean;
  /**
   * @remarks
   * The bypass validity period after a TLS handshake failure, in seconds. Valid values: 0 to 3153600000. If this parameter is not specified, the original value is retained. If an empty string is explicitly passed, the value is processed as 0. If HandshakeFailPolicy is set to businessFirst, this value must be greater than 0.
   * 
   * @example
   * 3600
   */
  handshakeFailBypassTtl?: string;
  /**
   * @remarks
   * The processing policy after a TLS handshake failure. Valid values: securityFirst (prioritizes security and disconnects the session) and businessFirst (prioritizes business and does not perform TLS offloading for subsequent requests within the bypass validity period). If this parameter is not specified, the original value is retained. If an empty string is explicitly passed, the value is reset to securityFirst. If this parameter is set to businessFirst, HandshakeFailBypassTtl must be greater than 0.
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
   * - **certOnly**: Inspects only the certificate and does not decrypt service traffic.
   * 
   * @example
   * offload
   */
  inspectMode?: string;
  /**
   * @remarks
   * The consistency verification mode between the Server Name Indication (SNI) and the server certificate. Valid values: disable (disables verification), enable (returns the Subject Alternative Name (SAN) information in the certificate to the client if they are inconsistent), and strict (disconnects the session if they are inconsistent). If this parameter is not specified, the original value is retained. If an empty string is explicitly passed, the value is reset to disable. If this parameter is set to strict, CertVerifyMode must be set to enable.
   * 
   * @example
   * strict
   */
  sniVerifyMode?: string;
  /**
   * @remarks
   * The description of the policy. The maximum length is 256 bytes.
   * 
   * @example
   * Description1
   */
  tlsInspectRuleDescription?: string;
  /**
   * @remarks
   * The ID of the TLS inspection policy.
   * 
   * > You can call the ListTlsInspectRules operation to query TLS inspection policies.
   * 
   * This parameter is required.
   * 
   * @example
   * tir-ed0db721f*****ab262
   */
  tlsInspectRuleId?: string;
  /**
   * @remarks
   * The Policy Name. The maximum length is 256 bytes.
   * 
   * @example
   * Name1
   */
  tlsInspectRuleName?: string;
  /**
   * @remarks
   * The status of the policy. Valid values:
   * 
   * - **enabled**: Enabled.
   * - **disabled**: Disabled.
   * 
   * @example
   * enabled
   */
  tlsInspectRuleStatus?: string;
  static names(): { [key: string]: string } {
    return {
      caCertId: 'CaCertId',
      certVerifyMode: 'CertVerifyMode',
      clearDomains: 'ClearDomains',
      domainMatchMode: 'DomainMatchMode',
      domains: 'Domains',
      echAction: 'EchAction',
      excludeBuiltInDomains: 'ExcludeBuiltInDomains',
      handshakeFailBypassTtl: 'HandshakeFailBypassTtl',
      handshakeFailPolicy: 'HandshakeFailPolicy',
      inspectMode: 'InspectMode',
      sniVerifyMode: 'SniVerifyMode',
      tlsInspectRuleDescription: 'TlsInspectRuleDescription',
      tlsInspectRuleId: 'TlsInspectRuleId',
      tlsInspectRuleName: 'TlsInspectRuleName',
      tlsInspectRuleStatus: 'TlsInspectRuleStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      caCertId: 'string',
      certVerifyMode: 'string',
      clearDomains: 'boolean',
      domainMatchMode: 'string',
      domains: { 'type': 'array', 'itemType': 'string' },
      echAction: 'string',
      excludeBuiltInDomains: 'boolean',
      handshakeFailBypassTtl: 'string',
      handshakeFailPolicy: 'string',
      inspectMode: 'string',
      sniVerifyMode: 'string',
      tlsInspectRuleDescription: 'string',
      tlsInspectRuleId: 'string',
      tlsInspectRuleName: 'string',
      tlsInspectRuleStatus: 'string',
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

