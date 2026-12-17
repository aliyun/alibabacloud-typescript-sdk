// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteOptimizationProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to retain the self-managed exclusive datasets and data of the project.
   * 
   * @example
   * false
   */
  retainData?: boolean;
  static names(): { [key: string]: string } {
    return {
      retainData: 'retainData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      retainData: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

