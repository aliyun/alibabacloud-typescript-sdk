// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomAssetColumn extends $dara.Model {
  /**
   * @remarks
   * 源表中的字段名称。
   * 
   * @example
   * user_id
   */
  name?: string;
  /**
   * @remarks
   * 源表字段的数据类型字符串（例如 STRING、BIGINT、INT、DOUBLE 等）。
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

