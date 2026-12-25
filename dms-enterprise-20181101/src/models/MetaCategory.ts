// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MetaCategory extends $dara.Model {
  /**
   * @remarks
   * The ID of the category.
   * 
   * @example
   * 30000181325
   */
  categoryId?: number;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2024-08-13 10:02:02
   */
  createTime?: string;
  /**
   * @remarks
   * The category level. The root category is 1.
   * 
   * @example
   * 1
   */
  depth?: number;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The category name.
   * 
   * @example
   * default
   */
  name?: string;
  /**
   * @remarks
   * The user IDs of the owners. Multiple user IDs are separated by commas. You can obtain the UserId value by calling the [GetUser](https://help.aliyun.com/document_detail/147098.html) or [ListUsers](https://help.aliyun.com/document_detail/141938.html) operation.
   * >The parameter name for the user ID is UserId.
   */
  ownerIds?: number[];
  /**
   * @remarks
   * The nickname of the owner.
   */
  ownerNickNames?: string[];
  /**
   * @remarks
   * The parent category ID. This value is empty for the root category.
   * 
   * @example
   * 30000322682
   */
  parentCategoryId?: number;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * asdasdasda
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      createTime: 'CreateTime',
      depth: 'Depth',
      description: 'Description',
      name: 'Name',
      ownerIds: 'OwnerIds',
      ownerNickNames: 'OwnerNickNames',
      parentCategoryId: 'ParentCategoryId',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      createTime: 'string',
      depth: 'number',
      description: 'string',
      name: 'string',
      ownerIds: { 'type': 'array', 'itemType': 'number' },
      ownerNickNames: { 'type': 'array', 'itemType': 'string' },
      parentCategoryId: 'number',
      remark: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ownerIds)) {
      $dara.Model.validateArray(this.ownerIds);
    }
    if(Array.isArray(this.ownerNickNames)) {
      $dara.Model.validateArray(this.ownerNickNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

