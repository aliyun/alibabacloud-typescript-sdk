// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeAiFunctionAsyncRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  functionVersion?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  inputs?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      functionVersion: 'functionVersion',
      inputs: 'inputs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      functionVersion: 'string',
      inputs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.inputs) {
      $dara.Model.validateMap(this.inputs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

