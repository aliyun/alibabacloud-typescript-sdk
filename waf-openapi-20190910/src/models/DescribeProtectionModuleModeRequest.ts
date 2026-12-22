// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionModuleModeRequest extends $dara.Model {
  /**
   * @remarks
   * The protection module whose pattern you want to query. Valid values:
   * 
   * - **waf**: the rule protection engine.
   * - **dld**: the deep learning engine.
   * - **ac_cc**: HTTP flood protection.
   * - **antifraud**: data risk control.
   * - **normalized**: proactive defense.
   * 
   * This parameter is required.
   * 
   * @example
   * waf
   */
  defenseType?: string;
  /**
   * @remarks
   * The domain name of the website to query.
   * > The domain name must be added to WAF for protection. You can call the [DescribeDomainList](https://help.aliyun.com/document_detail/255880.html) operation to query all domain names that are added to WAF.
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
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-tl32ast****
   */
  instanceId?: string;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values: cn-hangzhou (the Chinese mainland) and ap-southeast-1 (outside the Chinese mainland).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the domain name belongs in Resource Management. If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-atstuj3rtop****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseType: 'string',
      domain: 'string',
      instanceId: 'string',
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

