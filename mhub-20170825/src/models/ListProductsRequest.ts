// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProductsRequest extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  offset?: number;
  /**
   * @remarks
   * The page number to query.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of items to return on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The keyword used to perform a fuzzy search by project name.
   * 
   * @example
   * My Project
   */
  productName?: string;
  /**
   * @remarks
   * The search keyword for project names, used to perform a fuzzy search on the project list.
   * 
   * @example
   * demo_project
   */
  searchKeyWord?: string;
  /**
   * @remarks
   * Specifies whether to enable simplified query.
   * 
   * - true: Simplified query is enabled. The encodedIcon and Platforms fields are not returned.
   * - false: Simplified query is disabled. All fields are returned.
   * 
   * @example
   * false
   */
  simple?: boolean;
  /**
   * @remarks
   * - The number of items to display on each page.
   * - Valid values: 1 to 100.
   * 
   * @example
   * 20
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'Offset',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      productName: 'ProductName',
      searchKeyWord: 'SearchKeyWord',
      simple: 'Simple',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      pageNum: 'number',
      pageSize: 'number',
      productName: 'string',
      searchKeyWord: 'string',
      simple: 'boolean',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

