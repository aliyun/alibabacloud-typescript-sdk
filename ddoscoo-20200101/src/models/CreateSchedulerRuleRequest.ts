// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSchedulerRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The details of the CDN interaction rule. The value is a character string in JSON format. The structure is as follows:
   * - **ParamType**: the type of CDN interaction. This parameter is required and must be a character string. Valid values:
   *     - **cdn**: CDN interaction 
   *     - **dcdn**: DCDN interaction
   * - **ParamData**: the parameters for CDN interaction. This parameter is required and must be a map. The structure is as follows:
   *     - **Domain**: the accelerated domain name in CDN. This parameter is required and must be a character string.
   *     - **Cname**: the CNAME of the accelerated domain name. This parameter is required and must be a character string.
   *     - **AccessQps**: the threshold for access QPS. This parameter is required and must be an integer. If the QPS exceeds the threshold, traffic is switched to Anti-DDoS Pro and Anti-DDoS Premium.
   *     - **UpstreamQps**: the threshold for back-to-origin QPS. This parameter is optional and must be an integer. If the QPS is lower than the threshold, traffic is switched to CDN.
   * 
   * @example
   * {"ParamType":"cdn","ParamData":{"Domain":"example.aliyundoc.com","Cname":"demo.aliyundoc.com","AccessQps":100,"UpstreamQps":100}}
   */
  param?: string;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management. By default, this parameter is empty, which indicates that the instance belongs to the default resource group.
   * 
   * @example
   * default
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The name of the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * testrule
   */
  ruleName?: string;
  /**
   * @remarks
   * The type of the rule. Valid values:
   * - **2**: tiered protection
   * - **3**: cross-border acceleration
   * - **5**: CDN or DCDN interaction
   * - **6**: cloud service interaction
   * - **8**: secure acceleration
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  ruleType?: number;
  /**
   * @remarks
   * The details of the general interaction rule. The value is a character string in JSON format. The structure is as follows:
   * - **Type**: the address format of the resource for interaction. This parameter is required and must be a character string. Valid values:
   *     - **A**: IP address
   *     - **CNAME**: domain name
   * - **Value**: the address of the resource for interaction. This parameter is required and must be a character string.
   * - **Priority**: the priority of the rule. This parameter is required and must be an integer. Valid values: **0** to **100**. A larger value indicates a higher priority.
   * - **ValueType**: the type of the resource for interaction. This parameter is required and must be an integer. Valid values:
   *     - **1**: IP address of Anti-DDoS Pro and Anti-DDoS Premium
   *     - **2**: IP addresses of cloud resources (tiered protection)
   *     - **3**: IP address of an acceleration line (cross-border acceleration)
   *     - **5**: accelerated domain name (CDN interaction)
   *     - **6**: IP addresses of cloud resources (cloud service interaction)
   * - **RegionId**: the region ID. This parameter is optional and must be a character string. It is required when **ValueType** is set to **2**.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"Type":"A", "Value":"1.1.XX.XX", "Priority":80,"ValueType":2, "RegionId":"cn-hangzhou" },{"Type":"A", "Value":"203.199.XX.XX", "Priority":80,"ValueType":1}]
   */
  rules?: string;
  static names(): { [key: string]: string } {
    return {
      param: 'Param',
      resourceGroupId: 'ResourceGroupId',
      ruleName: 'RuleName',
      ruleType: 'RuleType',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      param: 'string',
      resourceGroupId: 'string',
      ruleName: 'string',
      ruleType: 'number',
      rules: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

