// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteMaterializedViewRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the schema to which the materialized view belongs.
   * 
   * @example
   * default
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

