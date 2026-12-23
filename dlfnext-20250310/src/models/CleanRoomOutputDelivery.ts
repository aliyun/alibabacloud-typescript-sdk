// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomOutputDelivery extends $dara.Model {
  /**
   * @remarks
   * 结果表所在的创建者 DLF Paimon catalog ID。
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * 结果表所在的数据库名称。
   * 
   * @example
   * cleanroom_outputs
   */
  databaseName?: string;
  /**
   * @remarks
   * 结果交付目标类型，当前取值：TABLE。
   * 
   * @example
   * TABLE
   */
  destinationType?: string;
  /**
   * @remarks
   * 交付结果表的表格式，当前固定为 PAIMON。
   * 
   * @example
   * PAIMON
   */
  tableFormat?: string;
  /**
   * @remarks
   * DLF 中已发布结果表的 tableId。
   * 
   * @example
   * tbl-0123456789abcdef0123456789abcdef
   */
  tableId?: string;
  /**
   * @remarks
   * 实际创建的结果表名称（由逻辑输出表名附加本次运行 ID 后缀生成）。
   * 
   * @example
   * overlap_summary_crr_123e4567e89b12d3a456426614174000
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      databaseName: 'databaseName',
      destinationType: 'destinationType',
      tableFormat: 'tableFormat',
      tableId: 'tableId',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      databaseName: 'string',
      destinationType: 'string',
      tableFormat: 'string',
      tableId: 'string',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

