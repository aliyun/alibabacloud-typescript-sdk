// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomOutputDestination extends $dara.Model {
  /**
   * @remarks
   * 创建者账号下托管 Paimon catalog 的 ID。
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * 创建者账号下目标 Paimon catalog 的名称。
   * 
   * @example
   * prod_paimon_catalog
   */
  catalogName?: string;
  /**
   * @remarks
   * 目标 Paimon 数据库的 databaseId。
   * 
   * @example
   * db-0123456789abcdef0123456789abcdef
   */
  databaseId?: string;
  /**
   * @remarks
   * 目标 Paimon 数据库名称（位于创建者账号内且非 system 库）。
   * 
   * @example
   * cleanroom_outputs
   */
  databaseName?: string;
  /**
   * @remarks
   * 输出目标类型，当前取值：TABLE。
   * 
   * @example
   * TABLE
   */
  destinationType?: string;
  /**
   * @remarks
   * 结果表格式，当前固定为 PAIMON。
   * 
   * @example
   * PAIMON
   */
  tableFormat?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      catalogName: 'catalogName',
      databaseId: 'databaseId',
      databaseName: 'databaseName',
      destinationType: 'destinationType',
      tableFormat: 'tableFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      catalogName: 'string',
      databaseId: 'string',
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

