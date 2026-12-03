// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHttpsBasicConfigurationRequest extends $dara.Model {
  /**
   * @remarks
   * The custom cipher suite, which specifies the encryption algorithm used when CiphersuiteGroup is set to custom.
   * 
   * @example
   * TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
   */
  ciphersuite?: string;
  /**
   * @remarks
   * The cipher suite group. Default value: all. Valid values:
   * - all: all cipher suites
   * - strict: strong cipher suites
   * - custom: custom cipher suites
   * 
   * @example
   * all
   */
  ciphersuiteGroup?: string;
  /**
   * @remarks
   * Specifies whether to enable HTTP/2. Default value: on. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  http2?: string;
  /**
   * @remarks
   * Specifies whether to enable HTTP/3. Default value: on. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  http3?: string;
  /**
   * @remarks
   * Specifies whether to enable HTTPS. Default value: on. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  https?: string;
  /**
   * @remarks
   * Specifies whether to enable OCSP stapling. Default value: off. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  ocspStapling?: string;
  /**
   * @remarks
   * The content of the rule, which uses a conditional expression to match user requests. You do not need to specify this parameter when you add a global configuration. This parameter applies to two scenarios:
   * - Match all incoming requests: Set the value to true.
   * - Match specific requests: Set the value to a custom expression, such as (http.host eq "video.example.com").
   * 
   * @example
   * (http.host eq \"video.example.com\")
   */
  rule?: string;
  /**
   * @remarks
   * Specifies whether to enable the rule. You do not need to specify this parameter when you add a global configuration. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  ruleEnable?: string;
  /**
   * @remarks
   * The name of the rule. You do not need to specify this parameter when you add a global configuration.
   * 
   * > When you create a rule configuration, you must provide the RuleName, Rule, and RuleEnable parameters at the same time. You do not need to provide these three parameters when you create a global configuration. If the configuration parameters are incomplete, such as providing only SiteId, the operation returns InvalidParameter.Configs.
   * 
   * @example
   * rule_example
   */
  ruleName?: string;
  /**
   * @remarks
   * The execution sequence of the rule. A smaller value indicates a higher priority.
   * 
   * @example
   * 1
   */
  sequence?: number;
  /**
   * @remarks
   * The site ID. You can obtain the ID by calling the [ListSites](~~ListSites~~) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 5407498413****
   */
  siteId?: number;
  /**
   * @remarks
   * Specifies whether to enable TLS 1.0. Default value: off. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  tls10?: string;
  /**
   * @remarks
   * Specifies whether to enable TLS 1.1. Default value: on. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  tls11?: string;
  /**
   * @remarks
   * Specifies whether to enable TLS 1.2. Default value: on. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  tls12?: string;
  /**
   * @remarks
   * Specifies whether to enable TLS 1.3. Default value: on. Valid values:
   * - on: enabled
   * - off: disabled
   * 
   * @example
   * on
   */
  tls13?: string;
  static names(): { [key: string]: string } {
    return {
      ciphersuite: 'Ciphersuite',
      ciphersuiteGroup: 'CiphersuiteGroup',
      http2: 'Http2',
      http3: 'Http3',
      https: 'Https',
      ocspStapling: 'OcspStapling',
      rule: 'Rule',
      ruleEnable: 'RuleEnable',
      ruleName: 'RuleName',
      sequence: 'Sequence',
      siteId: 'SiteId',
      tls10: 'Tls10',
      tls11: 'Tls11',
      tls12: 'Tls12',
      tls13: 'Tls13',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ciphersuite: 'string',
      ciphersuiteGroup: 'string',
      http2: 'string',
      http3: 'string',
      https: 'string',
      ocspStapling: 'string',
      rule: 'string',
      ruleEnable: 'string',
      ruleName: 'string',
      sequence: 'number',
      siteId: 'number',
      tls10: 'string',
      tls11: 'string',
      tls12: 'string',
      tls13: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

