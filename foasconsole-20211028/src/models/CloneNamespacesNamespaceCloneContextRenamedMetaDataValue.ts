// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CloneNamespacesNamespaceCloneContextRenamedMetaDataValue extends $dara.Model {
  /**
   * @remarks
   * The original name of the metadata object.
   * 
   * @example
   * example-catalog
   */
  originalName?: string;
  /**
   * @remarks
   * The new name of the metadata object in the target project namespace.
   * 
   * @example
   * example-catalog-copy
   */
  newName?: string;
  static names(): { [key: string]: string } {
    return {
      originalName: 'OriginalName',
      newName: 'NewName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      originalName: 'string',
      newName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

