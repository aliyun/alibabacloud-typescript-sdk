// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomAssetColumn extends $dara.Model {
  /**
   * @remarks
   * The name of the field in the source table.
   * 
   * @example
   * user_id
   */
  name?: string;
  /**
   * @remarks
   * The data type string of the field in the source table, such as STRING, BIGINT, INT, or DOUBLE.
   * 
   * @example
   * STRING
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

