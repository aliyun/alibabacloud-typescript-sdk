// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyProtectionModuleRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The protection feature module to which the rule configuration belongs. Valid values:
   * 
   * - **tamperproof**: web tamper-proofing rules.
   * 
   * - **dlp**: sensitive information leak prevention rules.
   * 
   * - **ng_account**: account security rules.
   * 
   * - **bot_intelligence**: crawler threat intelligence.
   * 
   * - **antifraud**: data risk control protection requests.
   * 
   * - **antifraud_js**: data risk control JS insertion pages.
   * 
   * - **bot_algorithm**: intelligent algorithm rules for bot management.
   * 
   * - **bot_wxbb_pkg**: version protection rules for app protection.
   * 
   * - **bot_wxbb**: path protection rules for app protection.
   * 
   * - **ac_blacklist**: IP blacklist rules.
   * 
   * - **ac_highfreq**: automatic blocking rules for high-frequency web attack IP addresses.
   * 
   * - **ac_dirscan**: folder scan protection rules.
   * 
   * - **ac_custom**: custom mitigation policy rules.
   * 
   * - **whitelist**: whitelist rules.
   * 
   * This parameter is required.
   * 
   * @example
   * ac_custom
   */
  defenseType?: string;
  /**
   * @remarks
   * The domain name whose rule configurations you want to modify.
   * 
   * > You can call [DescribeDomainNames](https://help.aliyun.com/document_detail/86373.html) to query all domain names that are added to WAF for protection.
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
   * > You can call [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) to query instance ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-0xldbqt****
   */
  instanceId?: string;
  /**
   * @remarks
   * The version number of the rule configuration to modify.
   * 
   * > You can call [DescribeProtectionModuleRules](https://help.aliyun.com/document_detail/100398.html) to query the version number of a rule configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  lockVersion?: number;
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
   * The ID of the resource group.
   * 
   * @example
   * rg-aek2lav****s77i
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The rule configuration content, specified as a string converted from a JSON object constructed with a series of parameters.
   * 
   * > The specific parameters vary depending on the protection module configuration (**DefenseType**) you specify. For more information, see the detailed description of the Rule parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * {"action":"monitor","name":"test","scene":"custom_acl","conditions":[{"opCode":1,"key":"URL","values":"/example"}]}
   */
  rule?: string;
  /**
   * @remarks
   * The ID of the rule configuration to modify.
   * 
   * > You can call [DescribeProtectionModuleRules](https://help.aliyun.com/document_detail/100398.html) to query the IDs of all created rules.
   * 
   * This parameter is required.
   * 
   * @example
   * 369998
   */
  ruleId?: number;
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      lockVersion: 'LockVersion',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      rule: 'Rule',
      ruleId: 'RuleId',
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
      rule: 'string',
      ruleId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

