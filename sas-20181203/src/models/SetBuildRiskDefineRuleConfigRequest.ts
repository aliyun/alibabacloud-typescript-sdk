// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetBuildRiskDefineRuleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The risk items for the risk scan configuration of image build instructions. Valid values:
   * - **classKey**: the value of the ClassKey field in RuleTree
   * - **ruleList**: the value of the RuleKey field in RuleList
   * > Call the [GetBuildRiskDefineRuleConfig](~~GetBuildRiskDefineRuleConfig~~) operation to obtain this parameter.
   * 
   * @example
   * [
   * 	{
   * 		"classKey": "other",
   * 		"ruleList": [
   * 			"add",
   * 			"apk"
   * 		]
   * 	}
   * ]
   */
  config?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

