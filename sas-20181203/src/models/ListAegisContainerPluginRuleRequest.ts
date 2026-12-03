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
   * **- name**: the name of the condition. Valid values:
   * - **ruleName**: the name of the rule
   * 
   * **- value**: the value of the condition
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
   * @remarks
   * The type of the rule. Valid values:
   * - **0**: custom rule
   * - **1**: built-in rule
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
      ruleType: 'RuleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      lang: 'string',
      pageSize: 'number',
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

