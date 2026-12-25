// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInventoryJobRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON string of the inventory parameters.
   * 
   * | Parameter | Type | Required | Description |
   * |--------|------|------|------|
   * | `instanceIds` | `List<Integer>` | No | The list of instance IDs selected for the inventory. |
   * | `dbIds` | `List<Integer>` | No | The list of database IDs selected for the inventory. |
   * | `tableIds` | `Map<Integer, List<String>>` | No | The list of tables selected for the inventory. The key is the database ID, and the value is the list of table names in the database. |
   * 
   * @example
   * {
   *     "instanceIds": [1],
   *     "dbIds": [2],
   *     "tableIds": {
   *         "3": [
   *             "table"
   *         ]
   *     }
   * }
   */
  param?: string;
  static names(): { [key: string]: string } {
    return {
      param: 'Param',
    };
  }

  static types(): { [key: string]: any } {
    return {
      param: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

