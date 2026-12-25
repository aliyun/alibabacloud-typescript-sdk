// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddContainerPluginRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the request and response messages. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The action mode of the rule. Valid values:
   * - **1**: Alert.
   * - **2**: Block.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  mode?: number;
  /**
   * @remarks
   * The ID of the member account (Alibaba Cloud account) in the resource folder.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The name of the rule. The name must be 1 to 80 characters in length and can contain letters, digits, hyphens (-), forward slashes (/), periods (.), and underscores (_). The rule name must be unique for each user.
   * 
   * This parameter is required.
   * 
   * @example
   * tyest111
   */
  ruleName?: string;
  /**
   * @remarks
   * The ID of the rule template. You can call the ListSystemClientRules operation to obtain the template ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 86863
   */
  ruleTemplateId?: number;
  /**
   * @remarks
   * The type of the rule. Valid values:
   * - **0**: Custom.
   * - **1**: Built-in.
   * 
   * @example
   * 0
   */
  ruleType?: number;
  /**
   * @remarks
   * The access policy information used to enable the rule.
   * 
   * This parameter is required.
   */
  selectedPolicy?: string[];
  /**
   * @remarks
   * The list of whitelisted images.
   */
  whiteImages?: string[];
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      mode: 'Mode',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleName: 'RuleName',
      ruleTemplateId: 'RuleTemplateId',
      ruleType: 'RuleType',
      selectedPolicy: 'SelectedPolicy',
      whiteImages: 'WhiteImages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      mode: 'number',
      resourceDirectoryAccountId: 'number',
      ruleName: 'string',
      ruleTemplateId: 'number',
      ruleType: 'number',
      selectedPolicy: { 'type': 'array', 'itemType': 'string' },
      whiteImages: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.selectedPolicy)) {
      $dara.Model.validateArray(this.selectedPolicy);
    }
    if(Array.isArray(this.whiteImages)) {
      $dara.Model.validateArray(this.whiteImages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

