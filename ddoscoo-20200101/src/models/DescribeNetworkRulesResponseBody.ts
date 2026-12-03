// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNetworkRulesResponseBodyNetworkRules extends $dara.Model {
  /**
   * @remarks
   * The origin server port.
   * 
   * @example
   * 80
   */
  backendPort?: number;
  /**
   * @remarks
   * The redirection port.
   * 
   * @example
   * 80
   */
  frontendPort?: number;
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  /**
   * @remarks
   * The IP forwarding mode. Valid values:
   * 
   * - **v6tov4**: The IP versions of the origin server and the client are the same. Requests from IPv4 clients are forwarded to IPv4 origin servers, and requests from IPv6 clients are forwarded to IPv6 origin servers.
   * - **fnat**: Requests from IPv6 clients are forwarded to IPv4 origin servers.
   * 
   * @example
   * fnat
   */
  ipMode?: string;
  /**
   * @remarks
   * Specifies whether automatic creation is enabled. Valid values:
   * - **true**: yes
   * - **false**: no
   * 
   * @example
   * true
   */
  isAutoCreate?: boolean;
  /**
   * @remarks
   * The switch for the payload policy module. Valid values:
   * 
   * - 1: enabled
   * - 0: disabled
   * 
   * @example
   * 1
   */
  payloadRuleEnable?: number;
  /**
   * @remarks
   * The forwarding protocol. Valid values:
   * - **tcp**
   * - **udp**
   * 
   * @example
   * tcp
   */
  protocol?: string;
  /**
   * @remarks
   * The traffic redirection switch. Valid values:
   * 
   * - 0: enabled
   * - 1: disabled
   * 
   * @example
   * 0
   */
  proxyEnable?: number;
  /**
   * @remarks
   * The traffic redirection status. Valid values:
   * 
   * - on: effective
   * - off: ineffective
   * 
   * @example
   * on
   */
  proxyStatus?: string;
  /**
   * @remarks
   * The IP addresses of the origin servers.
   */
  realServers?: string[];
  /**
   * @remarks
   * The remarks for the port forwarding rule.
   * 
   * @example
   * Test
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      backendPort: 'BackendPort',
      frontendPort: 'FrontendPort',
      instanceId: 'InstanceId',
      ipMode: 'IpMode',
      isAutoCreate: 'IsAutoCreate',
      payloadRuleEnable: 'PayloadRuleEnable',
      protocol: 'Protocol',
      proxyEnable: 'ProxyEnable',
      proxyStatus: 'ProxyStatus',
      realServers: 'RealServers',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backendPort: 'number',
      frontendPort: 'number',
      instanceId: 'string',
      ipMode: 'string',
      isAutoCreate: 'boolean',
      payloadRuleEnable: 'number',
      protocol: 'string',
      proxyEnable: 'number',
      proxyStatus: 'string',
      realServers: { 'type': 'array', 'itemType': 'string' },
      remark: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.realServers)) {
      $dara.Model.validateArray(this.realServers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The port forwarding rules.
   */
  networkRules?: DescribeNetworkRulesResponseBodyNetworkRules[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 8597F235-FA5E-4FC7-BAD9-E4C0B01BC771
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of port forwarding rules.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      networkRules: 'NetworkRules',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkRules: { 'type': 'array', 'itemType': DescribeNetworkRulesResponseBodyNetworkRules },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.networkRules)) {
      $dara.Model.validateArray(this.networkRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

