// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigL7GlobalRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service.
   * 
   * This parameter is required.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * Configures the actions and enabling status of global template rules. The value is a string converted from a JSON struct array. The JSON struct contains the following fields:
   * 
   *  - **RuleId**: String | Required | The rule ID.
   *  - **Action**: String | Required | The action of the rule. Valid values:
   *     - **block**: Block.
   *     - **watch**: Monitor.
   *     - **challenge**: JavaScript Challenge.
   *  - **Enabled**: Integer | Required | Specifies whether the rule is enabled. Valid values:
   *     - **1**: enables the rule.
   *     - **0**: disables the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * [{\"RuleId\":\"global_01\",\"Action\":\"block\",\"Enabled\":0}]
   */
  ruleAttr?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      ruleAttr: 'RuleAttr',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      ruleAttr: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

