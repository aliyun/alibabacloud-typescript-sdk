// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * 
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to obtain the check item ID.
   * 
   * @example
   * 58
   */
  checkId?: number;
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * checkName
   */
  checkName?: string;
  /**
   * @remarks
   * The page number of the current page returned for a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The effective status of the whitelist.
   * 
   * @example
   * EFFECTIVE
   */
  effectStatus?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - zh: Chinese.
   * - en: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of check items to return on each page for a paging query. Default value: **20**.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The ID is an Alibaba Cloud account ID.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule type. Default value: **WHITE**. Valid values:
   * - **WHITE**: Whitelist.
   * 
   * @example
   * WHITE
   */
  ruleType?: string;
  /**
   * @remarks
   * The effective scope of the rule. Valid values:
   * - **INSTNACE**: Instance.
   * - **ITEM**: Check item.
   * 
   * @example
   * INSTANCE
   */
  scopeType?: string;
  /**
   * @remarks
   * The list of task sources.
   */
  taskSources?: string[];
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      checkName: 'CheckName',
      currentPage: 'CurrentPage',
      effectStatus: 'EffectStatus',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleType: 'RuleType',
      scopeType: 'ScopeType',
      taskSources: 'TaskSources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      checkName: 'string',
      currentPage: 'number',
      effectStatus: 'string',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      ruleType: 'string',
      scopeType: 'string',
      taskSources: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.taskSources)) {
      $dara.Model.validateArray(this.taskSources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

