// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFunctionInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the target schema.
   * 
   * @example
   * example_schema
   */
  schemaName?: string;
  static names(): { [key: string]: string } {
    return {
      schemaName: 'schemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      schemaName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

