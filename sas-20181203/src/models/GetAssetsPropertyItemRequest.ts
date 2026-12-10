// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAssetsPropertyItemRequest extends $dara.Model {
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
   * The page number of the page to return. Default value: **1**, which indicates the first page.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether to forcibly refresh the data to be queried. Valid values:
   * - **true**: Forcibly refreshes the data.
   * - **false**: Does not forcibly refresh the data.
   * 
   * @example
   * false
   */
  forceFlush?: boolean;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - zh: Chinese.
   * - en: English.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page during paging in a paged query. The default number of entries per page is 20. If the PageSize parameter is left empty, 20 entries are returned by default.
   * > We recommend that you specify a value for PageSize.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The content to query. You must enter different query content based on the value of **SearchItem**:
   * - If **SearchItem** is set to **domain**, enter the domain name of the Asset Fingerprints.
   * - If **SearchItem** is set to **module_name**, enter the module name of the Asset Fingerprints.
   * - If **SearchItem** is set to **path**, enter the path of the startup item for the Asset Fingerprints.
   * 
   * > You must use **SearchItem** and **SearchInfo** together. By specifying both parameters at the same time (Settings for only one parameter is invalid), you can view all data of the Asset Fingerprints with the specified name.
   * 
   * @example
   * /lib/systemd/s****
   */
  searchInfo?: string;
  /**
   * @remarks
   * The Settings for the conditional search type. You can specify different aggregation search conditions based on the **Biz** parameter. Valid values:
   * - If **Biz** is set to **web_server**, **SearchItem** supports the following search conditions:
   *     - **domain**: domain name
   * - If **Biz** is set to **lkm**, **SearchItem** supports the following search conditions:
   *     - **module_name**: module name
   * - If **Biz** is set to **autorun**, **SearchItem** supports the following search conditions:
   *     - **path**: path of the startup item
   * > You must use **SearchItem** and **SearchInfo** together. By specifying both parameters at the same time (Settings for only one parameter is invalid), you can view all data of the Asset Fingerprints with the specified name.
   * 
   * @example
   * path
   */
  searchItem?: string;
  static names(): { [key: string]: string } {
    return {
      biz: 'Biz',
      currentPage: 'CurrentPage',
      forceFlush: 'ForceFlush',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      searchInfo: 'SearchInfo',
      searchItem: 'SearchItem',
    };
  }

  static types(): { [key: string]: any } {
    return {
      biz: 'string',
      currentPage: 'number',
      forceFlush: 'boolean',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      searchInfo: 'string',
      searchItem: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

