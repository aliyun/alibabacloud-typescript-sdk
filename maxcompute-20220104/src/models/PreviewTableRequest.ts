// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PreviewTableRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of rows to return for the preview. Default value: 10. The value cannot exceed the upper limit configured on the server.
   * 
   * @example
   * 10
   */
  maxItem?: number;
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
      maxItem: 'maxItem',
      schemaName: 'schemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxItem: 'number',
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

