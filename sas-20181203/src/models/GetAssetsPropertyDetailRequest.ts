// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAssetsPropertyDetailRequestSearchCriteriaList extends $dara.Model {
  /**
   * @remarks
   * The name of the search criterion. Valid values:
   * - **remarkItemName**: the name of the aggregation item for Asset Fingerprints. Fuzzy match is supported.
   * 
   * 
   * > - If **Biz** is set to **web_server**, **remarkItemName** specifies the domain name.
   * > - If **Biz** is set to **lkm**, **remarkItemName** specifies the module name.
   * > - If **Biz** is set to **autorun**, **remarkItemName** specifies the path of the startup item.
   * 
   * @example
   * remarkItemName
   */
  name?: string;
  /**
   * @remarks
   * The value of the search criterion.
   * 
   * @example
   * virtio
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAssetsPropertyDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The type of Asset Fingerprints to query. Default value: **sca**. Valid values:
   * 
   * - **lkm**: kernel module
   * - **autorun**: startup item
   * - **web_server**: web site
   * 
   * This parameter is required.
   * 
   * @example
   * lkm
   */
  biz?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the aggregation item for Asset Fingerprints to query.
   * > Invoke the [GetAssetsPropertyItem](~~GetAssetsPropertyItem~~) operation to obtain this parameter.
   * 
   * @example
   * virtio
   */
  itemName?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The token that marks the starting position of the current read operation. If this parameter is left empty, the read operation starts from the beginning.
   * 
   * > You do not need to specify this parameter for the first call. The response to the first call contains the NextToken value for the second call, and the response to each subsequent call contains the NextToken value for the next call.
   * 
   * @example
   * 71640f04f6e7b49764c8d08ae170xxxx
   */
  nextToken?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paged query. Default value: 20. If this parameter is left empty, 20 entries are returned on each page during paging.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The name or IP address of the server.
   * 
   * @example
   * 1.2.XX.XX
   */
  remark?: string;
  /**
   * @remarks
   * The collection of search criteria for querying Asset Fingerprints details.
   */
  searchCriteriaList?: GetAssetsPropertyDetailRequestSearchCriteriaList[];
  /**
   * @remarks
   * Specifies whether to use the NextToken method to retrieve list data. If you use this parameter, TotalCount is not returned. Valid values:
   * 
   * - **true**: uses the NextToken method.
   * - **false**: does not use the NextToken method.
   * 
   * @example
   * true
   */
  useNextToken?: boolean;
  /**
   * @remarks
   * The UUID of the asset to query.
   * > Call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain this parameter.
   * 
   * @example
   * 38f72ea4-4c9f-4df1-bc6c-0f267614****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      biz: 'Biz',
      currentPage: 'CurrentPage',
      itemName: 'ItemName',
      lang: 'Lang',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      remark: 'Remark',
      searchCriteriaList: 'SearchCriteriaList',
      useNextToken: 'UseNextToken',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      biz: 'string',
      currentPage: 'number',
      itemName: 'string',
      lang: 'string',
      nextToken: 'string',
      pageSize: 'number',
      remark: 'string',
      searchCriteriaList: { 'type': 'array', 'itemType': GetAssetsPropertyDetailRequestSearchCriteriaList },
      useNextToken: 'boolean',
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.searchCriteriaList)) {
      $dara.Model.validateArray(this.searchCriteriaList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

