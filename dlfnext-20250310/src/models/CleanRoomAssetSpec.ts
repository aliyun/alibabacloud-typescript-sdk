// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomAssetSpec extends $dara.Model {
  /**
   * @remarks
   * 资产在 Clean Room 内的别名，在同一参与方内唯一，匹配 [a-z][a-z0-9_]{0,63}。
   * 
   * This parameter is required.
   * 
   * @example
   * users
   */
  alias?: string;
  /**
   * @remarks
   * 显式指定是否授权源表全部列（true 表示全部列且 columns 必须为空；false 表示仅授权 columns 指定的列）。
   * 
   * @example
   * false
   */
  allColumns?: boolean;
  /**
   * @remarks
   * 要注册的资产对象类型，当前仅支持 TABLE。
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE
   */
  assetType?: string;
  /**
   * @remarks
   * 源表所在的 DLF Paimon catalog ID，必须属于调用方账号且处于 RUNNING 状态的非共享 Paimon catalog。
   * 
   * This parameter is required.
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * 授权给 Clean Room 可见的列名子集。传入 allColumns=true 时必须省略或为空；传入 allColumns=false 时必须非空；省略 allColumns 且省略 columns 时默认授权全部列。
   */
  columns?: string[];
  /**
   * @remarks
   * 资产的数据等级，当前仅支持 L1。
   * 
   * This parameter is required.
   * 
   * @example
   * L1
   */
  dataLevel?: string;
  /**
   * @remarks
   * 源表所在的数据库名称。
   * 
   * This parameter is required.
   * 
   * @example
   * analytics_db
   */
  databaseName?: string;
  /**
   * @remarks
   * 源托管 Paimon 表名称（不支持外表、分支表、SSE-KMS 加密表及含 BLOB 列的表；调用方须具备该表的 SELECT 权限）。
   * 
   * This parameter is required.
   * 
   * @example
   * user_profiles
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      allColumns: 'allColumns',
      assetType: 'assetType',
      catalogId: 'catalogId',
      columns: 'columns',
      dataLevel: 'dataLevel',
      databaseName: 'databaseName',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      allColumns: 'boolean',
      assetType: 'string',
      catalogId: 'string',
      columns: { 'type': 'array', 'itemType': 'string' },
      dataLevel: 'string',
      databaseName: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

