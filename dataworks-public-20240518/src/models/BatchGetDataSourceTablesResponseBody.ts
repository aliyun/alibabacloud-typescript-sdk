// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetDataSourceTablesResponseBodyDataSourceTablesColumns extends $dara.Model {
  /**
   * @remarks
   * The comment of the column.
   * 
   * @example
   * unique id
   */
  comment?: string;
  /**
   * @remarks
   * The data type of the column.
   * 
   * @example
   * bigint
   */
  dataType?: string;
  /**
   * @remarks
   * The name of the column.
   * 
   * @example
   * id
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the column is nullable.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * Indicates whether the column is a partition key column. Valid values:
   * - true: Yes.
   * - false: No.
   * 
   * @example
   * false
   */
  partitionKey?: boolean;
  /**
   * @remarks
   * Indicates whether the column is a primary key column. Valid values:
   * - true: Yes.
   * - false: No.
   * 
   * @example
   * true
   */
  primaryKey?: boolean;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      dataType: 'DataType',
      name: 'Name',
      nullable: 'Nullable',
      partitionKey: 'PartitionKey',
      primaryKey: 'PrimaryKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      dataType: 'string',
      name: 'string',
      nullable: 'boolean',
      partitionKey: 'boolean',
      primaryKey: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchGetDataSourceTablesResponseBodyDataSourceTablesProperties extends $dara.Model {
  /**
   * @remarks
   * The name of the property.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The value of the property.
   * 
   * @example
   * value1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchGetDataSourceTablesResponseBodyDataSourceTables extends $dara.Model {
  /**
   * @remarks
   * The column information.
   */
  columns?: BatchGetDataSourceTablesResponseBodyDataSourceTablesColumns[];
  /**
   * @remarks
   * The comment of the table.
   * 
   * @example
   * table for testing
   */
  comment?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * test_db_1
   */
  database?: string;
  /**
   * @remarks
   * Indicates whether the table exists. Valid values:
   * - true: The table exists.
   * - false: The table does not exist.
   * 
   * @example
   * true
   */
  exist?: string;
  /**
   * @remarks
   * The properties of the table.
   */
  properties?: BatchGetDataSourceTablesResponseBodyDataSourceTablesProperties[];
  /**
   * @remarks
   * The name of the schema.
   * 
   * @example
   * test_schema_1
   */
  schema?: string;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * test_table_1
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      columns: 'Columns',
      comment: 'Comment',
      database: 'Database',
      exist: 'Exist',
      properties: 'Properties',
      schema: 'Schema',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': BatchGetDataSourceTablesResponseBodyDataSourceTablesColumns },
      comment: 'string',
      database: 'string',
      exist: 'string',
      properties: { 'type': 'array', 'itemType': BatchGetDataSourceTablesResponseBodyDataSourceTablesProperties },
      schema: 'string',
      table: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    if(Array.isArray(this.properties)) {
      $dara.Model.validateArray(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchGetDataSourceTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of tables in the data source.
   */
  dataSourceTables?: BatchGetDataSourceTablesResponseBodyDataSourceTables[];
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * E6F0DBDD-5AD****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceTables: 'DataSourceTables',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceTables: { 'type': 'array', 'itemType': BatchGetDataSourceTablesResponseBodyDataSourceTables },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataSourceTables)) {
      $dara.Model.validateArray(this.dataSourceTables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

