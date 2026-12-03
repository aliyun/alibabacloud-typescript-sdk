// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMmsJobsResponseBodyDataObjectListConfig extends $dara.Model {
  /**
   * @remarks
   * The mapping between the source column name and the destination column name in the format of {source column name: destination column name}.
   * 
   * @example
   * {"c-1":"c_1"}
   */
  columnMapping?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether to enable verification. Currently, the verification method is to execute the SELECT COUNT statement on the source and destination to compare the number of rows.
   * 
   * @example
   * true
   */
  enableVerification?: boolean;
  /**
   * @remarks
   * Incremental migration: Only new or changed partitions are migrated. Note that changed partitions are migrated again.
   * 
   * @example
   * true
   */
  increment?: boolean;
  /**
   * @remarks
   * Other configuration information.
   * 
   * @example
   * {"spark.executor.mem": "2g"}
   */
  others?: { [key: string]: any };
  /**
   * @remarks
   * The partition filter expression. This parameter specifies the partition filter expression for a table.
   * 
   * @example
   * {"student":"p1 >= \"2022-03-04\" and (p2 = 10 or p3 > 20) and p4 in (\"abc\", \"cde\")"}
   */
  partitionFilters?: { [key: string]: string };
  /**
   * @remarks
   * The list of partition IDs of the tables to be migrated. This parameter is valid when type is set to Partitions.
   * 
   * @example
   * [123,132]
   */
  partitions?: number[];
  /**
   * @remarks
   * Depcreated
   * 
   * @example
   * false
   */
  schemaOnly?: boolean;
  /**
   * @remarks
   * The list of tables to be excluded from migration. This parameter is valid when type is set to Database.
   */
  tableBlackList?: string[];
  /**
   * @remarks
   * The mapping between the source table name and the destination table name.
   * 
   * @example
   * {"a":"a1"}
   */
  tableMapping?: { [key: string]: string };
  /**
   * @remarks
   * The list of tables to be migrated. This parameter is valid when type is set to Database. If this parameter is not specified, all tables in the corresponding database are migrated.
   */
  tableWhiteList?: string[];
  /**
   * @remarks
   * The list of names of the tables to be migrated. This parameter is valid when type is set to Tables.
   */
  tables?: string[];
  /**
   * @remarks
   * **[Deprecated]** The task type. Valid values: MOCK, HIVE (Hive UDTF task), HIVE_DATAX (Hive DataX task), COPY_TASK (ODPS copy task), ODPS_INSERT_OVERWRITE (ODPS simple insert overwrite task), MC2MC_VERIFY, OSS, HIVE_OSS, HIVE_SPARK, and BIGQUERY.
   * 
   * @example
   * BIGQUERY
   */
  taskType?: string;
  /**
   * @remarks
   * Depcreated
   * 
   * @example
   * Depcreated
   */
  tunnelQuota?: string;
  static names(): { [key: string]: string } {
    return {
      columnMapping: 'columnMapping',
      enableVerification: 'enableVerification',
      increment: 'increment',
      others: 'others',
      partitionFilters: 'partitionFilters',
      partitions: 'partitions',
      schemaOnly: 'schemaOnly',
      tableBlackList: 'tableBlackList',
      tableMapping: 'tableMapping',
      tableWhiteList: 'tableWhiteList',
      tables: 'tables',
      taskType: 'taskType',
      tunnelQuota: 'tunnelQuota',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      enableVerification: 'boolean',
      increment: 'boolean',
      others: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      partitionFilters: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      partitions: { 'type': 'array', 'itemType': 'number' },
      schemaOnly: 'boolean',
      tableBlackList: { 'type': 'array', 'itemType': 'string' },
      tableMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      tableWhiteList: { 'type': 'array', 'itemType': 'string' },
      tables: { 'type': 'array', 'itemType': 'string' },
      taskType: 'string',
      tunnelQuota: 'string',
    };
  }

  validate() {
    if(this.columnMapping) {
      $dara.Model.validateMap(this.columnMapping);
    }
    if(this.others) {
      $dara.Model.validateMap(this.others);
    }
    if(this.partitionFilters) {
      $dara.Model.validateMap(this.partitionFilters);
    }
    if(Array.isArray(this.partitions)) {
      $dara.Model.validateArray(this.partitions);
    }
    if(Array.isArray(this.tableBlackList)) {
      $dara.Model.validateArray(this.tableBlackList);
    }
    if(this.tableMapping) {
      $dara.Model.validateMap(this.tableMapping);
    }
    if(Array.isArray(this.tableWhiteList)) {
      $dara.Model.validateArray(this.tableWhiteList);
    }
    if(Array.isArray(this.tables)) {
      $dara.Model.validateArray(this.tables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMmsJobsResponseBodyDataObjectList extends $dara.Model {
  /**
   * @remarks
   * The configuration of the migration job.
   */
  config?: ListMmsJobsResponseBodyDataObjectListConfig;
  /**
   * @remarks
   * Specifies whether the migration job is stopped.
   * 
   * @example
   * 2024-12-17 15:44:17
   */
  createTime?: string;
  /**
   * @remarks
   * The source database ID.
   * 
   * @example
   * 196
   */
  dbId?: number;
  /**
   * @remarks
   * The destination MaxCompute project.
   * 
   * @example
   * mms_test
   */
  dstDbName?: string;
  /**
   * @remarks
   * The destination MaxCompute schema.
   * 
   * @example
   * test_table_1
   */
  dstSchemaName?: string;
  /**
   * @remarks
   * The expected migration completion time. Note: A smaller ETA value indicates a higher priority for the migration task.
   * 
   * @example
   * 2025-05-06
   */
  eta?: string;
  /**
   * @remarks
   * The migration job ID.
   * 
   * @example
   * 18
   */
  id?: number;
  /**
   * @remarks
   * The migration job name.
   * 
   * @example
   * migrate_db_1
   */
  name?: string;
  /**
   * @remarks
   * The data source ID.
   * 
   * @example
   * 2000015
   */
  sourceId?: number;
  /**
   * @remarks
   * The data source name.
   * 
   * @example
   * demo
   */
  sourceName?: string;
  /**
   * @remarks
   * The source database name.
   * 
   * @example
   * test_db_1
   */
  srcDbName?: string;
  /**
   * @remarks
   * The source schema name, which is the schema in the three-level namespace.
   * 
   * @example
   * test_table_1
   */
  srcSchemaName?: string;
  /**
   * @remarks
   * The migration job status.
   * 
   * @example
   * DONE
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether the migration job is stopped.
   * 
   * @example
   * false
   */
  stopped?: boolean;
  /**
   * @remarks
   * The number of completed migration tasks.
   * 
   * @example
   * 10
   */
  taskDone?: number;
  /**
   * @remarks
   * The number of migration tasks included.
   * 
   * @example
   * 10
   */
  taskNum?: number;
  /**
   * @remarks
   * The migration scope. Valid values: Database, Tables, and Partitions.
   * 
   * @example
   * Tables
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      createTime: 'createTime',
      dbId: 'dbId',
      dstDbName: 'dstDbName',
      dstSchemaName: 'dstSchemaName',
      eta: 'eta',
      id: 'id',
      name: 'name',
      sourceId: 'sourceId',
      sourceName: 'sourceName',
      srcDbName: 'srcDbName',
      srcSchemaName: 'srcSchemaName',
      status: 'status',
      stopped: 'stopped',
      taskDone: 'taskDone',
      taskNum: 'taskNum',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: ListMmsJobsResponseBodyDataObjectListConfig,
      createTime: 'string',
      dbId: 'number',
      dstDbName: 'string',
      dstSchemaName: 'string',
      eta: 'string',
      id: 'number',
      name: 'string',
      sourceId: 'number',
      sourceName: 'string',
      srcDbName: 'string',
      srcSchemaName: 'string',
      status: 'string',
      stopped: 'boolean',
      taskDone: 'number',
      taskNum: 'number',
      type: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMmsJobsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of migration jobs.
   */
  objectList?: ListMmsJobsResponseBodyDataObjectList[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      objectList: 'objectList',
      pageNum: 'pageNum',
      pageSize: 'pageSize',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectList: { 'type': 'array', 'itemType': ListMmsJobsResponseBodyDataObjectList },
      pageNum: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.objectList)) {
      $dara.Model.validateArray(this.objectList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMmsJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed response data.
   */
  data?: ListMmsJobsResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1112E7C7-C65F-57A2-A7C7-3B178AA257B6
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListMmsJobsResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

