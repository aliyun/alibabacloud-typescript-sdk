// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMetaCategoryRequest extends $dara.Model {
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
   * This parameter is required.
   * 
   * @example
   * default
   */
  name?: string;
  /**
   * @remarks
   * The user IDs of the owners. Separate multiple user IDs with commas (,). You can call the [GetUser](https://help.aliyun.com/document_detail/147098.html) or [ListUsers](https://help.aliyun.com/document_detail/141938.html) operation to obtain the value of UserId.
   * > The parameter name for the user ID is UserId.
   */
  ownerIds?: number[];
  /**
   * @remarks
   * The ID of the parent category. A new category is created under this parent category. If this parameter is left empty, a first-level category is created.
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
   * 21212
   */
  remark?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      ownerIds: 'OwnerIds',
      parentCategoryId: 'ParentCategoryId',
      remark: 'Remark',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      ownerIds: { 'type': 'array', 'itemType': 'number' },
      parentCategoryId: 'number',
      remark: 'string',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ownerIds)) {
      $dara.Model.validateArray(this.ownerIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

