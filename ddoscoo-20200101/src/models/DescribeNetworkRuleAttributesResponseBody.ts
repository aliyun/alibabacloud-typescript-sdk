// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigCcSblack extends $dara.Model {
  /**
   * @remarks
   * The number of times the source connection exceeds the limit. The value is fixed at **5**, which indicates that if the source connection exceeds the limit 5 times within the check interval, the source IP address is added to the blacklist.
   * 
   * @example
   * 5
   */
  cnt?: number;
  /**
   * @remarks
   * The check interval. The value is fixed at **60**. Unit: seconds.
   * 
   * @example
   * 60
   */
  during?: number;
  /**
   * @remarks
   * The validity period of the blacklist entry. Valid values: **60** to **604800**. Unit: seconds.
   * 
   * @example
   * 600
   */
  expires?: number;
  /**
   * @remarks
   * The type of the source IP address blacklist configuration. Valid values:
   * - **1**: IP blacklist for the maximum number of new connections from a source IP address.
   * - **2**: IP blacklist for the maximum number of concurrent connections from a source IP address.
   * - **3**: IP blacklist for source PPS rate limiting.
   * - **4**: IP blacklist for source bandwidth throttling.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      cnt: 'Cnt',
      during: 'During',
      expires: 'Expires',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cnt: 'number',
      during: 'number',
      expires: 'number',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigCc extends $dara.Model {
  /**
   * @remarks
   * The policy for adding a source IP address to the blacklist when the source connection exceeds the limit multiple times.
   */
  sblack?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigCcSblack[];
  static names(): { [key: string]: string } {
    return {
      sblack: 'Sblack',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sblack: { 'type': 'array', 'itemType': DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigCcSblack },
    };
  }

  validate() {
    if(Array.isArray(this.sblack)) {
      $dara.Model.validateArray(this.sblack);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigPayloadLen extends $dara.Model {
  /**
   * @remarks
   * The maximum packet length. Valid values: **0** to **6000**. Unit: bytes.
   * 
   * @example
   * 6000
   */
  max?: number;
  /**
   * @remarks
   * The minimum packet length. Valid values: **0** to **6000**. Unit: bytes.
   * 
   * @example
   * 0
   */
  min?: number;
  static names(): { [key: string]: string } {
    return {
      max: 'Max',
      min: 'Min',
    };
  }

  static types(): { [key: string]: any } {
    return {
      max: 'number',
      min: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigSla extends $dara.Model {
  /**
   * @remarks
   * The maximum number of new connections to a destination IP address. Valid values: **100** to **100000**.
   * 
   * @example
   * 100000
   */
  cps?: number;
  /**
   * @remarks
   * The status of the maximum number of new connections to a destination IP address. Valid values:
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  cpsEnable?: number;
  /**
   * @remarks
   * The maximum number of concurrent connections to a destination IP address. Valid values: **1000** to **1000000**.
   * 
   * @example
   * 1000000
   */
  maxconn?: number;
  /**
   * @remarks
   * The status of the maximum number of concurrent connections to a destination IP address. Valid values:
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 0
   */
  maxconnEnable?: number;
  static names(): { [key: string]: string } {
    return {
      cps: 'Cps',
      cpsEnable: 'CpsEnable',
      maxconn: 'Maxconn',
      maxconnEnable: 'MaxconnEnable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cps: 'number',
      cpsEnable: 'number',
      maxconn: 'number',
      maxconnEnable: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigSlimit extends $dara.Model {
  /**
   * @remarks
   * The source bandwidth throttling value. Valid values: **1024** to **268435456**. Unit: Byte/s. Default value: **0**, which indicates that source bandwidth throttling is disabled.
   * 
   * @example
   * 0
   */
  bps?: number;
  /**
   * @remarks
   * The maximum number of new connections from a source IP address. Valid values: **1** to **500000**.
   * 
   * @example
   * 0
   */
  cps?: number;
  /**
   * @remarks
   * The status of the maximum number of new connections from a source IP address. Valid values:
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 0
   */
  cpsEnable?: number;
  /**
   * @remarks
   * The mode of the maximum number of new connections from a source IP address. Valid values:
   * - **1**: manual.
   * - **2**: automatic.
   * 
   * @example
   * 1
   */
  cpsMode?: number;
  /**
   * @remarks
   * The maximum number of concurrent connections from a source IP address. Valid values: **1** to **500000**.
   * 
   * @example
   * 0
   */
  maxconn?: number;
  /**
   * @remarks
   * The status of the maximum number of concurrent connections from a source IP address. Valid values:
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 0
   */
  maxconnEnable?: number;
  /**
   * @remarks
   * The source packets per second (PPS) rate limit. Valid values: **1** to **100000**. Unit: Packet/s. Default value: **0**, which indicates that source PPS rate limiting is disabled.
   * 
   * @example
   * 0
   */
  pps?: number;
  static names(): { [key: string]: string } {
    return {
      bps: 'Bps',
      cps: 'Cps',
      cpsEnable: 'CpsEnable',
      cpsMode: 'CpsMode',
      maxconn: 'Maxconn',
      maxconnEnable: 'MaxconnEnable',
      pps: 'Pps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bps: 'number',
      cps: 'number',
      cpsEnable: 'number',
      cpsMode: 'number',
      maxconn: 'number',
      maxconnEnable: 'number',
      pps: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfig extends $dara.Model {
  /**
   * @remarks
   * The policy for controlling sources that frequently exceed connection limits.
   */
  cc?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigCc;
  /**
   * @remarks
   * The status of the Empty Connection filter. Valid values:
   * - **on**: enabled.
   * - **off**: disabled.
   * 
   * @example
   * off
   */
  nodataConn?: string;
  /**
   * @remarks
   * The Packet Length Limit configuration.
   */
  payloadLen?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigPayloadLen;
  /**
   * @remarks
   * The timeout period of session persistence. Valid values: **30** to **3600**. Unit: seconds. Default value: **0**, which indicates that session persistence is disabled.
   * 
   * @example
   * 0
   */
  persistenceTimeout?: number;
  /**
   * @remarks
   * The Speed Limit for Destination configuration.
   */
  sla?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigSla;
  /**
   * @remarks
   * The source rate limiting configuration.
   */
  slimit?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigSlimit;
  /**
   * @remarks
   * The status of the False Source filter. Valid values:
   * - **on**: enabled.
   * - **off**: disabled.
   * 
   * @example
   * off
   */
  synproxy?: string;
  static names(): { [key: string]: string } {
    return {
      cc: 'Cc',
      nodataConn: 'NodataConn',
      payloadLen: 'PayloadLen',
      persistenceTimeout: 'PersistenceTimeout',
      sla: 'Sla',
      slimit: 'Slimit',
      synproxy: 'Synproxy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cc: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigCc,
      nodataConn: 'string',
      payloadLen: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigPayloadLen,
      persistenceTimeout: 'number',
      sla: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigSla,
      slimit: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfigSlimit,
      synproxy: 'string',
    };
  }

  validate() {
    if(this.cc && typeof (this.cc as any).validate === 'function') {
      (this.cc as any).validate();
    }
    if(this.payloadLen && typeof (this.payloadLen as any).validate === 'function') {
      (this.payloadLen as any).validate();
    }
    if(this.sla && typeof (this.sla as any).validate === 'function') {
      (this.sla as any).validate();
    }
    if(this.slimit && typeof (this.slimit as any).validate === 'function') {
      (this.slimit as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributes extends $dara.Model {
  /**
   * @remarks
   * The protection settings of the port forwarding rules.
   */
  config?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfig;
  /**
   * @remarks
   * The forwarding port.
   * 
   * @example
   * 8080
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
   * The forwarding protocol. Valid values:
   * - **tcp**
   * - **udp**
   * 
   * @example
   * tcp
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      frontendPort: 'FrontendPort',
      instanceId: 'InstanceId',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributesConfig,
      frontendPort: 'number',
      instanceId: 'string',
      protocol: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNetworkRuleAttributesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The protection settings of port forwarding rules for non-website services, including session persistence and DDoS mitigation policies.
   */
  networkRuleAttributes?: DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributes[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * F9F2F77D-307C-4F15-8D02-AB5957EEBF97
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      networkRuleAttributes: 'NetworkRuleAttributes',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      networkRuleAttributes: { 'type': 'array', 'itemType': DescribeNetworkRuleAttributesResponseBodyNetworkRuleAttributes },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.networkRuleAttributes)) {
      $dara.Model.validateArray(this.networkRuleAttributes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

