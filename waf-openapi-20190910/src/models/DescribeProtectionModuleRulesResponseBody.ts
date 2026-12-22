// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionModuleRulesResponseBodyRules extends $dara.Model {
  /**
   * @remarks
   * The configuration content of the rule, which is converted into a JSON string constructed by a series of parameters.
   * 
   * > The specific parameters involved vary based on the specified protection feature module configuration (**DefenseType**). For more information, see the specific description of the **Content** parameter.
   * 
   * @example
   * {"count":60,"interval":60,"ttl":300}
   */
  content?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the rule.
   * 
   * @example
   * 42755
   */
  ruleId?: number;
  /**
   * @remarks
   * The status of the rule. Valid values:
   * 
   * - **0**: disabled.
   * 
   * - **1**: enabled.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The time when the rule was created. The value is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1570700044
   */
  time?: number;
  /**
   * @remarks
   * The version number of the current rule configuration.
   * 
   * @example
   * 2
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      ruleId: 'RuleId',
      status: 'Status',
      time: 'Time',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      ruleId: 'number',
      status: 'number',
      time: 'number',
      version: 'number',
    };
  }

  validate() {
    if(this.content) {
      $dara.Model.validateMap(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProtectionModuleRulesResponseBody extends $dara.Model {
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
   * The rule configuration information, including the rule ID, creation time, and status.
   */
  rules?: DescribeProtectionModuleRulesResponseBodyRules[];
  /**
   * @remarks
   * The total number of queried rule configurations.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      rules: 'Rules',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      rules: { 'type': 'array', 'itemType': DescribeProtectionModuleRulesResponseBodyRules },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

