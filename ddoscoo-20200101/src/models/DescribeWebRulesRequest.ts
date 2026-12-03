// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWebRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The CNAME address to query.
   * 
   * @example
   * kzmk7b8tt351****.aliyunddos1014****
   */
  cname?: string;
  /**
   * @remarks
   * The domain name of the website to query.
   * 
   * > The domain name must be configured with a forwarding rule for website services. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names that are configured with forwarding rules for website services.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * The IDs of the Anti-DDoS Pro or Anti-DDoS Premium instances to query.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The page number for the current page in a paging query. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of forwarding rules to return on each page in a paging query. Valid values: **1** to **10**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The query match mode. Valid values:
   * - **fuzzy**: Fuzzy match. This is the default value.
   * - **exact**: Exact match.
   * 
   * @example
   * exact
   */
  queryDomainPattern?: string;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Pro or Anti-DDoS Premium instance belongs in Resource Management.
   * 
   * If you do not specify this parameter, the default resource group is used.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      cname: 'Cname',
      domain: 'Domain',
      instanceIds: 'InstanceIds',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      queryDomainPattern: 'QueryDomainPattern',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cname: 'string',
      domain: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      pageNumber: 'number',
      pageSize: 'number',
      queryDomainPattern: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

