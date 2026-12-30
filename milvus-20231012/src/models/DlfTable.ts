// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DlfTable extends $dara.Model {
  /**
   * @example
   * Test table
   */
  description?: string;
  /**
   * @example
   * oss://bucket/path
   */
  location?: string;
  /**
   * @example
   * PAIMON
   */
  tableFormat?: string;
  /**
   * @example
   * my_table
   */
  tableName?: string;
  /**
   * @example
   * MANAGED
   */
  tableType?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      location: 'location',
      tableFormat: 'tableFormat',
      tableName: 'tableName',
      tableType: 'tableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      location: 'string',
      tableFormat: 'string',
      tableName: 'string',
      tableType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

