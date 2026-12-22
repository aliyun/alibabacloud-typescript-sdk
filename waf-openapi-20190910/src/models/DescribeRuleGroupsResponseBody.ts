// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRuleGroupsResponseBodyRuleGroups extends $dara.Model {
  /**
   * @remarks
   * The description of the rule group.
   * 
   * @example
   * desc
   */
  desc?: string;
  /**
   * @remarks
   * The list of domain names that reference the current rule group.
   */
  domainList?: string[];
  /**
   * @remarks
   * The name of the rule group.
   * 
   * @example
   * rule_group_test
   */
  name?: string;
  /**
   * @remarks
   * The ID of the rule group.
   * 
   * @example
   * 116562
   */
  policyId?: number;
  /**
   * @remarks
   * The number of rules in the rule group.
   * 
   * @example
   * 1
   */
  ruleCnt?: number;
  /**
   * @remarks
   * The name of the rule template.
   * 
   * @example
   * rule_group_test
   */
  ruleGroupTemplateName?: string;
  /**
   * @remarks
   * The time when the rule group was updated. The value is a UNIX timestamp accurate to seconds.
   * 
   * @example
   * 1711445265
   */
  ruleGroupUpdateTime?: number;
  /**
   * @remarks
   * The rule group template.
   * 
   * @example
   * 1102
   */
  templatePolicyId?: number;
  /**
   * @remarks
   * The type of the rule group. Valid values:
   * - **10**: system rule group
   * - **1**: custom rule group
   * 
   * @example
   * 1
   */
  type?: number;
  /**
   * @remarks
   * The version number of the current configuration. This parameter is used to implement optimistic locking.
   * 
   * @example
   * 11
   */
  wafVersion?: number;
  static names(): { [key: string]: string } {
    return {
      desc: 'Desc',
      domainList: 'DomainList',
      name: 'Name',
      policyId: 'PolicyId',
      ruleCnt: 'RuleCnt',
      ruleGroupTemplateName: 'RuleGroupTemplateName',
      ruleGroupUpdateTime: 'RuleGroupUpdateTime',
      templatePolicyId: 'TemplatePolicyId',
      type: 'Type',
      wafVersion: 'WafVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desc: 'string',
      domainList: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      policyId: 'number',
      ruleCnt: 'number',
      ruleGroupTemplateName: 'string',
      ruleGroupUpdateTime: 'number',
      templatePolicyId: 'number',
      type: 'number',
      wafVersion: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.domainList)) {
      $dara.Model.validateArray(this.domainList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRuleGroupsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 02E9A4B8-90FB-5F41-A049-*
   */
  requestId?: string;
  /**
   * @remarks
   * The list of rule groups.
   */
  ruleGroups?: DescribeRuleGroupsResponseBodyRuleGroups[];
  /**
   * @remarks
   * The execution status of the current request. Valid values: 
   * - **0**: The task is waiting to be executed.  
   * - **1**: The task is being executed.  
   * - **2**: The task is completed.
   * 
   * @example
   * 2
   */
  taskStatus?: number;
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 1
   */
  total?: number;
  /**
   * @remarks
   * The ID of the WAF request.
   * 
   * @example
   * 123
   */
  wafTaskId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      ruleGroups: 'RuleGroups',
      taskStatus: 'TaskStatus',
      total: 'Total',
      wafTaskId: 'WafTaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      ruleGroups: { 'type': 'array', 'itemType': DescribeRuleGroupsResponseBodyRuleGroups },
      taskStatus: 'number',
      total: 'number',
      wafTaskId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ruleGroups)) {
      $dara.Model.validateArray(this.ruleGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

