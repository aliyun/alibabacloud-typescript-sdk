// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMetaCategoryRequest extends $dara.Model {
  /**
   * @remarks
   * The category ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30000181325
   */
  categoryId?: number;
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
   * The updated category name.
   * 
   * @example
   * Test template
   */
  name?: string;
  /**
   * @remarks
   * The user IDs of the owners. Separate multiple user IDs with commas (,). You can call the [GetUser](https://help.aliyun.com/document_detail/147098.html) or [ListUsers](https://help.aliyun.com/document_detail/141938.html) operation to obtain the value of UserId.
   * >The parameter name for the user ID is UserId.
   */
  ownerIds?: number[];
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * ouyanglong
   */
  remark?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 23****
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      description: 'Description',
      name: 'Name',
      ownerIds: 'OwnerIds',
      remark: 'Remark',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      description: 'string',
      name: 'string',
      ownerIds: { 'type': 'array', 'itemType': 'number' },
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

