// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyProtectionModuleModeRequest extends $dara.Model {
  /**
   * @remarks
   * The protection module. Valid values:
   * 
   * - **waf**: RegEx protection engine
   * 
   * - **dld**: big data deep learning engine
   * 
   * - **ac_cc**: CC attack protection
   * 
   * - **antifraud**: data risk control
   * 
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
   * The domain name that has been added to WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_elasticity-cn-0xldbqt****
   */
  instanceId?: string;
  /**
   * @remarks
   * The protection mode.
   * 
   * > The meaning of the **Mode** value varies depending on the specified protection module (**DefenseType**).
   * 
   * - RegEx protection engine (**waf**)
   *     - **0**: Block mode.
   *     - **1**: Warn mode.
   * - Big data deep learning engine (**dld**)
   *     - **0**: Warn mode.
   *     - **1**: Block mode.
   * - CC attack protection (**ac_cc**)
   *     - **0**: Protection mode.
   *     - **1**: Protection-emergency mode.
   * - Data risk control (**antifraud**)
   *     - **0**: Warn mode.
   *     - **1**: Block mode.
   *     - **2**: Strict block mode.
   * - Proactive defense (**normalized**)
   *     - **1**: Block mode.
   *     - **0**: Warn mode.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  mode?: number;
  /**
   * @remarks
   * The region where the WAF instance is deployed. Valid values:
   * 
   * - **cn-hangzhou**: Chinese mainland.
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
  static names(): { [key: string]: string } {
    return {
      defenseType: 'DefenseType',
      domain: 'Domain',
      instanceId: 'InstanceId',
      mode: 'Mode',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defenseType: 'string',
      domain: 'string',
      instanceId: 'string',
      mode: 'number',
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

