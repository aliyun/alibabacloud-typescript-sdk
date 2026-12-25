// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCategoryMountedTablesRequest extends $dara.Model {
  /**
   * @remarks
   * The category ID. Typically, set this parameter to L1. The response recursively includes all mounted tables under this category and its descendant categories.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  categoryId?: number;
  /**
   * @remarks
   * The database ID used to filter results. This parameter is optional.
   * 
   * @example
   * 66317185
   */
  dbId?: number;
  /**
   * @remarks
   * The pagination offset. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 100. Maximum value: 500.
   * 
   * @example
   * 100
   */
  size?: number;
  /**
   * @remarks
   * The tenant ID.
   * > Move the pointer over the profile picture in the upper-right corner of the console to view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 10****
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      dbId: 'DbId',
      offset: 'Offset',
      size: 'Size',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      dbId: 'number',
      offset: 'number',
      size: 'number',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

