// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateFileProtectClientRuleStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The alert notification level. Valid values:
   * 
   * - 0: No alert.
   * 
   * - 1: Reminder.
   * 
   * - 2: Suspicious.
   * 
   * - 3: High-risk.
   * 
   * @example
   * 0
   */
  alertLevel?: number;
  /**
   * @remarks
   * The list of excluded rule IDs.
   */
  excludeIdList?: number[];
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * test
   */
  fileName?: string;
  /**
   * @remarks
   * The list of rule IDs.
   */
  idList?: number[];
  /**
   * @remarks
   * The operating system type. Valid values:
   * 
   * - **windows**: Windows.
   * - **linux**: Linux.
   * 
   * @example
   * linux
   */
  platform?: string;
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
   * The action of the rule. Valid values:
   * 
   * - **block**: Block.
   * 
   * - **monitor**: Monitor.
   * 
   * - **pass**: Allow.
   * 
   * @example
   * pass
   */
  ruleAction?: string;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * test
   */
  ruleName?: string;
  /**
   * @remarks
   * Specifies whether to select all.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  selectAll?: boolean;
  /**
   * @remarks
   * The policy status. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      alertLevel: 'AlertLevel',
      excludeIdList: 'ExcludeIdList',
      fileName: 'FileName',
      idList: 'IdList',
      platform: 'Platform',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleAction: 'RuleAction',
      ruleName: 'RuleName',
      selectAll: 'SelectAll',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertLevel: 'number',
      excludeIdList: { 'type': 'array', 'itemType': 'number' },
      fileName: 'string',
      idList: { 'type': 'array', 'itemType': 'number' },
      platform: 'string',
      resourceDirectoryAccountId: 'number',
      ruleAction: 'string',
      ruleName: 'string',
      selectAll: 'boolean',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.excludeIdList)) {
      $dara.Model.validateArray(this.excludeIdList);
    }
    if(Array.isArray(this.idList)) {
      $dara.Model.validateArray(this.idList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

