// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Schema } from "./Schema";


export class TableSchema extends $dara.Model {
  /**
   * @remarks
   * The ID of the collection operator corresponding to the result table.
   * 
   * @example
   * 7b9d2965-0716-46d3-b0c2-673e245943a2
   */
  collectSinkOperatorId?: string;
  /**
   * @remarks
   * The structural information of the result table, such as columns and data types.
   */
  schema?: Schema;
  /**
   * @remarks
   * The name of the result table.
   * 
   * @example
   * orders
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      collectSinkOperatorId: 'collectSinkOperatorId',
      schema: 'schema',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectSinkOperatorId: 'string',
      schema: Schema,
      tableName: 'string',
    };
  }

  validate() {
    if(this.schema && typeof (this.schema as any).validate === 'function') {
      (this.schema as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

