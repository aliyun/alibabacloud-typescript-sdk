// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListContainerDefenseRuleRequestConditions extends $dara.Model {
  /**
   * @remarks
   * The condition type. Valid values:
   * 
   * - **ruleName**: The rule name.
   * 
   * @example
   * ruleName
   */
  type?: string;
  /**
   * @remarks
   * The condition value.
   * 
   * @example
   * auto-test-rule-**
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListContainerDefenseRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The list of conditions.
   */
  conditions?: ListContainerDefenseRuleRequestConditions[];
  /**
   * @remarks
   * Specifies the page number of the returned results. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the rule is a default system rule. <notice>**[Deprecated]**</notice>
   * 
   * @example
   * 1
   * 
   * @deprecated
   */
  isDefaultRule?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page during a paged query. The default number of entries per page is 20. If the PageSize parameter is left empty, 20 entries are returned by default for paging.
   * > Specify a value for PageSize.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule type. Valid values:
   * - 1: System rule.
   * - 2: User rule.
   * 
   * @example
   * 1
   */
  ruleType?: number;
  static names(): { [key: string]: string } {
    return {
      conditions: 'Conditions',
      currentPage: 'CurrentPage',
      isDefaultRule: 'IsDefaultRule',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleType: 'RuleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: { 'type': 'array', 'itemType': ListContainerDefenseRuleRequestConditions },
      currentPage: 'number',
      isDefaultRule: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      ruleType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

