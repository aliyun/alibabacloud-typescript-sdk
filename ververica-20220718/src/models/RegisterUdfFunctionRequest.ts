// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegisterUdfFunctionRequest extends $dara.Model {
  /**
   * @remarks
   * The class name corresponding to the user-defined function.
   * 
   * This parameter is required.
   * 
   * @example
   * orderRank
   */
  className?: string;
  /**
   * @remarks
   * The function name. It is generally the same as the class name, but you can specify a custom name.
   * 
   * This parameter is required.
   * 
   * @example
   * orderRank
   */
  functionName?: string;
  /**
   * @remarks
   * The name of the JAR or Python file corresponding to the user-defined function.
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
      functionName: 'functionName',
      udfArtifactName: 'udfArtifactName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      className: 'string',
      functionName: 'string',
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

