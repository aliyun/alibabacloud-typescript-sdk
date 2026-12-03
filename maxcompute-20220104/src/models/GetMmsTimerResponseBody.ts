// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMmsTimerResponseBodyDataConfig extends $dara.Model {
  /**
   * @remarks
   * The mapping of source column names to destination column names.
   * 
   * @example
   * {"c-1":"c_2"}
   */
  columnMapping?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether to migrate table data.
   */
  enableDataMigration?: boolean;
  /**
   * @remarks
   * Specifies whether to migrate the table schema.
   */
  enableSchemaMigration?: boolean;
  /**
   * @remarks
   * Specifies whether to enable verification. Currently, the verification method is to execute SELECT COUNT on the source and destination to compare the number of rows.
   * 
   * @example
   * true
   */
  enableVerification?: boolean;
  /**
   * @remarks
   * Other configuration information.
   * 
   * @example
   * {}
   */
  others?: { [key: string]: any };
  /**
   * @remarks
   * The partition filter expression. This parameter configures the partition filter expression for a specified table.
   * 
   * @example
   * {"student":"p1 >= \"2022-03-04\""}
   */
  partitionFilters?: { [key: string]: string };
  /**
   * @remarks
   * When type is set to Partitions, this parameter specifies the list of partition IDs for the tables to be migrated.
   */
  partitions?: number[];
  /**
   * @remarks
   * When type is set to Database, this parameter specifies the tables to be excluded from migration.
   */
  tableBlackList?: string[];
  /**
   * @remarks
   * The mapping from the source table name to the destination table name.
   * 
   * @example
   * {"a":"a1"}
   */
  tableMapping?: { [key: string]: string };
  /**
   * @remarks
   * When type is set to Database, this parameter specifies the list of tables to be migrated. If tableWhiteList is not specified, all tables in the corresponding database are migrated.
   */
  tableWhiteList?: string[];
  /**
   * @remarks
   * When type is set to Tables, this parameter specifies the list of names of the tables to be migrated.
   */
  tables?: string[];
  static names(): { [key: string]: string } {
    return {
      columnMapping: 'columnMapping',
      enableDataMigration: 'enableDataMigration',
      enableSchemaMigration: 'enableSchemaMigration',
      enableVerification: 'enableVerification',
      others: 'others',
      partitionFilters: 'partitionFilters',
      partitions: 'partitions',
      tableBlackList: 'tableBlackList',
      tableMapping: 'tableMapping',
      tableWhiteList: 'tableWhiteList',
      tables: 'tables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      enableDataMigration: 'boolean',
      enableSchemaMigration: 'boolean',
      enableVerification: 'boolean',
      others: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      partitionFilters: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      partitions: { 'type': 'array', 'itemType': 'number' },
      tableBlackList: { 'type': 'array', 'itemType': 'string' },
      tableMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      tableWhiteList: { 'type': 'array', 'itemType': 'string' },
      tables: { 'type': 'array', 'itemType': 'string' },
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

export class GetMmsTimerResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The configuration of the migration job.
   */
  config?: GetMmsTimerResponseBodyDataConfig;
  /**
   * @remarks
   * The time when the task was created.
   * The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1730946421757
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the source database.
   * 
   * @example
   * 23
   */
  dbId?: number;
  /**
   * @remarks
   * The ID of the scheduled task.
   * 
   * @example
   * 2523
   */
  id?: number;
  /**
   * @remarks
   * The name of the scheduled task.
   * 
   * @example
   * sale_detail
   */
  name?: string;
  /**
   * @remarks
   * The scheduling type of the scheduled task.
   * 
   * @example
   * Daily
   */
  scheduleType?: string;
  /**
   * @remarks
   * The ID of the data source.
   * 
   * @example
   * 2000017
   */
  sourceId?: number;
  /**
   * @remarks
   * The name of the source database.
   * 
   * @example
   * mms_test
   */
  srcDbName?: string;
  /**
   * @remarks
   * Specifies whether the task is stopped.
   * 
   * @example
   * false
   */
  stopped?: boolean;
  /**
   * @remarks
   * The type of the migration job, which determines the scope of objects to be migrated when the scheduled task is executed.
   * 
   * @example
   * Tables
   */
  type?: string;
  /**
   * @remarks
   * The latest update time of the scheduled task.
   * The time is displayed in ISO 8601 format in UTC, such as YYYY-MM-DDThh:mm:ssZ.
   * 
   * @example
   * 2026-04-01T02:18:01Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The value of the scheduling parameter for the scheduled task. When scheduleType is set to Daily, specify the hour and minute for daily execution in the 24-hour format, such as 09:30. When scheduleType is set to Hourly, specify the minute for hourly execution, with a value ranging from 0 to 59. The matching is performed based on the default time zone of the server JVM.
   * 
   * @example
   * 09:30
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      createTime: 'createTime',
      dbId: 'dbId',
      id: 'id',
      name: 'name',
      scheduleType: 'scheduleType',
      sourceId: 'sourceId',
      srcDbName: 'srcDbName',
      stopped: 'stopped',
      type: 'type',
      updateTime: 'updateTime',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: GetMmsTimerResponseBodyDataConfig,
      createTime: 'string',
      dbId: 'number',
      id: 'number',
      name: 'string',
      scheduleType: 'string',
      sourceId: 'number',
      srcDbName: 'string',
      stopped: 'boolean',
      type: 'string',
      updateTime: 'string',
      value: 'string',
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

export class GetMmsTimerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: GetMmsTimerResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0a06dfe716674588654372173ec0da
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
      data: GetMmsTimerResponseBodyData,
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

