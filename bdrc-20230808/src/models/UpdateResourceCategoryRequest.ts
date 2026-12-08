// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateResourceCategoryRequest extends $dara.Model {
  /**
   * @remarks
   * The resource categorization ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rc-123****7890
   */
  resourceCategoryId?: string;
  /**
   * @remarks
   * The resource categorization name. Optional. If this parameter is not specified, the resource categorization name is not modified. The name of the default resource categorization cannot be modified.
   * 
   * @example
   * My***ResourceCategory
   */
  resourceCategoryName?: string;
  /**
   * @remarks
   * The resource matcher. Optional. If this parameter is not specified, the matching rule is not modified. The format is the same as the ResourceMatcher parameter of the CreateResourceCategory operation.
   * 
   * @example
   * {
   *    "type": "BOOL",
   *    "operator": "AND",
   *    "values": [
   *      {
   *        "type": "TAG",
   *        "operator": "EQUAL",
   *        "key": "key0",
   *        "values": [
   *          "value0"
   *        ]
   *      },
   *      {
   *        "type": "TAG",
   *        "operator": "KEY_EXIST",
   *        "key": "key1"
   *      },
   *      {
   *        "type": "TAG",
   *        "operator": "KEY_EXIST_NOT_EQUAL",
   *        "key": "key2",
   *        "values": [
   *          "value2-wrong"
   *        ]
   *      }
   *    ]
   *  }
   */
  resourceMatcher?: string;
  static names(): { [key: string]: string } {
    return {
      resourceCategoryId: 'ResourceCategoryId',
      resourceCategoryName: 'ResourceCategoryName',
      resourceMatcher: 'ResourceMatcher',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceCategoryId: 'string',
      resourceCategoryName: 'string',
      resourceMatcher: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

