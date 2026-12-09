// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFirewallPolicyRequestFirewallRules extends $dara.Model {
  /**
   * @remarks
   * The description of the rule.
   * 
   * @example
   * Rule1
   */
  description?: string;
  /**
   * @remarks
   * The network layer or transport layer protocol.
   * 
   * @example
   * TCP
   */
  ipProtocol?: string;
  /**
   * @remarks
   * The port range.
   * 
   * @example
   * 22/22
   */
  portRange?: string;
  /**
   * @remarks
   * The source CIDR block.
   * 
   * @example
   * 10.0.0.0/8
   */
  sourceCidrIp?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      ipProtocol: 'IpProtocol',
      portRange: 'PortRange',
      sourceCidrIp: 'SourceCidrIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      ipProtocol: 'string',
      portRange: 'string',
      sourceCidrIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateFirewallPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the firewall policy.
   * 
   * @example
   * firewall1
   */
  description?: string;
  /**
   * @remarks
   * The array of firewall rules.
   */
  firewallRules?: CreateFirewallPolicyRequestFirewallRules[];
  /**
   * @remarks
   * The firewall Policy Name.
   * 
   * @example
   * firewall1
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      firewallRules: 'FirewallRules',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      firewallRules: { 'type': 'array', 'itemType': CreateFirewallPolicyRequestFirewallRules },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.firewallRules)) {
      $dara.Model.validateArray(this.firewallRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

