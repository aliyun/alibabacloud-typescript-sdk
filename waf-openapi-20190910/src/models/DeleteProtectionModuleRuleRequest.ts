// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteProtectionModuleRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The protection feature module to which the rule to be deleted belongs. Valid values:
   * 
   * - **waf-codec**: the decoding settings of the rule protection DPI engine
   * 
   * - **tamperproof**: the website tamper-proofing rule configurations
   * 
   * - **dlp**: the sensitive information leak prevention rule configurations
   * 
   * - **ng_account**: the account security rule configurations
   * 
   * - **antifraud**: the data risk control protection request configurations
   * 
   * - **antifraud_js**: the JavaScript (JS) insertion page configurations for data risk control
   * 
   * - **bot_algorithm**: the intelligent algorithm rules for bot management
   * 
   * - **bot_wxbb_pkg**: the version protection rules for app protection
   * 
   * - **bot_wxbb**: the path protection rules for app protection
   * 
   * - **ac_custom**: the custom mitigation policy rule configurations
   * 
   * - **whitelist**: the whitelist rule configurations
   * 
   * This parameter is required.
   * 
   * @example
   * ac_custom
   */
  defenseType?: string;
  /**
   * @remarks
   * The domain name for which you want to delete the protection rule.
   * 
   * > You can call [DescribeDomainList](https://help.aliyun.com/document_detail/255880.html) to query all domain names that are added to WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-mp9153****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: the Chinese mainland
   * 
   * - **ap-southeast-1**: outside the Chinese mainland
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the WAF instance belongs in Resource Management. Default value: empty, which indicates the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the protection rule to be deleted.
   * 
   * > You can call [DescribeProtectionModuleRules](https://help.aliyun.com/document_detail/100398.html) to query the IDs of all rules in a specified protection module.
   * 
   * This parameter is required.
   * 
   * @example
   * 42754
   */
  ruleId?: number;
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      ruleId: 'RuleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseType: 'string',
      domain: 'string',
      instanceId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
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

