// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeFirewallPolicyResponseBodyFirewallRules extends $dara.Model {
  /**
   * @remarks
   * The description of the rule.
   * 
   * @example
   * rule1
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

export class DescribeFirewallPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the firewall policy was created.
   * 
   * @example
   * 2026-11-25 16:25:31
   */
  createTime?: string;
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
   * The ID of the firewall policy.
   * 
   * @example
   * fw-xxx
   */
  firewallPolicyId?: string;
  /**
   * @remarks
   * The firewall rules.
   */
  firewallRules?: DescribeFirewallPolicyResponseBodyFirewallRules[];
  /**
   * @remarks
   * The firewall policy name.
   * 
   * @example
   * firewall1
   */
  name?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 896D338C-E4F4-41EC-A154-D605E5DE****
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the firewall policy.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The time when the firewall policy was updated.
   * 
   * @example
   * 2026-11-25 16:25:31
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      firewallPolicyId: 'FirewallPolicyId',
      firewallRules: 'FirewallRules',
      name: 'Name',
      requestId: 'RequestId',
      status: 'Status',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      firewallPolicyId: 'string',
      firewallRules: { 'type': 'array', 'itemType': DescribeFirewallPolicyResponseBodyFirewallRules },
      name: 'string',
      requestId: 'string',
      status: 'string',
      updateTime: 'string',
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

