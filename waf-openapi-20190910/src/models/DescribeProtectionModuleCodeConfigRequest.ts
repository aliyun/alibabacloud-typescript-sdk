// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionModuleCodeConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The type of code to query. Set the value to **14**, which indicates region codes applicable to the region-level IP blacklist configuration of WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * 14
   */
  codeType?: number;
  /**
   * @remarks
   * The type of region code to query. Valid values:
   * - **0**: queries region codes for regions inside the Chinese mainland.
   * - **1**: queries region codes for regions outside the Chinese mainland.
   * 
   * If you do not specify this parameter, region codes of all types are queried.
   * 
   * @example
   * 0
   */
  codeValue?: number;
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
   * The region where the WAF instance resides. Valid values: cn-hangzhou for the Chinese mainland, and ap-southeast-1 for regions outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the website domain name belongs in Resource Management. If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      codeType: 'CodeType',
      codeValue: 'CodeValue',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeType: 'number',
      codeValue: 'number',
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

