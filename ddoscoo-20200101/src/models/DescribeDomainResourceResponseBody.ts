// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainResourceResponseBodyWebRulesProxyTypes extends $dara.Model {
  /**
   * @remarks
   * The ports used by the website to provide external services.
   */
  proxyPorts?: string[];
  /**
   * @remarks
   * The protocol type used by the website to provide external services. Valid values:
   * 
   * - **http**: HTTP.
   * - **https**: HTTPS.
   * - **websocket**: WebSocket.
   * - **websockets**: WebSockets.
   * 
   * @example
   * http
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

export class DescribeDomainResourceResponseBodyWebRules extends $dara.Model {
  /**
   * @remarks
   * The IP addresses in the blacklist for the domain name.
   */
  blackList?: string[];
  /**
   * @remarks
   * Indicates whether Frequency Control protection is enabled. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * true
   */
  ccEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether custom Frequency Control protection is enabled. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * true
   */
  ccRuleEnabled?: boolean;
  /**
   * @remarks
   * The mode of Frequency Control protection. Valid values:
   * 
   * - **default**: Normal mode.
   * - **gf_under_attack**: Emergency mode.
   * - **gf_sos_verify**: Strict mode.
   * - **gf_sos_enhance**: Super Strict mode.
   * 
   * @example
   * default
   */
  ccTemplate?: string;
  /**
   * @remarks
   * The name of the SSL certificate used by the domain name.
   * 
   * @example
   * 49944XX.pem
   */
  certName?: string;
  /**
   * @remarks
   * The CNAME record assigned by Anti-DDoS Pro or Anti-DDoS Premium to the domain name.
   * 
   * @example
   * 0ekb69x3j9wvXXXX.aliyunddosXXXX.com
   */
  cname?: string;
  /**
   * @remarks
   * The custom cipher suites.
   */
  customCiphers?: string[];
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * Indicates whether HTTP/2 is enabled. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * false
   */
  http2Enable?: boolean;
  /**
   * @remarks
   * Indicates whether HTTPS force redirect is enabled. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * false
   */
  http2HttpsEnable?: boolean;
  /**
   * @remarks
   * Indicates whether HTTP back-to-origin is enabled. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * false
   */
  https2HttpEnable?: boolean;
  /**
   * @remarks
   * The advanced HTTPS settings. These settings take effect only when the website protocol type supports HTTPS (the value of **ProxyType** includes **https**). The value is a JSON string that contains the following fields:
   * 
   * - **Http2https**: Integer type | Indicates whether HTTPS force redirect is enabled. Valid values: **0** (disabled) and **1** (enabled).
   * - **Https2http**: Integer type | Indicates whether HTTP back-to-origin is enabled. Valid values: **0** (disabled) and **1** (enabled).
   * - **Http2**: Integer type | Indicates whether HTTP/2 is enabled. Valid values: **0** (disabled) and **1** (enabled).
   * 
   * @example
   * {"Https2http":0,"Http2":0,"Http2https":0}
   */
  httpsExt?: string;
  /**
   * @remarks
   * The IDs of the Anti-DDoS Pro or Anti-DDoS Premium instances associated with the domain name.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * Indicates whether Online Certificate Status Protocol (OCSP) is enabled. Valid values:
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * false
   */
  ocspEnabled?: boolean;
  /**
   * @remarks
   * The type of the back-to-origin load balancing algorithm. Valid values:
   * 
   * - **ip_hash**: IP hash algorithm. This algorithm maps requests based on the source IP addresses and directs all requests from the same IP address to the same origin server.
   * - **rr**: Round-robin algorithm. This algorithm is used to allocate requests to different origin servers in turn.
   * - **least_time**: Least-time algorithm. This algorithm uses intelligent DNS resolution capability to ensure the shortest latency for service traffic across the entire link from the protection node to the origin server when you forward the traffic back.
   * 
   * @example
   * ip_hash
   */
  policyMode?: string;
  /**
   * @remarks
   * Indicates whether Anti-DDoS Pro or Anti-DDoS Premium forwards traffic for the website service. Valid values:
   * 
   * - **true**: Traffic is forwarded.
   * - **false**: Traffic forwarding is stopped.
   * 
   * @example
   * true
   */
  proxyEnabled?: boolean;
  /**
   * @remarks
   * The protocol and port configurations of the website.
   */
  proxyTypes?: DescribeDomainResourceResponseBodyWebRulesProxyTypes[];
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
   * Indicates whether the domain name is penalized for violations. Valid values:
   * 
   * - **true**: The domain name is penalized. You can check the **PunishReason** parameter for the specific reason.
   * - **false**: The domain name is not penalized.
   * 
   * @example
   * false
   */
  punishStatus?: boolean;
  /**
   * @remarks
   * The addresses of the origin servers.
   */
  realServers?: string[];
  /**
   * @remarks
   * The address type of the origin server. Valid values:
   * 
   * - **0**: IP address.
   * - **1**: domain name.
   * 
   * @example
   * 0
   */
  rsType?: number;
  /**
   * @remarks
   * Indicates whether TLS 1.3 is enabled. Valid values:
   * 
   * - **true**: enabled.
   * - **false**: disabled.
   * 
   * @example
   * false
   */
  ssl13Enabled?: boolean;
  /**
   * @remarks
   * The type of the cipher suite. Valid values:
   * 
   * - **default**: custom cipher suite.
   * - **all**: all cipher suites.
   * - **strong**: strong cipher suite.
   * - **improved**: enhanced cipher suite.
   * 
   * @example
   * default
   */
  sslCiphers?: string;
  /**
   * @remarks
   * The TLS version. Valid values:
   * 
   * - **tls1.0**: TLS 1.0 and later.
   * - **tls1.1**: TLS 1.1 and later.
   * - **tls1.2**: TLS 1.2 and later.
   * 
   * @example
   * tls1.0
   */
  sslProtocols?: string;
  /**
   * @remarks
   * The IP addresses in the whitelist for the domain name.
   */
  whiteList?: string[];
  static names(): { [key: string]: string } {
    return {
      blackList: 'BlackList',
      ccEnabled: 'CcEnabled',
      ccRuleEnabled: 'CcRuleEnabled',
      ccTemplate: 'CcTemplate',
      certName: 'CertName',
      cname: 'Cname',
      customCiphers: 'CustomCiphers',
      domain: 'Domain',
      http2Enable: 'Http2Enable',
      http2HttpsEnable: 'Http2HttpsEnable',
      https2HttpEnable: 'Https2HttpEnable',
      httpsExt: 'HttpsExt',
      instanceIds: 'InstanceIds',
      ocspEnabled: 'OcspEnabled',
      policyMode: 'PolicyMode',
      proxyEnabled: 'ProxyEnabled',
      proxyTypes: 'ProxyTypes',
      punishReason: 'PunishReason',
      punishStatus: 'PunishStatus',
      realServers: 'RealServers',
      rsType: 'RsType',
      ssl13Enabled: 'Ssl13Enabled',
      sslCiphers: 'SslCiphers',
      sslProtocols: 'SslProtocols',
      whiteList: 'WhiteList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blackList: { 'type': 'array', 'itemType': 'string' },
      ccEnabled: 'boolean',
      ccRuleEnabled: 'boolean',
      ccTemplate: 'string',
      certName: 'string',
      cname: 'string',
      customCiphers: { 'type': 'array', 'itemType': 'string' },
      domain: 'string',
      http2Enable: 'boolean',
      http2HttpsEnable: 'boolean',
      https2HttpEnable: 'boolean',
      httpsExt: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      ocspEnabled: 'boolean',
      policyMode: 'string',
      proxyEnabled: 'boolean',
      proxyTypes: { 'type': 'array', 'itemType': DescribeDomainResourceResponseBodyWebRulesProxyTypes },
      punishReason: 'number',
      punishStatus: 'boolean',
      realServers: { 'type': 'array', 'itemType': 'string' },
      rsType: 'number',
      ssl13Enabled: 'boolean',
      sslCiphers: 'string',
      sslProtocols: 'string',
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
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    if(Array.isArray(this.proxyTypes)) {
      $dara.Model.validateArray(this.proxyTypes);
    }
    if(Array.isArray(this.realServers)) {
      $dara.Model.validateArray(this.realServers);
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

export class DescribeDomainResourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 39499F01-19D9-4EA4-A0E9-C6014BA5CDBE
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
  webRules?: DescribeDomainResourceResponseBodyWebRules[];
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
      webRules: { 'type': 'array', 'itemType': DescribeDomainResourceResponseBodyWebRules },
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

