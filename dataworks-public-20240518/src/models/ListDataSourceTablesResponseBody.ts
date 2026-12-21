// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataSourceTablesResponseBodyPagingInfoDataSourceTables extends $dara.Model {
  /**
   * @example
   * test_database_1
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

export class ListDataSourceTablesResponseBodyPagingInfo extends $dara.Model {
  dataSourceTables?: ListDataSourceTablesResponseBodyPagingInfoDataSourceTables[];
  /**
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      dataSourceTables: 'DataSourceTables',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceTables: { 'type': 'array', 'itemType': ListDataSourceTablesResponseBodyPagingInfoDataSourceTables },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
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

export class ListDataSourceTablesResponseBody extends $dara.Model {
  pagingInfo?: ListDataSourceTablesResponseBodyPagingInfo;
  /**
   * @example
   * 0000-ABCD-EFG****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListDataSourceTablesResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

