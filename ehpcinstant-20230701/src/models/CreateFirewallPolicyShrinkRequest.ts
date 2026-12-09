// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFirewallPolicyShrinkRequest extends $dara.Model {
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
  firewallRulesShrink?: string;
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
      firewallRulesShrink: 'FirewallRules',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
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

