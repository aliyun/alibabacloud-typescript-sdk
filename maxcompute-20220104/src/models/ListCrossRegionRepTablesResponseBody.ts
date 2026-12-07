// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossRegionRepTablesResponseBodyDataCrossRegionRepTables extends $dara.Model {
  /**
   * @remarks
   * The data version time in the backup region. For partitioned tables with partition statistics, the backup version time of the same partition mentioned above is used. The format is yyyy-MM-dd HH:mm:ss, and the time zone is UTC+8.
   * 
   * @example
   * 2026-12-03 16:19:30
   */
  backupDataVersionTime?: string;
  /**
   * @remarks
   * The number of partitions with identical primary and secondary data versions among the partitions involved in the statistics. This field applies to partitioned tables.
   * 
   * @example
   * 11
   */
  consistentPartitionCnt?: number;
  /**
   * @remarks
   * The difference between the data version time in the primary region and the corresponding backup version time, in milliseconds.
   * 
   * @example
   * 30000
   */
  delay?: number;
  /**
   * @remarks
   * Indicates whether the primary and secondary data versions are consistent. For non-partitioned tables, the primary and secondary versions of the table are compared. For partitioned tables, true is returned only when partition statistics are obtained and all partitions involved in the statistics are consistent.
   */
  isConsistent?: boolean;
  /**
   * @remarks
   * Indicates whether the table is a partitioned table. Valid values:
   * - true: The table is a partitioned table.
   * - false: The table is a non-partitioned table.
   */
  isPartitioned?: boolean;
  /**
   * @remarks
   * The number of partitions involved in consistency statistics. Only partitions whose data versions can be read on both the primary and secondary sides are counted. This field applies to partitioned tables.
   * 
   * @example
   * 12
   */
  partitionCnt?: number;
  /**
   * @remarks
   * The data version time in the primary region. For partitioned tables with partition statistics, the latest primary region version time among the partitions involved in the statistics is used. The format is yyyy-MM-dd HH:mm:ss, and the time zone is UTC+8.
   * 
   * @example
   * 2026-12-03 16:20:00
   */
  primaryDataVersionTime?: string;
  /**
   * @remarks
   * The name of the MaxCompute project that serves as the replication source.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * default
   */
  schemaName?: string;
  /**
   * @remarks
   * The table ID. This field is not returned in the current API implementation.
   * 
   * @example
   * tableId-xxx
   */
  tableId?: string;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * sales_detail
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      backupDataVersionTime: 'backupDataVersionTime',
      consistentPartitionCnt: 'consistentPartitionCnt',
      delay: 'delay',
      isConsistent: 'isConsistent',
      isPartitioned: 'isPartitioned',
      partitionCnt: 'partitionCnt',
      primaryDataVersionTime: 'primaryDataVersionTime',
      projectName: 'projectName',
      schemaName: 'schemaName',
      tableId: 'tableId',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupDataVersionTime: 'string',
      consistentPartitionCnt: 'number',
      delay: 'number',
      isConsistent: 'boolean',
      isPartitioned: 'boolean',
      partitionCnt: 'number',
      primaryDataVersionTime: 'string',
      projectName: 'string',
      schemaName: 'string',
      tableId: 'string',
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

export class ListCrossRegionRepTablesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of table replication details on the current page. If no matching replication tasks are found or no matching tables exist on the current page, an empty list is returned.
   */
  crossRegionRepTables?: ListCrossRegionRepTablesResponseBodyDataCrossRegionRepTables[];
  /**
   * @remarks
   * The page number used for the current query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The actual maximum number of entries per page used for the current query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of internal tables that match the query conditions. Only tables that have a cluster storage path are counted.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      crossRegionRepTables: 'crossRegionRepTables',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crossRegionRepTables: { 'type': 'array', 'itemType': ListCrossRegionRepTablesResponseBodyDataCrossRegionRepTables },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.crossRegionRepTables)) {
      $dara.Model.validateArray(this.crossRegionRepTables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossRegionRepTablesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query result, which includes the table replication details on the current page. If matching replication tasks are found, pagination information is also returned.
   */
  data?: ListCrossRegionRepTablesResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails. For example, if the page number is less than 1, ILLEGAL_ARGUMENT is returned.
   * 
   * @example
   * ILLEGAL_ARGUMENT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * pageNumber should be bigger than 0
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request. A value of 200 indicates that the query is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can provide this value for troubleshooting.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListCrossRegionRepTablesResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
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

