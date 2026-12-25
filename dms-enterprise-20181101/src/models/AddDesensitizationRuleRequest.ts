// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDesensitizationRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The algorithm parameters.
   */
  functionParams?: { [key: string]: string }[];
  /**
   * @remarks
   * The type of the data masking algorithm.
   * 
   * This parameter is required.
   * 
   * @example
   * MD5
   */
  functionType?: string;
  /**
   * @remarks
   * The description of the rule.
   * 
   * @example
   * Hash algorithm
   */
  ruleDescription?: string;
  /**
   * @remarks
   * The name of the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * Data masking algorithm test
   */
  ruleName?: string;
  /**
   * @remarks
   * The data masking algorithm.
   * 
   * This parameter is required.
   * 
   * @example
   * HASH
   */
  ruleType?: string;
  /**
   * @remarks
   * The tenant ID.
   * > Move the pointer over the profile picture in the upper-right corner of the console to view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      functionParams: 'FunctionParams',
      functionType: 'FunctionType',
      ruleDescription: 'RuleDescription',
      ruleName: 'RuleName',
      ruleType: 'RuleType',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      functionParams: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'string' } },
      functionType: 'string',
      ruleDescription: 'string',
      ruleName: 'string',
      ruleType: 'string',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.functionParams)) {
      $dara.Model.validateArray(this.functionParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

