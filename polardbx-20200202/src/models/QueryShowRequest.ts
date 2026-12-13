// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryShowRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the PolarDB-X instance to query.
   * 
   * This parameter is required.
   * 
   * @example
   * pxc-bp1xxxxxxxxxxxxxx
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The database name. This parameter is required when Key is set to CREATE_DATABASE, CREATE_TABLE, TABLES, BROADCASTS, TABLEGROUP, TOPOLOGY, TABLE_INFO, TRANS, COLUMNAR_TRANS, METADATA_LOCK, DDL, DDL_RESULT, DDL_STATUS, or SEQUENCES. The name must be 1 to 64 characters in length and can contain letters, digits, underscores, and hyphens.
   * 
   * @example
   * sales
   */
  databaseName?: string;
  /**
   * @remarks
   * Specifies whether to request extended results. Default value: `false`. For example, when querying `PROCESSLIST`, you can pass `true` to obtain the complete SQL text. This option requires support from the target kernel.
   * 
   * @example
   * false
   */
  full?: boolean;
  /**
   * @remarks
   * The query type. For the required conditions of the database name and table name, see the parameter descriptions of DatabaseName and TableName. For the SQL statements corresponding to each query type, see the QueryShow operation description.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLES
   */
  key?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of rows to return per page. Valid values: 1 to 100. Default value: 20. When using Alibaba Cloud CLI to automatically obtain all paginated results, pass `--pager path=Data TotalCount=TotalNumber`.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The table name. When Key is set to CREATE_TABLE, TOPOLOGY, TABLE_INFO, or METADATA_LOCK, both TableName and DatabaseName are required. Pass the original table name, which must be 1 to 64 characters in length.
   * 
   * @example
   * orders
   */
  tableName?: string;
  /**
   * @remarks
   * The global variable name, used only for `VARIABLES`. Pass the complete variable name of 1 to 64 characters for exact match. If omitted, all global variables are queried.
   * 
   * @example
   * max_connections
   */
  variableName?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      databaseName: 'DatabaseName',
      full: 'Full',
      key: 'Key',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      tableName: 'TableName',
      variableName: 'VariableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      databaseName: 'string',
      full: 'boolean',
      key: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      tableName: 'string',
      variableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

