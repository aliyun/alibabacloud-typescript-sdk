// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListClientUserDefineRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the rule.
   * 
   * @example
   * Rule****
   */
  name?: string;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule category. process indicates process rules, and network indicates network rules. If this parameter is not specified, all categories are queried.
   * 
   * @example
   * network
   */
  ruleCategory?: string;
  /**
   * @remarks
   * The list of rule types.
   */
  type?: number[];
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      name: 'Name',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleCategory: 'RuleCategory',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      name: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      ruleCategory: 'string',
      type: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.type)) {
      $dara.Model.validateArray(this.type);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

