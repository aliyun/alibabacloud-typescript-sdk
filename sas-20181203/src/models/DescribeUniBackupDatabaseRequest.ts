// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUniBackupDatabaseRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The database type. Valid values:
   * 
   * - **MYSQL**
   * - **MSSQL**
   * - **Oracle**
   * 
   * @example
   * MYSQL
   */
  databaseType?: string;
  /**
   * @remarks
   * The name of the ECS instance.
   * 
   * @example
   * test
   */
  instanceName?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The database query type. Valid values:
   * 
   * - **create**: creation
   * - **restore**: restoration
   * 
   * @example
   * create
   */
  queryType?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The region ID of the database server.
   * 
   * @example
   * cn-hongkong
   */
  uniRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      databaseType: 'DatabaseType',
      instanceName: 'InstanceName',
      pageSize: 'PageSize',
      queryType: 'QueryType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uniRegionId: 'UniRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      databaseType: 'string',
      instanceName: 'string',
      pageSize: 'number',
      queryType: 'string',
      resourceDirectoryAccountId: 'number',
      uniRegionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

