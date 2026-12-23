// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomAssetColumn } from "./CleanRoomAssetColumn";


export class CleanRoomAsset extends $dara.Model {
  /**
   * @remarks
   * 资产在 Clean Room 内的别名，在同一参与方内唯一，匹配 [a-z][a-z0-9_]{0,63}。
   * 
   * @example
   * users
   */
  alias?: string;
  /**
   * @remarks
   * 是否授权源表全部列（true 表示全部列，false 表示仅授权指定列子集）。
   * 
   * @example
   * false
   */
  allColumns?: boolean;
  /**
   * @remarks
   * 资产唯一标识，由服务端生成，格式为 crd- 加 UUID。
   * 
   * @example
   * crd-123e4567-e89b-12d3-a456-426614174000
   */
  assetId?: string;
  /**
   * @remarks
   * 资产对象类型，当前取值：TABLE。
   * 
   * @example
   * TABLE
   */
  assetType?: string;
  /**
   * @remarks
   * 资产可见范围版本号，从 1 开始，每次变更可见列或源表 schema 后递增；修改资产可见列时需传入该值作为乐观锁。
   * 
   * @example
   * 1
   */
  assetVersion?: number;
  /**
   * @remarks
   * 资产所属 Clean Room 的 ID。
   * 
   * @example
   * cr-123e4567-e89b-12d3-a456-426614174000
   */
  cleanRoomId?: string;
  /**
   * @remarks
   * 授权给 Clean Room 可见的列名称与数据类型列表。
   */
  columns?: CleanRoomAssetColumn[];
  /**
   * @remarks
   * 资产注册时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735689600000
   */
  createdAt?: number;
  /**
   * @remarks
   * 注册该资产的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  createdBy?: string;
  /**
   * @remarks
   * 资产的数据等级，当前取值：L1。
   * 
   * @example
   * L1
   */
  dataLevel?: string;
  /**
   * @remarks
   * 注册该资产的参与方别名。
   * 
   * @example
   * partner_a
   */
  ownerAlias?: string;
  /**
   * @remarks
   * 源表所属 DLF Paimon catalog ID，仅对资产所有方返回，对其他参与方隐藏。
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  sourceCatalogId?: string;
  /**
   * @remarks
   * 源表所属数据库名称，仅对资产所有方返回，对其他参与方隐藏。
   * 
   * @example
   * analytics_db
   */
  sourceDatabaseName?: string;
  /**
   * @remarks
   * 源表名称，仅对资产所有方返回，对其他参与方隐藏。
   * 
   * @example
   * user_profiles
   */
  sourceTableName?: string;
  /**
   * @remarks
   * 资产当前状态，取值：ACTIVE。
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * 资产最近一次更新时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735693200000
   */
  updatedAt?: number;
  /**
   * @remarks
   * 最近一次更新该资产的调用方主体 ARN。
   * 
   * @example
   * acs:ram::1234567890123456:root
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      allColumns: 'allColumns',
      assetId: 'assetId',
      assetType: 'assetType',
      assetVersion: 'assetVersion',
      cleanRoomId: 'cleanRoomId',
      columns: 'columns',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      dataLevel: 'dataLevel',
      ownerAlias: 'ownerAlias',
      sourceCatalogId: 'sourceCatalogId',
      sourceDatabaseName: 'sourceDatabaseName',
      sourceTableName: 'sourceTableName',
      status: 'status',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      allColumns: 'boolean',
      assetId: 'string',
      assetType: 'string',
      assetVersion: 'number',
      cleanRoomId: 'string',
      columns: { 'type': 'array', 'itemType': CleanRoomAssetColumn },
      createdAt: 'number',
      createdBy: 'string',
      dataLevel: 'string',
      ownerAlias: 'string',
      sourceCatalogId: 'string',
      sourceDatabaseName: 'string',
      sourceTableName: 'string',
      status: 'string',
      updatedAt: 'number',
      updatedBy: 'string',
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

