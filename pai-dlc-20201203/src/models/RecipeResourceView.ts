// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RecipeSpec } from "./RecipeSpec";


export class RecipeResourceView extends $dara.Model {
  /**
   * @remarks
   * The resource pool row ID.
   * 
   * @example
   * 1001
   */
  resourceId?: number;
  /**
   * @remarks
   * The resource pool type. Valid values: train and eval.
   * 
   * @example
   * train
   */
  resourceType?: string;
  /**
   * @remarks
   * The list of resource specifications. It uses the CustomJob resource shape (isomorphic to the open_struct_RecipeSpec input parameter) and returns the stored values.
   * 
   * @example
   * [{"PodCount":1,"CPU":"4","Memory":"8Gi","GPU":"1","GPUType":"A100","QuotaId":"quotag2uo09dyp40"}]
   */
  specs?: RecipeSpec[];
  static names(): { [key: string]: string } {
    return {
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
      specs: 'Specs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: 'number',
      resourceType: 'string',
      specs: { 'type': 'array', 'itemType': RecipeSpec },
    };
  }

  validate() {
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

