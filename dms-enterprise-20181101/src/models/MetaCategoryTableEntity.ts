// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MetaCategoryTableEntity extends $dara.Model {
  /**
   * @remarks
   * The catalog name. For PostgreSQL databases, this parameter represents the database name.
   * 
   * @example
   * hive
   */
  catalogName?: string;
  /**
   * @remarks
   * The category ID.
   * 
   * @example
   * 30000254257
   */
  categoryId?: number;
  /**
   * @remarks
   * The database search name.
   * 
   * @example
   * xxx@yyy.zzz
   */
  databaseSearchName?: string;
  /**
   * @remarks
   * The database ID. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the ID of a physical database, or call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the ID of a logical database.
   * >The value of DatabaseId is the same as the value of DbId.
   * 
   * @example
   * 123***
   */
  dbId?: number;
  /**
   * @remarks
   * The database type. Valid values include but are not limited to:
   * - **MySQL**
   * - **SQLServer**
   * - **PostgreSQL**
   * - **Oracle**
   * - **DRDS**
   * - **OceanBase**
   * - **Mongo**
   * - **Redis**
   * 
   * @example
   * MySQL
   */
  dbType?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * ga_platform_alb
   */
  description?: string;
  /**
   * @remarks
   * The instance ID. You can call the [ListInstances](https://help.aliyun.com/document_detail/141936.html) or [GetInstance](https://help.aliyun.com/document_detail/141567.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 174****
   */
  instanceId?: number;
  /**
   * @remarks
   * The database name. For PostgreSQL databases, this parameter represents the schema name. You can call the [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * >You can also call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the SchemaName value of a physical database, or call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the SchemaName value of a logical database.
   * 
   * @example
   * test_schema
   */
  schemaName?: string;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * test_table
   */
  tableName?: string;
  /**
   * @remarks
   * The table schema name. This parameter applies only to SQL Server, where it represents the schema name.
   * 
   * @example
   * dbo
   */
  tableSchemaName?: string;
  static names(): { [key: string]: string } {
    return {
      catalogName: 'CatalogName',
      categoryId: 'CategoryId',
      databaseSearchName: 'DatabaseSearchName',
      dbId: 'DbId',
      dbType: 'DbType',
      description: 'Description',
      instanceId: 'InstanceId',
      schemaName: 'SchemaName',
      tableName: 'TableName',
      tableSchemaName: 'TableSchemaName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogName: 'string',
      categoryId: 'number',
      databaseSearchName: 'string',
      dbId: 'number',
      dbType: 'string',
      description: 'string',
      instanceId: 'number',
      schemaName: 'string',
      tableName: 'string',
      tableSchemaName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

