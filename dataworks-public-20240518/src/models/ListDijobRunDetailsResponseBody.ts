// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDIJobRunDetailsResponseBodyPagingInfoJobRunInfos extends $dara.Model {
  /**
   * @remarks
   * The name of the destination database.
   * 
   * @example
   * dst_db
   */
  destinationDatabaseName?: string;
  /**
   * @remarks
   * The name of the destination data source.
   * 
   * @example
   * dst_name
   */
  destinationDatasourceName?: string;
  /**
   * @remarks
   * The name of the destination schema.
   * 
   * @example
   * dst_schema
   */
  destinationSchemaName?: string;
  /**
   * @remarks
   * The name of the destination table.
   * 
   * @example
   * dst_name
   */
  destinationTableName?: string;
  /**
   * @remarks
   * The error message of full batch migration. This parameter is empty if no error occurs.
   * 
   * @example
   * sync table t1 fail.
   */
  fullMigrationErrorMessage?: string;
  /**
   * @remarks
   * The status of full batch migration.
   * 
   * @example
   * Finished
   */
  fullMigrationStatus?: string;
  /**
   * @remarks
   * The number of error records in the full batch synchronization of the table.
   * 
   * @example
   * 0
   */
  offlineErrorRecords?: number;
  /**
   * @remarks
   * The total amount of data in the full batch synchronization of the table. Unit: bytes.
   * 
   * @example
   * 100
   */
  offlineTotalBytes?: number;
  /**
   * @remarks
   * The total number of records in the full batch synchronization of the table.
   * 
   * @example
   * 10
   */
  offlineTotalRecords?: number;
  /**
   * @remarks
   * The error message of real-time synchronization. This parameter is empty if no error occurs.
   * 
   * @example
   * sync table t1 fail.
   */
  realtimeMigrationErrorMessage?: string;
  /**
   * @remarks
   * The status of real-time synchronization.
   * 
   * @example
   * Running
   */
  realtimeMigrationStatus?: string;
  /**
   * @remarks
   * The name of the source database.
   * 
   * @example
   * db_name
   */
  sourceDatabaseName?: string;
  /**
   * @remarks
   * The name of the source data source.
   * 
   * @example
   * ds_name
   */
  sourceDatasourceName?: string;
  /**
   * @remarks
   * The name of the source schema.
   * 
   * @example
   * schema_name
   */
  sourceSchemaName?: string;
  /**
   * @remarks
   * The name of the source table.
   * 
   * @example
   * table_name
   */
  sourceTableName?: string;
  /**
   * @remarks
   * The error message of schema synchronization. This parameter is empty if no error occurs.
   * 
   * @example
   * create table t1 fail.
   */
  structureMigrationErrorMessage?: string;
  /**
   * @remarks
   * The status of schema synchronization.
   * 
   * @example
   * Finished
   */
  structureMigrationStatus?: string;
  static names(): { [key: string]: string } {
    return {
      destinationDatabaseName: 'DestinationDatabaseName',
      destinationDatasourceName: 'DestinationDatasourceName',
      destinationSchemaName: 'DestinationSchemaName',
      destinationTableName: 'DestinationTableName',
      fullMigrationErrorMessage: 'FullMigrationErrorMessage',
      fullMigrationStatus: 'FullMigrationStatus',
      offlineErrorRecords: 'OfflineErrorRecords',
      offlineTotalBytes: 'OfflineTotalBytes',
      offlineTotalRecords: 'OfflineTotalRecords',
      realtimeMigrationErrorMessage: 'RealtimeMigrationErrorMessage',
      realtimeMigrationStatus: 'RealtimeMigrationStatus',
      sourceDatabaseName: 'SourceDatabaseName',
      sourceDatasourceName: 'SourceDatasourceName',
      sourceSchemaName: 'SourceSchemaName',
      sourceTableName: 'SourceTableName',
      structureMigrationErrorMessage: 'StructureMigrationErrorMessage',
      structureMigrationStatus: 'StructureMigrationStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      destinationDatabaseName: 'string',
      destinationDatasourceName: 'string',
      destinationSchemaName: 'string',
      destinationTableName: 'string',
      fullMigrationErrorMessage: 'string',
      fullMigrationStatus: 'string',
      offlineErrorRecords: 'number',
      offlineTotalBytes: 'number',
      offlineTotalRecords: 'number',
      realtimeMigrationErrorMessage: 'string',
      realtimeMigrationStatus: 'string',
      sourceDatabaseName: 'string',
      sourceDatasourceName: 'string',
      sourceSchemaName: 'string',
      sourceTableName: 'string',
      structureMigrationErrorMessage: 'string',
      structureMigrationStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDIJobRunDetailsResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The list of synchronization progress records returned by table, including the running information of schema synchronization, full batch synchronization, and real-time synchronization.
   */
  jobRunInfos?: ListDIJobRunDetailsResponseBodyPagingInfoJobRunInfos[];
  /**
   * @remarks
   * The page number of the returned page.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  /**
   * @remarks
   * The total number of table synchronization progress records that meet the query conditions.
   * 
   * @example
   * 131
   */
  totalCount?: string;
  static names(): { [key: string]: string } {
    return {
      jobRunInfos: 'JobRunInfos',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobRunInfos: { 'type': 'array', 'itemType': ListDIJobRunDetailsResponseBodyPagingInfoJobRunInfos },
      pageNumber: 'string',
      pageSize: 'string',
      totalCount: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.jobRunInfos)) {
      $dara.Model.validateArray(this.jobRunInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDIJobRunDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pagingInfo?: ListDIJobRunDetailsResponseBodyPagingInfo;
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 691CA452-D37A-4ED0-9441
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
      pagingInfo: ListDIJobRunDetailsResponseBodyPagingInfo,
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

