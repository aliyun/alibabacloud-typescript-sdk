// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetDataSourceTablesRequestTables extends $dara.Model {
  /**
   * @example
   * test_db_1
   */
  database?: string;
  /**
   * @example
   * test_schema_1
   */
  schema?: string;
  /**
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
   * This parameter is required.
   * 
   * @example
   * 144544
   */
  dataSourceId?: number;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * Serverless_res_group_123456789012345_9876543210****
   */
  resourceGroupId?: string;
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

