// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeResourceGroupInput extends $dara.Model {
  /**
   * @remarks
   * The ID of the new resource group.
   * 
   * @example
   * rg-fxs0eyvcvb9s8ne
   */
  newResourceGroupId?: string;
  /**
   * @remarks
   * The ID of the resource to be transferred.
   * 
   * @example
   * mpsttet-pkuwg0-gj-up-3634676511
   */
  resourceId?: string;
  /**
   * @remarks
   * The name of the resource type. For functions in Function Compute 3.0, the resource type is ALIYUN::FC::FUNCTION, which can be abbreviated as function.
   * 
   * @example
   * function
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      newResourceGroupId: 'NewResourceGroupId',
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      newResourceGroupId: 'string',
      resourceId: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

