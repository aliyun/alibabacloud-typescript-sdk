// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MoveResourceGroupRequest extends $dara.Model {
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
   * The ID of the resource group to which you want to move the WAF resource.
   * 
   * After you create a resource group in Resource Management, a unique identifier is generated for the resource group, which is the resource group ID (ResourceGroupId).
   * 
   * You can view all resource group IDs on the **Resource Group** page in the [Resource Management console](https://resourcemanager.console.aliyun.com/resource-groups), or call the [ListResourceGroups](https://help.aliyun.com/document_detail/158855.html) operation provided by Resource Management to query all resource group IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * rg-atstuj3rtop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The ID of the WAF resource to move.
   * 
   * After you configure a Website Config for a domain name in WAF, the domain name represents a WAF resource. A WAF resource uses a resource ID (ResourceId) as its unique identity in Resource Management. The resource ID of a WAF resource is in the format of `<InstanceId>~<Domain>`:
   * 
   * - `<InstanceId>` specifies the ID of the current WAF instance. You can invoke the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation in the WAF API to query the ID of the current WAF instance.
   * 
   * - `<Domain>` specifies the website domain name that is added to the WAF instance for protection. You can invoke the [DescribeDomainList](https://help.aliyun.com/document_detail/255880.html) operation in the WAF API to query all domain names added to the WAF instance for protection.
   * 
   * - `<InstanceId>` and `<Domain>` are connected by `~` to form the resource ID of the WAF domain name resource.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-09k1rd5****~www.example.com
   */
  resourceId?: string;
  /**
   * @remarks
   * The type of the WAF resource. Set the value to **domain**, which indicates that the WAF resource type is domain name only.
   * 
   * This parameter is required.
   * 
   * @example
   * domain
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      resourceGroupId: 'string',
      resourceId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

