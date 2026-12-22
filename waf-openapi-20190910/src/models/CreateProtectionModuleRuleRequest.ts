// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateProtectionModuleRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The protection feature to configure. Valid values:
   * 
   * - **waf-codec**: decoding settings of the rule protection DPI engine.
   * 
   * - **tamperproof**: website tamper-proofing rule configuration.
   * 
   * - **dlp**: sensitive information leakage prevention rule configuration.
   * 
   * - **ng_account**: account security rule configuration.
   * 
   * - **antifraud**: data risk control request configuration.
   * 
   * - **antifraud_js**: data risk control JavaScript insertion page configuration.
   * 
   * - **bot_algorithm**: intelligent algorithm rules for bot management.
   * 
   * - **bot_wxbb_pkg**: version protection rules for app protection.
   * 
   * - **bot_wxbb**: path protection rules for app protection.
   * 
   * - **ac_custom**: custom protection policy rule configuration.
   * 
   * - **whitelist**: whitelist rule configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * ac_custom
   */
  defenseType?: string;
  /**
   * @remarks
   * The domain name for which you want to add a protection rule configuration.
   * 
   * > You can call the [DescribeDomainNames](https://help.aliyun.com/document_detail/86373.html) operation to query all domain names that are added to WAF for protection.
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
   * waf-cn-0xldbqt****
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
   * The ID of the resource group to which the WAF instance belongs in Resource Management. Default value: empty, which indicates the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-atstuj3rtop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The rule configuration content, which is a JSON string constructed from a series of parameters.
   * 
   * > The specific parameters vary based on the specified protection module (**DefenseType**). For more information, see the detailed description of the Rule parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * {"action":"monitor","name":"test","scene":"custom_acl","conditions":[{"opCode":1,"key":"URL","values":"/example"}]}
   */
  rule?: string;
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      rule: 'Rule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseType: 'string',
      domain: 'string',
      instanceId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      rule: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

