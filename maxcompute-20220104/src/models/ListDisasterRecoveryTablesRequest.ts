// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDisasterRecoveryTablesRequest extends $dara.Model {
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
   * The region ID. If you do not specify this parameter, the region of the current request is used by default.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The schema name for exact filtering. If this parameter is omitted or left empty, tables are not filtered by schema.
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The table name for exact filtering. If this parameter is omitted or left empty, tables are not filtered by table name.
   * 
   * @example
   * sales_detail
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      region: 'region',
      schemaName: 'schemaName',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      region: 'string',
      schemaName: 'string',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

