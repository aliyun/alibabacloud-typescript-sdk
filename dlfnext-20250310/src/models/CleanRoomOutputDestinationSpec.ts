// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomOutputDestinationSpec extends $dara.Model {
  /**
   * @remarks
   * 创建者账号下的非共享托管 Paimon catalog ID（最长 64 个字符；destinationType 为 TABLE 时必填）。
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * 目标 Paimon catalog 中已存在的非 system 数据库名称（最长 128 个字符；destinationType 为 TABLE 时必填）。
   * 
   * @example
   * cleanroom_outputs
   */
  databaseName?: string;
  /**
   * @remarks
   * 输出目标类型，当前仅支持 TABLE。
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE
   */
  destinationType?: string;
  /**
   * @remarks
   * 目标表格式（可选），仅支持 PAIMON，省略时默认为 PAIMON。
   * 
   * @example
   * PAIMON
   */
  tableFormat?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      databaseName: 'databaseName',
      destinationType: 'destinationType',
      tableFormat: 'tableFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      databaseName: 'string',
      destinationType: 'string',
      tableFormat: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

