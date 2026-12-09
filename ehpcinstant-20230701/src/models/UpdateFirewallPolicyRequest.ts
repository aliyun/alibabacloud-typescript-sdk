// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateFirewallPolicyRequestFirewallRules extends $dara.Model {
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
   * The network or transport layer protocol.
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

export class UpdateFirewallPolicyRequest extends $dara.Model {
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
   * The firewall policy ID.
   * 
   * @example
   * fw-xxx
   */
  firewallPolicyId?: string;
  /**
   * @remarks
   * The array of firewall policy rules.
   */
  firewallRules?: UpdateFirewallPolicyRequestFirewallRules[];
  /**
   * @remarks
   * The firewall policy name.
   * 
   * @example
   * firewall1
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      firewallPolicyId: 'FirewallPolicyId',
      firewallRules: 'FirewallRules',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      firewallPolicyId: 'string',
      firewallRules: { 'type': 'array', 'itemType': UpdateFirewallPolicyRequestFirewallRules },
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

