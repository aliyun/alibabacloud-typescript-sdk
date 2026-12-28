// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetSensitiveDefineRuleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The custom rule configuration. The key can be set to the following values:
   * - **classKey**: the keyword of the check item category.
   * - **ruleList**: the keyword of the rule.
   * 
   * @example
   * [{\"classKey\": \"password\", \"ruleList\": [\"huaweicloud_ak\", \"ak_leak\"]}]
   */
  config?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic checks for new rules. This parameter takes effect only for agentless checks. Valid values:
   * 
   * - **0**: disabled.
   * 
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  enableNewRule?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the sensitive file check item. Valid values:
   * - **image**: image.
   * - **agentless**: agentless.
   * 
   * @example
   * agentless
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      enableNewRule: 'EnableNewRule',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      enableNewRule: 'number',
      resourceDirectoryAccountId: 'number',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

