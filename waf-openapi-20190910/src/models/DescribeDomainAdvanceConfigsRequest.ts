// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainAdvanceConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The domain names whose configuration details you want to query. You can specify multiple domain names at a time. Separate multiple domain names with commas (,).
   * 
   * > You can call the [DescribeDomainList](https://help.aliyun.com/document_detail/255880.html) operation to query all domain names that are added to WAF for protection.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyundoc.com
   */
  domainList?: string;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-2r427ng****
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
   * The ID of the resource group to which the website domain name belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-atstuj3rtop****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      domainList: 'DomainList',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainList: 'string',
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

