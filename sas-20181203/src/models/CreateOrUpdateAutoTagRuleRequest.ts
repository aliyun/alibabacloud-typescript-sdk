// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOrUpdateAutoTagRuleRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform a backend check. Valid values:
   * - **true**: yes
   * - **false**: no
   * 
   * @example
   * false
   */
  checkAll?: boolean;
  /**
   * @remarks
   * The expression of the rule.
   * 
   * @example
   * [{"groups":"0","fieldValueType":"string","field":"internetIp","operator":"equals","value":"12.0.0.1"}]
   */
  expression?: string;
  /**
   * @remarks
   * The ID of the member accounts in a resource folder (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The description of the rule.
   * 
   * @example
   * describe
   */
  ruleDesc?: string;
  /**
   * @remarks
   * The rule ID. You can call the [ListAutoTagRules](~~ListAutoTagRules~~) operation to obtain the value.
   * 
   * @example
   * 300566
   */
  ruleId?: number;
  /**
   * @remarks
   * The rule name.
   * 
   * This parameter is required.
   * 
   * @example
   * text-001
   */
  ruleName?: string;
  /**
   * @remarks
   * The tagging content.
   * 
   * * If TagType is set to group, set this parameter to {"groupId":XXX}, where XXX is the group ID. You can call the [DescribeGroupStruct](~~DescribeGroupStruct~~) operation to obtain the value.
   * * If TagType is set to tag, set this parameter to {"tagId":XXX}, where XXX is the tag ID. You can call the [DescribeGroupedTags](~~DescribeGroupedTags~~) operation to obtain the value.
   * 
   * @example
   * {"tagId":7804789}
   */
  tagContext?: string;
  /**
   * @remarks
   * The tagging type. Valid values:
   * - **group**: group
   * - **tag**: tag
   * 
   * This parameter is required.
   * 
   * @example
   * tag
   */
  tagType?: string;
  static names(): { [key: string]: string } {
    return {
      checkAll: 'CheckAll',
      expression: 'Expression',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleDesc: 'RuleDesc',
      ruleId: 'RuleId',
      ruleName: 'RuleName',
      tagContext: 'TagContext',
      tagType: 'TagType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkAll: 'boolean',
      expression: 'string',
      resourceDirectoryAccountId: 'number',
      ruleDesc: 'string',
      ruleId: 'number',
      ruleName: 'string',
      tagContext: 'string',
      tagType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

