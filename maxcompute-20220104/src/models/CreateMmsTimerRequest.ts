// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateMmsTimerRequest extends $dara.Model {
  /**
   * @remarks
   * The mapping from the source column name to the destination column name.
   * 
   * @example
   * {"c-1":"c_1"}
   */
  columnMapping?: { [key: string]: string };
  /**
   * @remarks
   * Specifies whether to migrate the table data.
   * 
   * @example
   * true
   */
  enableDataMigration?: boolean;
  /**
   * @remarks
   * Specifies whether to migrate the table schema.
   * 
   * @example
   * true
   */
  enableSchemaMigration?: boolean;
  /**
   * @remarks
   * Specifies whether to enable verification. Currently, the verification method is to execute SELECT COUNT on the source and destination ends and compare the number of rows.
   * 
   * @example
   * false
   */
  enableVerification?: boolean;
  /**
   * @remarks
   * The name of the scheduled task.
   * 
   * @example
   * planA
   */
  name?: string;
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
   * The partition filter expression. Configure the partition filter expression corresponding to the specified table.
   * 
   * @example
   * {"student":"p1 >= \"2022-03-04\" and (p2 = 10 or p3 > 20) and p4 in (\"abc\", \"cde\")"}
   */
  partitionFilters?: { [key: string]: string };
  /**
   * @remarks
   * When type is set to Partitions, this parameter specifies the list of partition IDs of the tables to be migrated.
   */
  partitions?: number[];
  /**
   * @remarks
   * The schedule type of the scheduled task. Valid values: Daily (scheduled daily) and Hourly (scheduled hourly).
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
   * 2000014
   */
  sourceId?: number;
  /**
   * @remarks
   * The name of the source database. Note: This parameter is actually required. If it is not provided, the service returns ILLEGAL_ARGUMENT.
   * 
   * @example
   * src_db
   */
  srcDbName?: string;
  /**
   * @remarks
   * When type is set to Database, this parameter specifies the tables to be excluded from migration by using tableBlackList.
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
   * When type is set to Database, this parameter specifies the list of tables to be migrated. If tableWhiteList is not specified, all tables under the corresponding database are migrated.
   */
  tableWhiteList?: string[];
  /**
   * @remarks
   * When type is set to Tables, this parameter specifies the list of names of the tables to be migrated.
   */
  tables?: string[];
  /**
   * @remarks
   * The scheduled execution time. When scheduleType is set to Daily, the value is in the HH:MM format. When scheduleType is set to Hourly, the value is in the MM format.
   * 
   * @example
   * 12:00
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      columnMapping: 'columnMapping',
      enableDataMigration: 'enableDataMigration',
      enableSchemaMigration: 'enableSchemaMigration',
      enableVerification: 'enableVerification',
      name: 'name',
      others: 'others',
      partitionFilters: 'partitionFilters',
      partitions: 'partitions',
      scheduleType: 'scheduleType',
      sourceId: 'sourceId',
      srcDbName: 'srcDbName',
      tableBlackList: 'tableBlackList',
      tableMapping: 'tableMapping',
      tableWhiteList: 'tableWhiteList',
      tables: 'tables',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      enableDataMigration: 'boolean',
      enableSchemaMigration: 'boolean',
      enableVerification: 'boolean',
      name: 'string',
      others: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      partitionFilters: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      partitions: { 'type': 'array', 'itemType': 'number' },
      scheduleType: 'string',
      sourceId: 'number',
      srcDbName: 'string',
      tableBlackList: { 'type': 'array', 'itemType': 'string' },
      tableMapping: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      tableWhiteList: { 'type': 'array', 'itemType': 'string' },
      tables: { 'type': 'array', 'itemType': 'string' },
      value: 'string',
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

