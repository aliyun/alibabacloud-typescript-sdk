// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyProtectionModuleStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The WAF protection feature module. Valid values:
   * 
   * - **waf**: the rule protection engine
   * - **dld**: the depth learning engine
   * - **tamperproof**: web tamper-proofing
   * - **dlp**: sensitive information leakage prevention
   * - **normalized**: proactive defense
   * - **bot_crawler**: allowed crawlers
   * - **bot_intelligence**: crawler threat intelligence
   * - **antifraud**: data risk control
   * - **bot_algorithm**: intelligent algorithms
   * - **bot_wxbb**: app protection
   * - **bot_wxbb_pkg**: version protection in app protection
   * - **ac_cc**: CC security protection
   * - **ac_blacklist**: IP blacklist
   * - **ac_highfreq**: high-frequency web attack blocking in scan protection
   * - **ac_dirscan**: directory traversal protection in scan protection
   * - **ac_scantools**: scan tool blocking in scan protection
   * - **ac_collaborative**: collaborative defense in scan protection
   * - **ac_custom**: custom protection policy
   * 
   * > You can configure only one feature module.
   * 
   * This parameter is required.
   * 
   * @example
   * waf
   */
  defenseType?: string;
  /**
   * @remarks
   * The domain name of the website.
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
   * waf-cn-zz11sr5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The status of the protection feature module. Valid values:
   * 
   * - **0**: disables the feature module
   * - **1**: enables the feature module
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  moduleStatus?: number;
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
   * The ID of the resource group to which the WAF instance belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-aekztsixucs****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      moduleStatus: 'ModuleStatus',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseType: 'string',
      domain: 'string',
      instanceId: 'string',
      moduleStatus: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

