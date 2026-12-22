// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDomainListRequest extends $dara.Model {
  /**
   * @remarks
   * The domain name to query.
   * 
   * You can specify this parameter to check whether a domain name is added to WAF protection by using prefix matching.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The domain names to query.
   * 
   * You can specify this parameter to check whether multiple domain names are added to WAF protection by using fuzzy match.
   * 
   * @example
   * example.com
   */
  domainNames?: string[];
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstanceInfo](https://help.aliyun.com/document_detail/140857.html) operation to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf-cn-7pp26f1****
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of domain names to query. Valid values:
   * 
   * - **0** (default): Queries all domain names, including exact domain names and wildcard domain names.
   * - **1**: Queries only exact domain names.
   * 
   * @example
   * 0
   */
  isSub?: number;
  /**
   * @remarks
   * The number of the page to return for a paged query when paging is used. Default value: **1**, which indicates the first page.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page for a paged query when paging is used. Default value: **10**, which indicates 10 entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
   * The ID of the resource group to which the WAF instance belongs in Resource Management. By default, this parameter is empty, which indicates the default resource group.
   * 
   * For more information about resource groups, see [Create a resource group](https://help.aliyun.com/document_detail/94485.html).
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      domainName: 'DomainName',
      domainNames: 'DomainNames',
      instanceId: 'InstanceId',
      isSub: 'IsSub',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainName: 'string',
      domainNames: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      isSub: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.domainNames)) {
      $dara.Model.validateArray(this.domainNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

