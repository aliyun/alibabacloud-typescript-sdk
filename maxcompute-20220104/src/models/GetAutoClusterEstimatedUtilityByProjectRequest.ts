// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterEstimatedUtilityByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The date of the analysis batch, in the yyyyMMdd format. If this parameter is not specified, the latest batch of the corresponding dataset is used.
   * 
   * @example
   * 20251123
   */
  date?: string;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * sales
   */
  schema?: string;
  /**
   * @remarks
   * The name of the MaxCompute table.
   * 
   * @example
   * order_detail
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      date: 'date',
      schema: 'schema',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      schema: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

