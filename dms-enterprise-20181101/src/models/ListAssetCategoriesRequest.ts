// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssetCategoriesRequest extends $dara.Model {
  /**
   * @remarks
   * The parent folder ID to start from. Leave this parameter empty to start from the root folder.
   * 
   * @example
   * 100
   */
  parentCategoryId?: number;
  /**
   * @remarks
   * The tenant ID.
   * > You can view the tenant ID by hovering over the profile icon in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      parentCategoryId: 'ParentCategoryId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parentCategoryId: 'number',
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

