// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyScaItemRequest extends $dara.Model {
  /**
   * @remarks
   * The type of Asset Fingerprints to query. Default value: **sca**. Valid values:
   * 
   * - **sca**: middleware
   * - **sca_database**: database
   * - **sca_web**: web service
   * 
   * > If you do not specify the Settings for this parameter, the default value **sca** is used, which indicates that middleware Asset Fingerprints information is queried.
   * 
   * @example
   * sca
   */
  biz?: string;
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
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
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging in a paged query.
   * > Do not leave PageSize empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The content to query. The content you need to enter varies based on the value of **SearchItem**:
   * - If **SearchItem** is set to **name**, enter the name of the asset fingerprint.
   * - If **SearchItem** is set to **type**, select the type of the asset fingerprint to query. Valid values:   
   *     - **system_service**: system service
   *     - **software_library**: software library
   *     - **docker_component**: container component
   *     - **database**: database
   *     - **web_container**: web container
   *     - **jar**: JAR package
   *     - **web_framework**: web framework  
   * 
   * > The **SearchItem** and **SearchInfo** parameters must be used together. By specifying both parameters (specifying only one is invalid), you can view all data of asset fingerprints with a specified name or type.
   * 
   * @example
   * system_service
   */
  searchInfo?: string;
  /**
   * @remarks
   * The type of the search condition. Valid values:
   * - **name**: the name of the middleware, database, or web service.
   * - **type**: the type of the middleware, database, or web service.
   * 
   * > The **SearchItem** and **SearchInfo** parameters must be used together. By specifying both parameters (specifying only one is invalid), you can view all data of asset fingerprints with a specified name or type.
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

