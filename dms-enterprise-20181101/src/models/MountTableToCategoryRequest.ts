// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MountTableToCategoryRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the target leaf category. This parameter and CategoryPath are mutually exclusive, and CategoryId takes precedence. You can call the ListAssetCategories operation to query the ID. If neither CategoryId nor CategoryPath is specified, the table is only unmounted from its existing categories.
   * 
   * @example
   * 123
   */
  categoryId?: number;
  /**
   * @remarks
   * The path of the target category. Separate levels with forward slashes (/). The system locates existing categories level by level, up to four levels deep. The final category must be a leaf category.
   * 
   * @example
   * Business domain/Transaction/Order
   */
  categoryPath?: string;
  /**
   * @remarks
   * Specifies whether to create the categories in the CategoryPath level by level if they do not exist. Default value: false. If this parameter is set to false and the categories do not exist, a 404 error is returned to prevent accidental creation of categories due to incorrect paths.
   * 
   * @example
   * false
   */
  createMissingCategory?: boolean;
  /**
   * @remarks
   * The database ID. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the database ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1***
   */
  dbId?: string;
  /**
   * @remarks
   * The ID of the starting parent category for CategoryPath. If you leave this parameter empty, the search starts from the root category.
   * 
   * @example
   * 100
   */
  parentCategoryId?: number;
  /**
   * @remarks
   * The table name.
   * 
   * This parameter is required.
   * 
   * @example
   * order_info
   */
  tableName?: string;
  /**
   * @remarks
   * The tenant ID. You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      categoryPath: 'CategoryPath',
      createMissingCategory: 'CreateMissingCategory',
      dbId: 'DbId',
      parentCategoryId: 'ParentCategoryId',
      tableName: 'TableName',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      categoryPath: 'string',
      createMissingCategory: 'boolean',
      dbId: 'string',
      parentCategoryId: 'number',
      tableName: 'string',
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

