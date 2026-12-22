// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetDomainRuleGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The list of domain names for which you want to configure the protection rule group. The value is a string converted from an array.
   * 
   * You can configure multiple domain names at a time in the following format: `["<Domain name 1>","<Domain name 2>",...]`.
   * 
   * > You can call the [DescribeDomainList](https://help.aliyun.com/document_detail/255880.html) operation to query all domain names that are added to WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * ["www.aliyundoc.com"]
   */
  domains?: string;
  /**
   * @remarks
   * Instance ID of the WAF instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query instance ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-tl32ast****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: the Chinese mainland.
   * 
   * - **ap-southeast-1**: outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the website domain name belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the protection rule group to be applied to the rule protection engine. Valid values:
   * 
   * - **1011**: the built-in strict rule group of WAF.
   * - **1012**: the built-in medium rule group of WAF.
   * - **1013**: the built-in loose rule group of WAF.
   * 
   * In addition to the preceding built-in rule groups, you can also specify the ID of a custom rule group.
   * 
   * > You can obtain the ID of a custom rule group on the **Protection Rule Group** page in the [Web Application Firewall console](https://yundun.console.aliyun.com/?p=wafnext).
   * 
   * This parameter is required.
   * 
   * @example
   * 1012
   */
  ruleGroupId?: number;
  /**
   * @remarks
   * Specifies whether to enable the intelligent rule hosting feature. Valid values:
   * - **0**: disables the feature.
   * - **1**: enables the feature. This is the default value.
   * 
   * Intelligent rule hosting allows WAF to intelligently learn the behavior patterns of historical service traffic, identify protection rules that may cause false positives for normal services, and automatically configure the web intrusion protection whitelist to bypass the corresponding protection rules in specific service protection scenarios. After the risk of false positives is eliminated, the bypassed protection rules are restored.
   * 
   * @example
   * 1
   */
  wafAiStatus?: number;
  /**
   * @remarks
   * The version number configured for the current settings to implement optimistic locking.
   * 
   * @example
   * 1
   */
  wafVersion?: number;
  static names(): { [key: string]: string } {
    return {
      domains: 'Domains',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      ruleGroupId: 'RuleGroupId',
      wafAiStatus: 'WafAiStatus',
      wafVersion: 'WafVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domains: 'string',
      instanceId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      ruleGroupId: 'number',
      wafAiStatus: 'number',
      wafVersion: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

