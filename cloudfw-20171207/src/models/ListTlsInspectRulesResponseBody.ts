// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTlsInspectRulesResponseBodyTlsInspectRulesAssociationFirewalls extends $dara.Model {
  /**
   * @remarks
   * The ID of the asset. The asset ID is empty for the Internet Border firewall.
   * 
   * @example
   * Empty
   */
  assetId?: string;
  /**
   * @remarks
   * The type of the Cloud Firewall. Valid values:
   * - **internet**: the Internet Border firewall.
   * 
   * @example
   * internet
   */
  firewallType?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'AssetId',
      firewallType: 'FirewallType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      firewallType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTlsInspectRulesResponseBodyTlsInspectRules extends $dara.Model {
  /**
   * @remarks
   * The AliUid of the Cloud Firewall account.
   * 
   * @example
   * 1575311******
   */
  aliUid?: number;
  /**
   * @remarks
   * The list of firewall instances associated with the policy.
   */
  associationFirewalls?: ListTlsInspectRulesResponseBodyTlsInspectRulesAssociationFirewalls[];
  /**
   * @remarks
   * The ID of the CA certificate.
   * 
   * @example
   * 4734D988-2312-117D-8856-5*****CAB9
   */
  caCertId?: string;
  /**
   * @remarks
   * The server certificate verification mode of the policy. Valid values: enable (enables verification) and disable (disables verification).
   * 
   * @example
   * enable
   */
  certVerifyMode?: string;
  /**
   * @remarks
   * The matching mode for the custom domain name list. Valid values: exclusion (excludes the domain names in the list and performs TLS offloading only for the remaining domain names) and inclusion (performs TLS offloading only for the domain names in the list). An empty list does not exclude any custom domain names in exclusion mode, and does not offload any domain names in inclusion mode.
   * 
   * @example
   * exclusion
   */
  domainMatchMode?: string;
  /**
   * @remarks
   * The list of custom domain names configured for the policy. The domain names are included or excluded based on DomainMatchMode. A maximum of 1,000 domain names can be configured. An empty list indicates that no custom domain names are configured.
   */
  domains?: string[];
  /**
   * @remarks
   * The handling method of the policy for TLS connections that use Encrypted Client Hello (ECH). Valid values:
   * - **block**: Blocks the connection.
   * - **bypass**: Allows the connection and skips TLS inspection.
   * When InspectMode is set to offload, only block is supported.
   * 
   * @example
   * block
   */
  echAction?: string;
  /**
   * @remarks
   * Specifies whether to add built-in domain names to the TLS offloading exclusion list. Valid values:
   * - **true**: Excludes built-in domain names.
   * - **false**: Does not automatically exclude built-in domain names.
   * This parameter takes effect only when DomainMatchMode is set to exclusion.
   */
  excludeBuiltInDomains?: boolean;
  /**
   * @remarks
   * The bypass validity period after a TLS handshake failure, in seconds. Valid values: 0 to 3153600000. When HandshakeFailPolicy is set to businessFirst, this value must be greater than 0.
   * 
   * @example
   * 3600
   */
  handshakeFailBypassTtl?: number;
  /**
   * @remarks
   * The handling method for TLS handshake failures of the policy. Valid values: securityFirst (prioritizes security and disconnects the session) and businessFirst (prioritizes business and skips TLS offloading for subsequent requests within the bypass validity period).
   * 
   * @example
   * businessFirst
   */
  handshakeFailPolicy?: string;
  /**
   * @remarks
   * The TLS inspection mode. Valid values:
   * - **offload**: TLS offload decryption inspection.
   * - **certOnly**: Certificate inspection only. Service traffic is not decrypted.
   * 
   * @example
   * offload
   */
  inspectMode?: string;
  /**
   * @remarks
   * The timestamp when the policy was modified.
   * 
   * @example
   * 17550***59
   */
  modifyTime?: number;
  /**
   * @remarks
   * The firewall product to which the TLS inspection policy belongs. Valid values: cfw (Cloud Firewall) and afw (Agent Firewall).
   * 
   * @example
   * cfw
   */
  product?: string;
  /**
   * @remarks
   * The verification mode for the consistency between the SNI and the server certificate of the policy. Valid values: disable (disables verification), enable (returns the SAN information in the certificate to the client when inconsistent), and strict (disconnects the session when inconsistent). The strict mode requires CertVerifyMode to be set to enable.
   * 
   * @example
   * strict
   */
  sniVerifyMode?: string;
  /**
   * @remarks
   * The list of source IP addresses for all TLS inspection scopes under the current policy.
   */
  source?: string[];
  /**
   * @remarks
   * The number of TLS inspection policy specifications consumed by the current policy. This value is the sum of the specifications consumed by each scope in the policy. The number of specifications consumed by a single scope = Number of source addresses (IP addresses) × Number of destination addresses (CIDR blocks) × Number of source port ranges × Number of destination port ranges.
   * 
   * @example
   * 1
   */
  spreadCnt?: number;
  /**
   * @remarks
   * The description of the TLS inspection policy.
   * 
   * @example
   * Description1
   */
  tlsInspectRuleDescription?: string;
  /**
   * @remarks
   * The ID of the TLS inspection policy.
   * 
   * @example
   * tir-ed0db721f9******b262
   */
  tlsInspectRuleId?: string;
  /**
   * @remarks
   * The Policy Name of the TLS inspection policy.
   * 
   * @example
   * Name1
   */
  tlsInspectRuleName?: string;
  /**
   * @remarks
   * The status of the policy. Valid values:
   * - **enabled**: Enabled.
   * - **disabled**: Disabled.
   * 
   * @example
   * enabled
   */
  tlsInspectRuleStatus?: string;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      associationFirewalls: 'AssociationFirewalls',
      caCertId: 'CaCertId',
      certVerifyMode: 'CertVerifyMode',
      domainMatchMode: 'DomainMatchMode',
      domains: 'Domains',
      echAction: 'EchAction',
      excludeBuiltInDomains: 'ExcludeBuiltInDomains',
      handshakeFailBypassTtl: 'HandshakeFailBypassTtl',
      handshakeFailPolicy: 'HandshakeFailPolicy',
      inspectMode: 'InspectMode',
      modifyTime: 'ModifyTime',
      product: 'Product',
      sniVerifyMode: 'SniVerifyMode',
      source: 'Source',
      spreadCnt: 'SpreadCnt',
      tlsInspectRuleDescription: 'TlsInspectRuleDescription',
      tlsInspectRuleId: 'TlsInspectRuleId',
      tlsInspectRuleName: 'TlsInspectRuleName',
      tlsInspectRuleStatus: 'TlsInspectRuleStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'number',
      associationFirewalls: { 'type': 'array', 'itemType': ListTlsInspectRulesResponseBodyTlsInspectRulesAssociationFirewalls },
      caCertId: 'string',
      certVerifyMode: 'string',
      domainMatchMode: 'string',
      domains: { 'type': 'array', 'itemType': 'string' },
      echAction: 'string',
      excludeBuiltInDomains: 'boolean',
      handshakeFailBypassTtl: 'number',
      handshakeFailPolicy: 'string',
      inspectMode: 'string',
      modifyTime: 'number',
      product: 'string',
      sniVerifyMode: 'string',
      source: { 'type': 'array', 'itemType': 'string' },
      spreadCnt: 'number',
      tlsInspectRuleDescription: 'string',
      tlsInspectRuleId: 'string',
      tlsInspectRuleName: 'string',
      tlsInspectRuleStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.associationFirewalls)) {
      $dara.Model.validateArray(this.associationFirewalls);
    }
    if(Array.isArray(this.domains)) {
      $dara.Model.validateArray(this.domains);
    }
    if(Array.isArray(this.source)) {
      $dara.Model.validateArray(this.source);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTlsInspectRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 850A84D6-0DE4-4797-A1E8-******EEB1
   */
  requestId?: string;
  /**
   * @remarks
   * The list of TLS inspection rules.
   */
  tlsInspectRules?: ListTlsInspectRulesResponseBodyTlsInspectRules[];
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      tlsInspectRules: 'TlsInspectRules',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      tlsInspectRules: { 'type': 'array', 'itemType': ListTlsInspectRulesResponseBodyTlsInspectRules },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tlsInspectRules)) {
      $dara.Model.validateArray(this.tlsInspectRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

