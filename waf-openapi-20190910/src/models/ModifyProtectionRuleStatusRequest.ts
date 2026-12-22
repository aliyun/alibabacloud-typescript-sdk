// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyProtectionRuleStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The protection feature module. Valid values:
   * 
   * - **tamperproof**: web tamper-proofing
   * 
   * - **bot_crawler**: the legitimate search engine whitelist in the legitimate crawlers feature module
   * 
   * - **bot_intelligence**: crawler threat intelligence
   * 
   * - **ac_custom**: custom protection policy
   * 
   * - **whitelist**: website whitelist
   * 
   * This parameter is required.
   * 
   * @example
   * tamperproof
   */
  defenseType?: string;
  /**
   * @remarks
   * The domain name that has been added.
   * 
   * This parameter is required.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * Instance ID of the WAF instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query instance ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_elasticity-cn-0xldbqt****
   */
  instanceId?: string;
  /**
   * @remarks
   * The version number of the rule configuration record.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  lockVersion?: number;
  /**
   * @remarks
   * The region where the WAF instance is deployed. Valid values:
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
   * The ID of the resource group to which the WAF instance belongs in Resource Management. By default, this parameter is empty, which indicates that the instance belongs to the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-atstuj3rtop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the protection rule.
   * 
   * > You can call the [DescribeProtectionModuleRules](https://help.aliyun.com/document_detail/100398.html) operation to query all rule IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 42755
   */
  ruleId?: number;
  /**
   * @remarks
   * The status of the protection rule. Valid values:
   * 
   * - **0**: disabled
   * - **1**: enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  ruleStatus?: number;
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      lockVersion: 'LockVersion',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      ruleId: 'RuleId',
      ruleStatus: 'RuleStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseType: 'string',
      domain: 'string',
      instanceId: 'string',
      lockVersion: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      ruleId: 'number',
      ruleStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

