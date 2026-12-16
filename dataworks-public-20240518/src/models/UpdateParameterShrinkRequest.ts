// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateParameterShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * This is a test parameter
   */
  description?: string;
  /**
   * @remarks
   * The ID of the parameter to be updated. You can obtain the ID from the `PagingInfo.Parameters[].Id` field in the response of the [ListParameters](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListParameters) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The account ID of the owner.
   * 
   * @example
   * 123456789
   */
  owner?: string;
  /**
   * @remarks
   * The property configurations of the parameter values to be updated. You can omit this parameter if you only update the owner or description. If you specify `Prod`, the value cannot be empty. If the same environment is specified multiple times, the last item is used.
   */
  propertiesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      id: 'Id',
      owner: 'Owner',
      propertiesShrink: 'Properties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'number',
      owner: 'string',
      propertiesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

