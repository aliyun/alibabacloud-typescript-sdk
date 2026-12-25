// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSasContainerWebDefenseRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the member account in the resource folder (Alibaba Cloud account).
   * >Call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule ID.
   * > You can call the ListContainerWebDefenseRule operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 400597
   */
  ruleId?: number;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleId: 'RuleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      ruleId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

