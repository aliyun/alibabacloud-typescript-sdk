// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossRegionRepTablesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the backup region for the replication task. This parameter is required.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shenzhen
   */
  backupRegion?: string;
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
   * The maximum number of tables to return per page. Default value: 10. The value must be greater than 0. If the value exceeds 50, it is processed as 50.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The name of the schema to which the table belongs. The match is performed based on the full name. If this parameter is omitted or an empty string is passed, tables are not filtered by schema.
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The name of the table. The match is performed based on the full name. If this parameter is omitted or an empty string is passed, tables are not filtered by table name.
   * 
   * @example
   * sales_detail
   */
  tableName?: string;
  /**
   * @remarks
   * The ID of the tenant to which the replication task belongs. If this parameter is omitted or an empty string is passed, the tenant ID corresponding to the current request identity is used.
   * 
   * @example
   * 1000000000000000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      backupRegion: 'backupRegion',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      schemaName: 'schemaName',
      tableName: 'tableName',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupRegion: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      schemaName: 'string',
      tableName: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

