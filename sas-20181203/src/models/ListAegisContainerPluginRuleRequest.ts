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
   * **- name**: The condition name. Supported conditions:
   * - **ruleName**: The rule name.
   * 
   * **- value**: The condition value.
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
   * Specifies the language type for requests and responses. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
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
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule type. Valid values:
   * - **0**: custom
   * - **1**: built-in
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

