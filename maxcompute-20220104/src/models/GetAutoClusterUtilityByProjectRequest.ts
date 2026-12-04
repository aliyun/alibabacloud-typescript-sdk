// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterUtilityByProjectRequest extends $dara.Model {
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
   * Specifies the scope of benefit statistics. A value of false specifies that the daily benefits from the latest batch of data are retrieved. A value of true specifies that the cumulative benefits after auto-clustering is applied are calculated. Default value: false.
   */
  sinceCreated?: boolean;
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
      schema: 'schema',
      sinceCreated: 'sinceCreated',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      schema: 'string',
      sinceCreated: 'boolean',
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

