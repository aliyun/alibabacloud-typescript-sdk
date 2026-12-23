// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteFileProtectClientRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The alert notification level. Valid values:
   * 
   * - 0: no alert
   * - 1: reminder
   * - 2: suspicious
   * - 3: high-risk
   * 
   * @example
   * 0
   */
  alertLevel?: number;
  /**
   * @remarks
   * The list of excluded policy IDs.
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
   * The list of policy IDs.
   */
  idList?: number[];
  /**
   * @remarks
   * The operating system type. Valid values:
   * 
   * - **windows**: Windows
   * - **linux**: Linux
   * 
   * @example
   * linux
   */
  platform?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The action to be performed by the policy. Valid values:
   * 
   * - **monitor**: alert
   * - **block**: block
   * - **pass**: allow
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
   * text-001
   */
  ruleName?: string;
  /**
   * @remarks
   * Specifies whether to select all items.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  selectAll?: boolean;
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

