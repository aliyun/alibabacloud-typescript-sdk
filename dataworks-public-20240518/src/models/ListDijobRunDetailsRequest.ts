// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDIJobRunDetailsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data integration task. To obtain the ID, call the [ListDIJobs](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDIJobs) operation by using a workspace ID (`ProjectId`) and obtain the ID from the `PagingInfo.DIJobs[].Id` parameter in the response. If you want to find the workspace from a general resource group, call the [ListResourceGroups](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListResourceGroups) operation to obtain the resource group ID, and then call the [ListResourceGroupAssociateProjects](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListResourceGroupAssociateProjects) operation by using the resource group ID to obtain the associated workspace ID from the `ProjectIdList` parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 11265
   */
  DIJobId?: number;
  /**
   * @remarks
   * The ID of the instance.
   * 
   * @example
   * 1234
   */
  instanceId?: number;
  /**
   * @remarks
   * The page number of the requested data.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The name of the source data source used for filtering.
   * 
   * @example
   * ds_name
   */
  sourceDataSourceName?: string;
  /**
   * @remarks
   * The name of the source database used for filtering.
   * 
   * @example
   * db_name
   */
  sourceDatabaseName?: string;
  /**
   * @remarks
   * The name of the source schema used for filtering.
   * 
   * @example
   * schema_name
   */
  sourceSchemaName?: string;
  /**
   * @remarks
   * The name of the source table used for filtering.
   * 
   * @example
   * table_name
   */
  sourceTableName?: string;
  static names(): { [key: string]: string } {
    return {
      DIJobId: 'DIJobId',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      sourceDataSourceName: 'SourceDataSourceName',
      sourceDatabaseName: 'SourceDatabaseName',
      sourceSchemaName: 'SourceSchemaName',
      sourceTableName: 'SourceTableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DIJobId: 'number',
      instanceId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      sourceDataSourceName: 'string',
      sourceDatabaseName: 'string',
      sourceSchemaName: 'string',
      sourceTableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

