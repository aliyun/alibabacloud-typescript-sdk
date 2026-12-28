// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAegisContainerPluginRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The query conditions. Format:
   * ```json
   * [
   *   {
   *     "name": "ruleName",
   *     "value": "test"
   *   }
   * ]
   * ```
   * **- name**: The name of the condition. Valid values:
   * - **ruleName**: The name of the rule.
   * 
   * **- value**: The value of the condition.
   * 
   * @example
   * [{\"name\": \"name\", \"value\": \"test-1818\"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries to return on each page in a paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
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
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleType: 'RuleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      ruleType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

