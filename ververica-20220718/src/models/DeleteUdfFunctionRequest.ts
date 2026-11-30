// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUdfFunctionRequest extends $dara.Model {
  /**
   * @remarks
   * The class name of the custom function.
   * 
   * This parameter is required.
   * 
   * @example
   * Category
   */
  className?: string;
  /**
   * @remarks
   * The name of the custom function resource associated with the custom function to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * test-udf
   */
  udfArtifactName?: string;
  static names(): { [key: string]: string } {
    return {
      className: 'className',
      udfArtifactName: 'udfArtifactName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      className: 'string',
      udfArtifactName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

