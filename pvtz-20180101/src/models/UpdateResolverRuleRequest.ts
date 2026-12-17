// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateResolverRuleRequestForwardIp extends $dara.Model {
  /**
   * @remarks
   * The destination IP address for forwarding.
   * > IP addresses in the following ranges are reserved for the system and cannot be configured as IP addresses of the external DNS system:
   *  100.100.2.136-100.100.2.138
   *  100.100.2.116-100.100.2.118
   * 
   * @example
   * 172.16.XX.XX
   */
  ip?: string;
  /**
   * @remarks
   * The port number of the destination IP address for forwarding.
   * 
   * @example
   * 8080
   */
  port?: number;
  static names(): { [key: string]: string } {
    return {
      ip: 'Ip',
      port: 'Port',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ip: 'string',
      port: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateResolverRuleRequestPriorityForwardConfigs extends $dara.Model {
  /**
   * @remarks
   * The list of DNS over HTTPS (DoH) service addresses provided by Alibaba Cloud DNS.
   */
  alidnsServiceAddresses?: string[];
  /**
   * @remarks
   * The list of custom DoH service addresses.
   */
  customAddresses?: string[];
  /**
   * @remarks
   * The enabling status of the priority forwarding configuration. Valid values:
   * - enable: Enabled.
   * - disable: Disabled.
   * 
   * @example
   * enable
   */
  enableStatus?: string;
  /**
   * @remarks
   * The priority of the priority forwarding configuration.
   * 
   * @example
   * 1
   */
  priority?: number;
  /**
   * @remarks
   * The protocol used for priority forwarding.
   * 
   * @example
   * doh
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      alidnsServiceAddresses: 'AlidnsServiceAddresses',
      customAddresses: 'CustomAddresses',
      enableStatus: 'EnableStatus',
      priority: 'Priority',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alidnsServiceAddresses: { 'type': 'array', 'itemType': 'string' },
      customAddresses: { 'type': 'array', 'itemType': 'string' },
      enableStatus: 'string',
      priority: 'number',
      protocol: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alidnsServiceAddresses)) {
      $dara.Model.validateArray(this.alidnsServiceAddresses);
    }
    if(Array.isArray(this.customAddresses)) {
      $dara.Model.validateArray(this.customAddresses);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateResolverRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the endpoint.
   * 
   * @example
   * hr****
   */
  endpointId?: string;
  /**
   * @remarks
   * The list of IP addresses and ports of external DNS servers. These are the IP addresses and ports of the destination servers to which DNS query traffic is forwarded. You can specify up to six destination servers. Both private and public IP addresses are supported.
   * >If the specified external DNS server uses a public IP address and the ECS instances in the VPC of your outbound endpoint are not assigned public IP addresses, activate NAT Gateway and create and manage SNAT entries for the VPC NAT gateway.
   */
  forwardIp?: UpdateResolverRuleRequestForwardIp[];
  /**
   * @remarks
   * The language of the response. Valid values:
   * - zh: Chinese.
   * - en: English.
   * Default value: en.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The name of the forwarding rule.
   * 
   * @example
   * ForwardingRule-test
   */
  name?: string;
  /**
   * @remarks
   * The list of priority forwarding configurations.
   */
  priorityForwardConfigs?: UpdateResolverRuleRequestPriorityForwardConfigs[];
  /**
   * @remarks
   * The ID of the forwarding rule.
   * 
   * This parameter is required.
   * 
   * @example
   * hr****
   */
  ruleId?: string;
  static names(): { [key: string]: string } {
    return {
      endpointId: 'EndpointId',
      forwardIp: 'ForwardIp',
      lang: 'Lang',
      name: 'Name',
      priorityForwardConfigs: 'PriorityForwardConfigs',
      ruleId: 'RuleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endpointId: 'string',
      forwardIp: { 'type': 'array', 'itemType': UpdateResolverRuleRequestForwardIp },
      lang: 'string',
      name: 'string',
      priorityForwardConfigs: { 'type': 'array', 'itemType': UpdateResolverRuleRequestPriorityForwardConfigs },
      ruleId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.forwardIp)) {
      $dara.Model.validateArray(this.forwardIp);
    }
    if(Array.isArray(this.priorityForwardConfigs)) {
      $dara.Model.validateArray(this.priorityForwardConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

