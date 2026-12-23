// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyProductRequest extends $dara.Model {
  /**
   * @remarks
   * The brief description of the project.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The project name. The name must be 1 to 30 characters in length and can contain Chinese characters, uppercase and lowercase letters, digits, and underscores (_).
   * 
   * This parameter is required.
   * 
   * @example
   * My Workspace
   */
  name?: string;
  /**
   * @remarks
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
   */
  productId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      productId: 'ProductId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      productId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

