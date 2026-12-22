// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataSourceTablesRequest extends $dara.Model {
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
   * The database name. Fuzzy match is supported for some data source types.
   * 
   * @example
   * test_db_1
   */
  database?: string;
  /**
   * @remarks
   * The page number. Minimum value: 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can click the wrench icon in the upper-right corner of the page to go to the workspace management page and view the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1000011
   */
  projectId?: number;
  /**
   * @remarks
   * The unique identifier of the resource group.
   * 
   * This parameter is required.
   * 
   * @example
   * Serverless_res_group_524257424564736_6831777003****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The schema name. Fuzzy match is supported for some data source types.
   * 
   * @example
   * test_schema_1
   */
  schema?: string;
  /**
   * @remarks
   * The table name. Fuzzy match is supported.
   * 
   * @example
   * test_table_1
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      database: 'Database',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      resourceGroupId: 'ResourceGroupId',
      schema: 'Schema',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'number',
      database: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      resourceGroupId: 'string',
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

