// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeFirewallPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the firewall policy.
   * 
   * @example
   * fw-xxx
   */
  firewallPolicyId?: string;
  static names(): { [key: string]: string } {
    return {
      firewallPolicyId: 'FirewallPolicyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      firewallPolicyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

