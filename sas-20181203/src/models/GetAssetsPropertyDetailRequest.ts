// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAssetsPropertyDetailRequestSearchCriteriaList extends $dara.Model {
  /**
   * @remarks
   * The name of the condition to query. Valid values:
   * - **remarkItemName**: the name of the aggregation item for Asset Fingerprints. Fuzzy match is supported.
   * 
   * 
   * > - If **Biz** is set to **web_server**, **remarkItemName** specifies that the search condition is the domain name.
   * > - If **Biz** is set to **lkm**, **remarkItemName** specifies that the search condition is the module name.
   * > - If **Biz** is set to **autorun**, **remarkItemName** specifies that the search condition is the path of the startup item.
   * 
   * @example
   * remarkItemName
   */
  name?: string;
  /**
   * @remarks
   * The value of the condition.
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
   * - **web_server**: website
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
   * The token that marks the position from which to start reading. If this parameter is left empty, the reading starts from the beginning.
   * 
   * > You do not need to specify this parameter for the first call. The response to the first call contains the NextToken value for the second call. The response to each subsequent call contains the NextToken value for the next call.
   * 
   * @example
   * 71640f04f6e7b49764c8d08ae170xxxx
   */
  nextToken?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page for a paged query. The default number of entries returned per page for paging is 20. If this parameter is left empty, 20 entries are returned.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The server name or IP address.
   * 
   * @example
   * 1.2.XX.XX
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud accounts) in the resource folder.
   * > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The collection of conditions for querying Asset Fingerprints details.
   */
  searchCriteriaList?: GetAssetsPropertyDetailRequestSearchCriteriaList[];
  /**
   * @remarks
   * Specifies whether to use the NextToken method to retrieve the vulnerability list. If you use this method, TotalCount is not returned. Valid values:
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
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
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
      resourceDirectoryAccountId: 'number',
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

