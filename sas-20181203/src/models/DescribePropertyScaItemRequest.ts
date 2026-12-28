// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyScaItemRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the type of asset fingerprint to query. Default value: **sca**. Valid values:
   * 
   * - **sca**: middleware
   * - **sca_database**: database
   * - **sca_web**: web service
   * 
   * > If you do not specify this parameter, the default value **sca** is used, which indicates that middleware in Asset Fingerprints is queried.
   * 
   * @example
   * sca
   */
  biz?: string;
  /**
   * @remarks
   * Specifies the page number of the page to return. Default value: **1**, which indicates the first page.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether to forcibly refresh the data to be queried. Valid values:
   * - **true**: forcibly refreshes the data.
   * - **false**: does not forcibly refresh the data.
   * 
   * @example
   * false
   */
  forceFlush?: boolean;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paged query.
   * > We recommend that you specify a value for PageSize during paging.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies the search content. You must enter different search content based on the value of **SearchItem**:
   * - If **SearchItem** is set to **name**, you must enter the name of the asset fingerprint.
   * - If **SearchItem** is set to **type**, you must select the type of the asset fingerprint to query. Valid values:   
   *     - **system_service**: system service
   *     - **software_library**: software library
   *     - **docker_component**: container component
   *     - **database**: database
   *     - **web_container**: web container
   *     - **jar**: JAR package
   *     - **web_framework**: web framework  
   * 
   * > You must use **SearchItem** and **SearchInfo** together. By specifying both parameters, you can view all data of Asset Fingerprints that match the specified name or type. Specifying only one of the parameters does not take effect.
   * 
   * @example
   * system_service
   */
  searchInfo?: string;
  /**
   * @remarks
   * Specifies the type of the search condition. Valid values:
   * - **name**: the name of the middleware, database, or web service.
   * - **type**: the type of the middleware, database, or web service.
   * 
   * > You must use **SearchItem** and **SearchInfo** together. By specifying both parameters, you can view all data of Asset Fingerprints that match the specified name or type. Specifying only one of the parameters does not take effect.
   * 
   * @example
   * type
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

