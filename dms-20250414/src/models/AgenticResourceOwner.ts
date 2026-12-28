// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AgenticResourceOwner extends $dara.Model {
  /**
   * @remarks
   * 实例别名，来自资源所属 Catalog 的展示属性，仅用于前端展示，与数据权限列表对齐。仅「我的资产 / 负责的资源」查询场景回填，其余场景为 null
   * 
   * @example
   * 生产库
   */
  catalogAlias?: string;
  /**
   * @remarks
   * 实例数据源类型，仅用于前端展示。仅「我的资产 / 负责的资源」查询场景回填，其余场景为 null
   * 
   * @example
   * MYSQL
   */
  catalogDataSourceType?: string;
  /**
   * @remarks
   * 实例环境类型，仅用于前端展示。仅「我的资产 / 负责的资源」查询场景回填，其余场景为 null
   * 
   * @example
   * prod
   */
  catalogEnvType?: string;
  /**
   * @remarks
   * 实例 host，仅用于前端展示；内置示例数据源会脱敏为 ******。仅「我的资产 / 负责的资源」查询场景回填，其余场景为 null
   * 
   * @example
   * rm-xxxxxxxx.mysql.rds.aliyuncs.com
   */
  catalogHost?: string;
  /**
   * @remarks
   * 实例 port，仅用于前端展示；内置示例数据源会脱敏为 ******。仅「我的资产 / 负责的资源」查询场景回填，其余场景为 null
   * 
   * @example
   * 3306
   */
  catalogPort?: string;
  /**
   * @remarks
   * 资源所属 Catalog 的 uuid
   * 
   * @example
   * mc-HZ-5d9fbt8wW4AnGZNddXg4f
   */
  catalogUuid?: string;
  /**
   * @remarks
   * 资源所属实例数据源 uuid，仅用于前端展示与实例定位，非敏感连接信息不脱敏。仅「我的资产 / 负责的资源」查询场景回填，其余场景为 null
   * 
   * @example
   * dsc-HZ-3f2b9a7c1d
   */
  dataSourceUuid?: string;
  /**
   * @remarks
   * 库限定名，仅 ResourceType=DATABASE 且下游回填时有值，便于前端直接展示。MySQL 系为库名本身，PostgreSQL / SQL Server 系为 库名.Schema 名
   * 
   * @example
   * finance.public
   */
  databaseQualifiedName?: string;
  /**
   * @remarks
   * 库 uuid，仅 ResourceType=DATABASE 时有值
   * 
   * @example
   * md-HZ-vXR1ezNGjiDjiV13Gos1N
   */
  databaseUuid?: string;
  /**
   * @remarks
   * 登记该归属关系的操作人主体 id。查「我的资产」场景下游不返回该字段，为 null
   * 
   * @example
   * usr_6ieggks7zuy6gpfdmgzsjdso
   */
  grantBy?: string;
  /**
   * @remarks
   * 归属来源渠道。CONSOLE=控制台人工登记；其余值由系统内建归属写入。查「我的资产」场景下游不返回该字段，为 null
   * 
   * @example
   * CONSOLE
   */
  grantFrom?: string;
  /**
   * @remarks
   * Owner 主体 id（usr_ / agt_ 前缀的网关内部主体 id，非阿里云 uid）
   * 
   * @example
   * usr_wlwp5a7uruanebg5bbdqqf5n
   */
  ownerPrincipalId?: string;
  /**
   * @remarks
   * Owner 主体类型。USER=人类用户；AGENT=托管 Agent
   * 
   * @example
   * USER
   */
  ownerPrincipalType?: string;
  /**
   * @remarks
   * 归属层级。INSTANCE=实例级归属（坐标只有 CatalogUuid）；DATABASE=库级归属（坐标为 CatalogUuid + DatabaseUuid）
   * 
   * @example
   * DATABASE
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      catalogAlias: 'CatalogAlias',
      catalogDataSourceType: 'CatalogDataSourceType',
      catalogEnvType: 'CatalogEnvType',
      catalogHost: 'CatalogHost',
      catalogPort: 'CatalogPort',
      catalogUuid: 'CatalogUuid',
      dataSourceUuid: 'DataSourceUuid',
      databaseQualifiedName: 'DatabaseQualifiedName',
      databaseUuid: 'DatabaseUuid',
      grantBy: 'GrantBy',
      grantFrom: 'GrantFrom',
      ownerPrincipalId: 'OwnerPrincipalId',
      ownerPrincipalType: 'OwnerPrincipalType',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogAlias: 'string',
      catalogDataSourceType: 'string',
      catalogEnvType: 'string',
      catalogHost: 'string',
      catalogPort: 'string',
      catalogUuid: 'string',
      dataSourceUuid: 'string',
      databaseQualifiedName: 'string',
      databaseUuid: 'string',
      grantBy: 'string',
      grantFrom: 'string',
      ownerPrincipalId: 'string',
      ownerPrincipalType: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

