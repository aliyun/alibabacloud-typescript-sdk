// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebRulesResponseBodyWebRulesGmCert extends $dara.Model {
  /**
   * @remarks
   * The ID of the SM certificate.
   * 
   * @example
   * 725****
   */
  certId?: string;
  /**
   * @remarks
   * Specifies whether the SM authentication feature is enabled. Valid values:
   * 
   * - 0: Disabled.
   * - 1: Enabled.
   * 
   * @example
   * 1
   */
  gmEnable?: number;
  /**
   * @remarks
   * Specifies whether only SM clients are allowed to access the service. Valid values:
   * 
   * - 0: Disabled.
   * - 1: Enabled.
   * 
   * @example
   * 1
   */
  gmOnly?: number;
  static names(): { [key: string]: string } {
    return {
      certId: 'CertId',
      gmEnable: 'GmEnable',
      gmOnly: 'GmOnly',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certId: 'string',
      gmEnable: 'number',
      gmOnly: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebRulesResponseBodyWebRulesProxyTypes extends $dara.Model {
  /**
   * @remarks
   * The list of ports.
   */
  proxyPorts?: string[];
  /**
   * @remarks
   * The forwarding Protocol Type. Valid values:
   * - **http**: HTTP.
   * - **https**: HTTPS.
   * - **websocket**: WebSocket.
   * - **websockets**: WebSockets.
   * 
   * @example
   * https
   */
  proxyType?: string;
  static names(): { [key: string]: string } {
    return {
      proxyPorts: 'ProxyPorts',
      proxyType: 'ProxyType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      proxyPorts: { 'type': 'array', 'itemType': 'string' },
      proxyType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.proxyPorts)) {
      $dara.Model.validateArray(this.proxyPorts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebRulesResponseBodyWebRulesRealServers extends $dara.Model {
  /**
   * @remarks
   * The address of the origin server.
   * 
   * @example
   * 192.0.XX.XX
   */
  realServer?: string;
  /**
   * @remarks
   * The type of the origin server address. Valid values:
   * 
   * - **0**: The IP address of the origin server.
   * - **1**: The domain name of the origin server. This value is typically used in scenarios where other proxy services, such as WAF, are deployed between the origin server and Anti-DDoS Pro or Anti-DDoS Premium. It specifically refers to the redirect address of the proxy service, such as the CNAME address of WAF.
   * 
   * @example
   * 0
   */
  rsType?: number;
  static names(): { [key: string]: string } {
    return {
      realServer: 'RealServer',
      rsType: 'RsType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      realServer: 'string',
      rsType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebRulesResponseBodyWebRules extends $dara.Model {
  /**
   * @remarks
   * The IP blacklist for the domain name.
   */
  blackList?: string[];
  /**
   * @remarks
   * Specifies whether the Frequency Control (CC) protection feature is enabled. Valid values:
   * - **true**: The feature is enabled.
   * - **false**: The feature is disabled.
   * 
   * @example
   * true
   */
  ccEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether custom Frequency Control (CC) protection is enabled. Valid values:
   * - **true**: Custom Frequency Control (CC) protection is enabled.
   * - **false**: Custom Frequency Control (CC) protection is disabled.
   * 
   * @example
   * false
   */
  ccRuleEnabled?: boolean;
  /**
   * @remarks
   * The mode of the Frequency Control (CC) protection feature. Valid values:
   * - **default**: Normal mode.
   * - **gf_under_attack**: Emergency mode.
   * - **gf_sos_verify**: Strict mode.
   * - **gf_sos_enhance**: Super strict mode.
   * 
   * @example
   * default
   */
  ccTemplate?: string;
  /**
   * @remarks
   * The expiration timestamp of the associated certificate.
   * > This parameter is not used.
   * 
   * @example
   * 1765959120
   */
  certExpireTime?: number;
  /**
   * @remarks
   * The name of the certificate.
   * 
   * @example
   * testcert
   */
  certName?: string;
  /**
   * @remarks
   * The region of the certificate. Valid values:
   * - cn-hangzhou: the Chinese mainland. This is the default value.
   * - ap-southeast-1: outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  certRegion?: string;
  /**
   * @remarks
   * The CNAME address assigned by Anti-DDoS Pro or Anti-DDoS Premium to the domain name of the website.
   * 
   * @example
   * kzmk7b8tt351****.aliyunddos1014****
   */
  cname?: string;
  /**
   * @remarks
   * The list of custom cipher suites.
   */
  customCiphers?: string[];
  /**
   * @remarks
   * The domain name of the website.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * The configurations related to the ShangMi (SM) algorithm.
   */
  gmCert?: DescribeWebRulesResponseBodyWebRulesGmCert;
  /**
   * @remarks
   * Specifies whether HTTP/2 is supported. Valid values:
   * - **true**: HTTP/2 is supported.
   * - **false**: HTTP/2 is not supported.
   * 
   * @example
   * true
   */
  http2Enable?: boolean;
  /**
   * @remarks
   * Specifies whether the forcible redirect from HTTP to HTTPS feature is enabled. Valid values:
   * 
   * - **true**: The feature is enabled.
   * - **false**: The feature is disabled.
   * 
   * @example
   * true
   */
  http2HttpsEnable?: boolean;
  /**
   * @remarks
   * Specifies whether the back-to-origin over HTTP feature is enabled. Valid values:
   * 
   * - **true**: The feature is enabled.
   * - **false**: The feature is disabled.
   * 
   * @example
   * true
   */
  https2HttpEnable?: boolean;
  /**
   * @remarks
   * Specifies whether the Online Certificate Status Protocol (OCSP) feature is enabled. Valid values:
   * - **true**: The feature is enabled.
   * - **false**: The feature is disabled.
   * 
   * @example
   * false
   */
  ocspEnabled?: boolean;
  /**
   * @remarks
   * **[Deprecated]** For more information, see the DescribeL7RsPolicy operation.
   * 
   * @example
   * ip_hash
   */
  policyMode?: string;
  /**
   * @remarks
   * Specifies whether website forwarding is enabled. Valid values:
   * 
   * - **true**: Website forwarding is enabled.
   * - **false**: Website forwarding is disabled.
   * 
   * @example
   * true
   */
  proxyEnabled?: boolean;
  /**
   * @remarks
   * The forwarding protocol and port configurations.
   */
  proxyTypes?: DescribeWebRulesResponseBodyWebRulesProxyTypes[];
  /**
   * @remarks
   * The reason why the domain name is penalized for violations. Valid values:
   * - **1**: The domain name does not have an ICP filing.
   * - **2**: The business operated by the domain name does not meet regulatory requirements.
   * 
   * If both reasons **1** and **2** apply, this parameter returns **2**.
   * 
   * @example
   * 1
   */
  punishReason?: number;
  /**
   * @remarks
   * Specifies whether the domain name is penalized for violations. Valid values:
   * 
   * - **true**: The domain name is penalized for violations. You can check the **PunishReason** parameter for the specific reason.
   * - **false**: The domain name is not penalized for violations.
   * 
   * @example
   * true
   */
  punishStatus?: boolean;
  /**
   * @remarks
   * The address information of the origin server.
   */
  realServers?: DescribeWebRulesResponseBodyWebRulesRealServers[];
  /**
   * @remarks
   * Specifies whether TLS 1.3 is supported. Valid values:
   * - **true**: TLS 1.3 is supported.
   * - **false**: TLS 1.3 is not supported.
   * 
   * @example
   * false
   */
  ssl13Enabled?: boolean;
  /**
   * @remarks
   * The type of cipher suite. Valid values:
   * 
   * - **default**: Custom cipher suite.
   * - **all**: All cipher suites, including strong and weak cipher suites.
   * - **strong**: Strong cipher suites.
   * 
   * @example
   * default
   */
  sslCiphers?: string;
  /**
   * @remarks
   * The supported TLS versions. Valid values:
   * 
   * - **tls1.0**: TLS 1.0 and later versions.
   * - **tls1.1**: TLS 1.1 and later versions.
   * - **tls1.2**: TLS 1.2 and later versions.
   * 
   * @example
   * tls1.1
   */
  sslProtocols?: string;
  /**
   * @remarks
   * The list of cipher suites used for TLS 1.3.
   */
  tls13CustomCiphers?: string[];
  /**
   * @remarks
   * The name of the certificate uploaded by the user to SSL Certificates Service.
   * 
   * @example
   * test
   */
  userCertName?: string;
  /**
   * @remarks
   * Specifies whether WAF protection is enabled for the domain name. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  wafProtectionEnable?: boolean;
  /**
   * @remarks
   * The IP address whitelist for the domain name.
   */
  whiteList?: string[];
  static names(): { [key: string]: string } {
    return {
      blackList: 'BlackList',
      ccEnabled: 'CcEnabled',
      ccRuleEnabled: 'CcRuleEnabled',
      ccTemplate: 'CcTemplate',
      certExpireTime: 'CertExpireTime',
      certName: 'CertName',
      certRegion: 'CertRegion',
      cname: 'Cname',
      customCiphers: 'CustomCiphers',
      domain: 'Domain',
      gmCert: 'GmCert',
      http2Enable: 'Http2Enable',
      http2HttpsEnable: 'Http2HttpsEnable',
      https2HttpEnable: 'Https2HttpEnable',
      ocspEnabled: 'OcspEnabled',
      policyMode: 'PolicyMode',
      proxyEnabled: 'ProxyEnabled',
      proxyTypes: 'ProxyTypes',
      punishReason: 'PunishReason',
      punishStatus: 'PunishStatus',
      realServers: 'RealServers',
      ssl13Enabled: 'Ssl13Enabled',
      sslCiphers: 'SslCiphers',
      sslProtocols: 'SslProtocols',
      tls13CustomCiphers: 'Tls13CustomCiphers',
      userCertName: 'UserCertName',
      wafProtectionEnable: 'WafProtectionEnable',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blackList: { 'type': 'array', 'itemType': 'string' },
      ccEnabled: 'boolean',
      ccRuleEnabled: 'boolean',
      ccTemplate: 'string',
      certExpireTime: 'number',
      certName: 'string',
      certRegion: 'string',
      cname: 'string',
      customCiphers: { 'type': 'array', 'itemType': 'string' },
      domain: 'string',
      gmCert: DescribeWebRulesResponseBodyWebRulesGmCert,
      http2Enable: 'boolean',
      http2HttpsEnable: 'boolean',
      https2HttpEnable: 'boolean',
      ocspEnabled: 'boolean',
      policyMode: 'string',
      proxyEnabled: 'boolean',
      proxyTypes: { 'type': 'array', 'itemType': DescribeWebRulesResponseBodyWebRulesProxyTypes },
      punishReason: 'number',
      punishStatus: 'boolean',
      realServers: { 'type': 'array', 'itemType': DescribeWebRulesResponseBodyWebRulesRealServers },
      ssl13Enabled: 'boolean',
      sslCiphers: 'string',
      sslProtocols: 'string',
      tls13CustomCiphers: { 'type': 'array', 'itemType': 'string' },
      userCertName: 'string',
      wafProtectionEnable: 'boolean',
      whiteList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.blackList)) {
      $dara.Model.validateArray(this.blackList);
    }
    if(Array.isArray(this.customCiphers)) {
      $dara.Model.validateArray(this.customCiphers);
    }
    if(this.gmCert && typeof (this.gmCert as any).validate === 'function') {
      (this.gmCert as any).validate();
    }
    if(Array.isArray(this.proxyTypes)) {
      $dara.Model.validateArray(this.proxyTypes);
    }
    if(Array.isArray(this.realServers)) {
      $dara.Model.validateArray(this.realServers);
    }
    if(Array.isArray(this.tls13CustomCiphers)) {
      $dara.Model.validateArray(this.tls13CustomCiphers);
    }
    if(Array.isArray(this.whiteList)) {
      $dara.Model.validateArray(this.whiteList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWebRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 0F5B72DD-96F4-423A-B12B-A5151DD746B8
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of forwarding rules for website services returned.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The configurations of the forwarding rules for website services.
   */
  webRules?: DescribeWebRulesResponseBodyWebRules[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      webRules: 'WebRules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      totalCount: 'number',
      webRules: { 'type': 'array', 'itemType': DescribeWebRulesResponseBodyWebRules },
    };
  }

  validate() {
    if(Array.isArray(this.webRules)) {
      $dara.Model.validateArray(this.webRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

