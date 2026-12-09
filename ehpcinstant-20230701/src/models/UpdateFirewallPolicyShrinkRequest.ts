// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateFirewallPolicyShrinkRequest extends $dara.Model {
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
  firewallRulesShrink?: string;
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
      firewallRulesShrink: 'FirewallRules',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      firewallPolicyId: 'string',
      firewallRulesShrink: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

