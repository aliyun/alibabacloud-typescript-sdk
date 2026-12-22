// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetDataSourceTablesRequestTables extends $dara.Model {
  /**
   * @remarks
   * The name of the database. Exact match.
   * 
   * @example
   * test_db_1
   */
  database?: string;
  /**
   * @remarks
   * The name of the schema. Exact match.
   * 
   * @example
   * test_schema_1
   */
  schema?: string;
  /**
   * @remarks
   * The name of the table. Exact match.
   * 
   * @example
   * test_table_1
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      database: 'Database',
      schema: 'Schema',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      database: 'string',
      schema: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchGetDataSourceTablesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source.
   * 
   * This parameter is required.
   * 
   * @example
   * 144544
   */
  dataSourceId?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can click the wrench icon in the upper-right corner of the page to go to the workspace management page and view the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * The unique identifier of the resource group.
   * 
   * This parameter is required.
   * 
   * @example
   * Serverless_res_group_123456789012345_9876543210****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The table query conditions. Some data source types such as MySQL, Hologres, and MaxCompute support batch queries, with a maximum of 100 tables per batch. Some data source types support only single-table queries.
   */
  tables?: BatchGetDataSourceTablesRequestTables[];
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      projectId: 'ProjectId',
      resourceGroupId: 'ResourceGroupId',
      tables: 'Tables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'number',
      projectId: 'number',
      resourceGroupId: 'string',
      tables: { 'type': 'array', 'itemType': BatchGetDataSourceTablesRequestTables },
    };
  }

  validate() {
    if(Array.isArray(this.tables)) {
      $dara.Model.validateArray(this.tables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

