// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListImageRegistryExtraRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image registry.
   * >You can call the [PageImageRegistry](~~PageImageRegistry~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 25363
   */
  registryId?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      registryId: 'RegistryId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      registryId: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

