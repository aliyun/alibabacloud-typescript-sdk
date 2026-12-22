// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyUserWafLogStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the WAF instance.
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-mp9153****
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of storage region where logs are stored. If you do not specify this parameter, Simple Log Service for WAF is enabled in storage region where the WAF instance resides.
   * - **cn-hangzhou**: log storage region where Simple Log Service for WAF is enabled for WAF instances in the Chinese mainland.
   * - **ap-southeast-1**: log storage region where Simple Log Service for WAF is enabled for WAF instances outside the Chinese mainland.
   * 
   * > You can call the [DescribeUserSlsLogRegions](https://help.aliyun.com/document_detail/2712598.html) operation to query storage regions available for log storage.
   * 
   * @example
   * cn-beijing
   */
  logRegionId?: string;
  /**
   * @remarks
   * The enabling status of Simple Log Service for WAF. Valid values:
   * - **0**: Indicates the shutdown of Simple Log Service for WAF.
   * - **1**: Enables Simple Log Service for WAF.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  logStatus?: number;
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
   * The ID of the Alibaba Cloud resource group.
   * 
   * @example
   * rg-acfm***q
   */
  resourceManagerResourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      logRegionId: 'LogRegionId',
      logStatus: 'LogStatus',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      logRegionId: 'string',
      logStatus: 'number',
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

