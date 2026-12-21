// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetDataSourceTablesResponseBodyDataSourceTablesColumns extends $dara.Model {
  /**
   * @example
   * unique id
   */
  comment?: string;
  /**
   * @example
   * bigint
   */
  dataType?: string;
  /**
   * @example
   * id
   */
  name?: string;
  /**
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @example
   * false
   */
  partitionKey?: boolean;
  /**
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
   * @example
   * key1
   */
  key?: string;
  /**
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
  columns?: BatchGetDataSourceTablesResponseBodyDataSourceTablesColumns[];
  /**
   * @example
   * table for testing
   */
  comment?: string;
  /**
   * @example
   * test_db_1
   */
  database?: string;
  /**
   * @example
   * true
   */
  exist?: string;
  properties?: BatchGetDataSourceTablesResponseBodyDataSourceTablesProperties[];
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
  dataSourceTables?: BatchGetDataSourceTablesResponseBodyDataSourceTables[];
  /**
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

