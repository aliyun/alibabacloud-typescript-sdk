// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDiscoveryAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * The asset category. Valid values:
   * - **0**: Subdomain.
   * - **1**: IP address.
   * - **2**: Certificate.
   * - **3**: Domain name details.
   * - **4**: IP address details.
   * - **5**: Cloud resource.
   * - **6**: Cloud asset associated with an IP address.
   * - **7**: Website. For domain name resources with values from 20 to 24, use the GetDiscoveryAsset operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  category?: number;
  /**
   * @remarks
   * The filter conditions. This parameter is a JSON array string. Each element contains name, value, and logicalExp (AND or OR, default is AND). The supported name values vary based on the Category. In the subdomain scenario, supported names include Scope, Source, Status, SubDomain, RootDomain, RelatedIp, Reg, CreateTime, ExpireTime, Grouped, OrderBy, Order, TagIdList, and IdList. In other scenarios, supported names include RootDomain, SubDomain, RelatedIp, IP, Port, ISP, Status, LicenseStatus, CreateTime, ExpireTime, OrderBy, Order, InstanceId, TagIdList, WebUrl, and WebName. The value for CreateTime and ExpireTime is a binary array of start and end millisecond timestamps.
   * 
   * @example
   * [{"name":"SubDomain","value":"www.example.test"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The current page number for pagination. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether to group assets by root domain name. The server in the current version does not consume this parameter. The actual grouping is controlled by the Grouped condition in Criteria.
   */
  groupByRoot?: boolean;
  /**
   * @remarks
   * The language type for the request and response messages. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries to return on each page for pagination. Valid values: 1 to 200. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      groupByRoot: 'GroupByRoot',
      lang: 'Lang',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'number',
      criteria: 'string',
      currentPage: 'number',
      groupByRoot: 'boolean',
      lang: 'string',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

