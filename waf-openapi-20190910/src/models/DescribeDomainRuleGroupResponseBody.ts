// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainRuleGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19160D5EB0
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the protection rule group bound to the domain name. Valid values:
   * 
   * - **1011**: the built-in strict rule group of WAF.
   * - **1012**: the built-in medium rule group of WAF.
   * - **1013**: the built-in loose rule group of WAF.
   * 
   * Other values indicate the IDs of custom rule groups.
   * 
   * @example
   * 1012
   */
  ruleGroupId?: number;
  /**
   * @remarks
   * The status of the intelligent rule hosting feature. Valid values:
   * 
   * - **0**: disabled.
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  wafAiStatus?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      ruleGroupId: 'RuleGroupId',
      wafAiStatus: 'WafAiStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      ruleGroupId: 'number',
      wafAiStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

