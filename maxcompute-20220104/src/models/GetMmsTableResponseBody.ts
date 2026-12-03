// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMmsTableResponseBodyDataSchemaColumns extends $dara.Model {
  /**
   * @remarks
   * The column comment.
   * 
   * @example
   * user id
   */
  comment?: string;
  /**
   * @remarks
   * The default value of the column.
   * 
   * @example
   * 10
   */
  defaultValue?: string;
  /**
   * @remarks
   * The column name.
   * 
   * @example
   * user_id
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the column is nullable.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * The column type.
   * 
   * @example
   * bigint
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      defaultValue: 'defaultValue',
      name: 'name',
      nullable: 'nullable',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      defaultValue: 'string',
      name: 'string',
      nullable: 'boolean',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsTableResponseBodyDataSchemaPartitions extends $dara.Model {
  /**
   * @remarks
   * The column comment.
   * 
   * @example
   * first partition level
   */
  comment?: string;
  /**
   * @remarks
   * The default value of the column.
   * 
   * @example
   * abc
   */
  defaultValue?: string;
  /**
   * @remarks
   * The column name.
   * 
   * @example
   * p1
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the column is nullable.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * The column type.
   * 
   * @example
   * string
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      defaultValue: 'defaultValue',
      name: 'name',
      nullable: 'nullable',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      defaultValue: 'string',
      name: 'string',
      nullable: 'boolean',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsTableResponseBodyDataSchema extends $dara.Model {
  /**
   * @remarks
   * All regular columns.
   */
  columns?: GetMmsTableResponseBodyDataSchemaColumns[];
  /**
   * @remarks
   * The table comment.
   * 
   * @example
   * for mms test
   */
  comment?: string;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * All partition columns.
   */
  partitions?: GetMmsTableResponseBodyDataSchemaPartitions[];
  static names(): { [key: string]: string } {
    return {
      columns: 'columns',
      comment: 'comment',
      name: 'name',
      partitions: 'partitions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': GetMmsTableResponseBodyDataSchemaColumns },
      comment: 'string',
      name: 'string',
      partitions: { 'type': 'array', 'itemType': GetMmsTableResponseBodyDataSchemaPartitions },
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    if(Array.isArray(this.partitions)) {
      $dara.Model.validateArray(this.partitions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The database ID.
   * 
   * @example
   * 3
   */
  dbId?: number;
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * mms_test
   */
  dbName?: string;
  /**
   * @remarks
   * The name of the destination MaxCompute table. By default, this name is the same as the source table name.
   * 
   * @example
   * test
   */
  dstName?: string;
  /**
   * @remarks
   * The name of the destination MaxCompute project.
   * 
   * @example
   * mms_test
   */
  dstProjectName?: string;
  /**
   * @remarks
   * The name of the destination MaxCompute schema. If the schema layer is not enabled for the destination MaxCompute project, this value is null.
   * 
   * @example
   * default
   */
  dstSchemaName?: string;
  /**
   * @remarks
   * Other information stored in JSON format.
   * 
   * @example
   * {"mapkey.delim":":","collection.delim":",","serialization.format":"|","field.delim":"|"}
   */
  extra?: string;
  /**
   * @remarks
   * Specifies whether the table is a partitioned table.
   * 
   * @example
   * true
   */
  hasPartitions?: boolean;
  /**
   * @remarks
   * table ID
   * 
   * @example
   * 22
   */
  id?: number;
  /**
   * @remarks
   * inputFormat
   * 
   * @example
   * org.apache.hadoop.hive.ql.io.parquet.MapredParquetInputFormat
   */
  inputFormat?: string;
  /**
   * @remarks
   * lastDdlTime
   * 
   * @example
   * 2024-12-17 15:44:42
   */
  lastDdlTime?: string;
  /**
   * @remarks
   * The storage location of the table.
   * 
   * @example
   * | hdfs://master-1-1.c-c127cd184bb029ea.cn-zhangjiakou.emr.aliyuncs.com:9000/user/hive/warehouse/demo
   */
  location?: string;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The number of rows.
   * 
   * @example
   * 233232
   */
  numRows?: number;
  /**
   * @remarks
   * outputFormat
   * 
   * @example
   * org.apache.hadoop.hive.ql.io.parquet.MapredParquetOutputFormat
   */
  outputFormat?: string;
  /**
   * @remarks
   * The table owner.
   * 
   * @example
   * Hive
   */
  owner?: string;
  /**
   * @remarks
   * The number of partitions.
   * 
   * @example
   * 100
   */
  partitions?: number;
  /**
   * @remarks
   * The number of partitions being migrated.
   * 
   * @example
   * 20
   */
  partitionsDoing?: number;
  /**
   * @remarks
   * The number of partitions that have been migrated.
   * 
   * @example
   * 80
   */
  partitionsDone?: number;
  /**
   * @remarks
   * The number of partitions that failed to be migrated.
   * 
   * @example
   * 0
   */
  partitionsFailed?: number;
  /**
   * @remarks
   * The table schema.
   */
  schema?: GetMmsTableResponseBodyDataSchema;
  /**
   * @remarks
   * serde
   * 
   * @example
   * org.apache.hadoop.hive.ql.io.parquet.serde.ParquetHiveSerDe
   */
  serde?: string;
  /**
   * @remarks
   * The data size in bytes.
   * 
   * @example
   * 23232
   */
  size?: number;
  /**
   * @remarks
   * The data source ID.
   * 
   * @example
   * 2000028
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
   * The migration status.
   * 
   * @example
   * DONE
   */
  status?: string;
  /**
   * @remarks
   * The table type.
   * 
   * @example
   * MANAGED_TABLED
   */
  type?: string;
  /**
   * @remarks
   * Specifies whether the metadata is updated.
   * 
   * @example
   * false
   */
  updated?: boolean;
  static names(): { [key: string]: string } {
    return {
      dbId: 'dbId',
      dbName: 'dbName',
      dstName: 'dstName',
      dstProjectName: 'dstProjectName',
      dstSchemaName: 'dstSchemaName',
      extra: 'extra',
      hasPartitions: 'hasPartitions',
      id: 'id',
      inputFormat: 'inputFormat',
      lastDdlTime: 'lastDdlTime',
      location: 'location',
      name: 'name',
      numRows: 'numRows',
      outputFormat: 'outputFormat',
      owner: 'owner',
      partitions: 'partitions',
      partitionsDoing: 'partitionsDoing',
      partitionsDone: 'partitionsDone',
      partitionsFailed: 'partitionsFailed',
      schema: 'schema',
      serde: 'serde',
      size: 'size',
      sourceId: 'sourceId',
      sourceName: 'sourceName',
      status: 'status',
      type: 'type',
      updated: 'updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'number',
      dbName: 'string',
      dstName: 'string',
      dstProjectName: 'string',
      dstSchemaName: 'string',
      extra: 'string',
      hasPartitions: 'boolean',
      id: 'number',
      inputFormat: 'string',
      lastDdlTime: 'string',
      location: 'string',
      name: 'string',
      numRows: 'number',
      outputFormat: 'string',
      owner: 'string',
      partitions: 'number',
      partitionsDoing: 'number',
      partitionsDone: 'number',
      partitionsFailed: 'number',
      schema: GetMmsTableResponseBodyDataSchema,
      serde: 'string',
      size: 'number',
      sourceId: 'number',
      sourceName: 'string',
      status: 'string',
      type: 'string',
      updated: 'boolean',
    };
  }

  validate() {
    if(this.schema && typeof (this.schema as any).validate === 'function') {
      (this.schema as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMmsTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetMmsTableResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * E7FB14F1-4ACD-5C73-A755-B302D70AB9AD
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
      data: GetMmsTableResponseBodyData,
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

