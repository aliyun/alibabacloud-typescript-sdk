// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainBasicConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The access mode of the domain name. This parameter is used to query domain configurations that are added to WAF for protection by using the specified access mode. Valid values:
   * 
   * - **waf-cloud-dns**: CNAME access.
   * - **waf-cloud-native**: transparent access.
   * 
   * If you do not specify this parameter, all domain configurations are queried.
   * 
   * @example
   * waf-cloud-dns
   */
  accessType?: string;
  /**
   * @remarks
   * The origin server type. This parameter is used to query domain configurations that are added to WAF for protection in transparent access mode by using the specified origin server type. Valid values:
   * - **0**: ECS instance.
   * - **1**: CLB instance.
   * - **2**: ALB instance.
   * 
   * If you do not specify this parameter, all domain configurations are queried.
   * 
   * @example
   * 0
   */
  cloudNativeProductId?: number;
  /**
   * @remarks
   * The keyword of the domain name. This parameter is used to query domain configurations that contain the specified keyword.
   * 
   * If you do not specify this parameter, all domain configurations are queried.
   * 
   * @example
   * aliyundoc
   */
  domainKey?: string;
  /**
   * @remarks
   * The ID of the WAF instance.
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the current WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-tl32ast****
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number for a paging query. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page for a paging query. Default value: **10**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
   * The ID of the resource group to which the website domain belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      accessType: 'AccessType',
      cloudNativeProductId: 'CloudNativeProductId',
      domainKey: 'DomainKey',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessType: 'string',
      cloudNativeProductId: 'number',
      domainKey: 'string',
      instanceId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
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

