// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAutoTagRulesRequest extends $dara.Model {
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The rule IDs. Separate multiple IDs with commas (,).
   * > You can call the [ListAutoTagRules](~~ListAutoTagRules~~) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 2331,56,5644
   */
  ruleIdList?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      ruleIdList: 'RuleIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      ruleIdList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

