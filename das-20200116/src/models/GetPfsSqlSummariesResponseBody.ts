// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPfsSqlSummariesResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The average SQL execution duration. Unit: milliseconds.
   * 
   * @example
   * 0.1717
   */
  avgLatency?: number;
  /**
   * @remarks
   * The total number of executions.
   * 
   * @example
   * 100000
   */
  count?: number;
  /**
   * @remarks
   * The proportion of executions.
   * 
   * @example
   * 0.0586
   */
  countRate?: number;
  /**
   * @remarks
   * The ratio of the CPU execution time to the total SQL execution time.
   * 
   * @example
   * 0
   */
  cpuRate?: number;
  /**
   * @remarks
   * The CPU execution time. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  cpuTime?: number;
  /**
   * @remarks
   * The readable data timestamp. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  dataReadTime?: number;
  /**
   * @remarks
   * The number of readable data nodes.
   * 
   * @example
   * 0
   */
  dataReads?: number;
  /**
   * @remarks
   * The data write time. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  dataWriteTime?: number;
  /**
   * @remarks
   * The number of writable data nodes.
   * 
   * @example
   * 0
   */
  dataWrites?: number;
  /**
   * @remarks
   * The database name.
   * 
   * @example
   * testDB
   */
  db?: string;
  /**
   * @remarks
   * The actual execution time. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  elapsedTime?: number;
  /**
   * @remarks
   * The number of errors.
   * 
   * @example
   * 0
   */
  errCount?: number;
  /**
   * @remarks
   * The first execution time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * @example
   * 1659308149000
   */
  firstTime?: number;
  /**
   * @remarks
   * Specifies whether a full table scan is performed. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  fullScan?: boolean;
  /**
   * @remarks
   * The primary key ID.
   * 
   * @example
   * 26186357
   */
  id?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-2ze8g2am97624****
   */
  instanceId?: string;
  /**
   * @remarks
   * The last modification time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * @example
   * 1661306520000
   */
  lastTime?: number;
  /**
   * @remarks
   * The average lock wait time. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  lockLatencyAvg?: number;
  /**
   * @remarks
   * The logical database ID.
   * 
   * @example
   * 58275984
   */
  logicId?: number;
  /**
   * @remarks
   * The number of logical nodes.
   * 
   * @example
   * 0
   */
  logicReads?: number;
  /**
   * @remarks
   * The maximum execution duration. Unit: milliseconds.
   * 
   * @example
   * 36.233
   */
  maxLatency?: number;
  /**
   * @remarks
   * The number of mutex spins.
   * 
   * @example
   * 1
   */
  mutexSpins?: number;
  /**
   * @remarks
   * The number of mutex waits.
   * 
   * @example
   * 1
   */
  mutexWaits?: number;
  /**
   * @remarks
   * The node ID.
   * > This parameter is returned for ApsaraDB RDS for MySQL Cluster Edition or PolarDB for MySQL instances.
   * 
   * @example
   * r-x****-db-0
   */
  nodeId?: string;
  /**
   * @remarks
   * The number of physical asynchronous nodes.
   * 
   * @example
   * 0
   */
  physicalAsyncReads?: number;
  /**
   * @remarks
   * The number of physical nodes.
   * 
   * @example
   * 0
   */
  physicalReads?: number;
  /**
   * @remarks
   * The SQL template.
   * 
   * @example
   * select ?
   */
  psql?: string;
  /**
   * @remarks
   * The number of redo nodes.
   * 
   * @example
   * 0
   */
  redoWrites?: number;
  /**
   * @remarks
   * The number of affected rows.
   * 
   * @example
   * 0
   */
  rowsAffected?: number;
  /**
   * @remarks
   * The average number of affected rows.
   * 
   * @example
   * 0
   */
  rowsAffectedAvg?: number;
  /**
   * @remarks
   * The total number of scanned rows.
   * 
   * @example
   * 100
   */
  rowsExamined?: number;
  /**
   * @remarks
   * The average number of scanned rows.
   * 
   * @example
   * 0
   */
  rowsExaminedAvg?: number;
  /**
   * @remarks
   * The average number of sent rows.
   * 
   * @example
   * 0
   */
  rowsSendAvg?: number;
  /**
   * @remarks
   * The number of returned rows.
   * 
   * @example
   * 0
   */
  rowsSent?: number;
  /**
   * @remarks
   * The average number of rows returned per SQL statement.
   * 
   * @example
   * 0.52
   */
  rowsSentAvg?: number;
  /**
   * @remarks
   * The number of sorted rows.
   * 
   * @example
   * 0
   */
  rowsSorted?: number;
  /**
   * @remarks
   * The proportion of the execution duration.
   * 
   * @example
   * 0.1384
   */
  rtRate?: number;
  /**
   * @remarks
   * Specifies whether read/write splitting is enabled. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  rwlockOsWaits?: number;
  /**
   * @remarks
   * The read/write splitting parameter.
   * 
   * @example
   * 0
   */
  rwlockSpinRounds?: number;
  /**
   * @remarks
   * Specifies whether multiple index scanning is enabled. Valid values:
   * 
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * @example
   * 0
   */
  rwlockSpinWaits?: number;
  /**
   * @remarks
   * The average number of joins that perform table scans without using indexes.
   * >Notice: If the value of this parameter is not 0, carefully check the indexes of the table.
   * 
   * @example
   * 0
   */
  selectFullJoinAvg?: number;
  /**
   * @remarks
   * The average number of range joins.
   * 
   * @example
   * 0
   */
  selectFullRangeJoinAvg?: number;
  /**
   * @remarks
   * The average selection range.
   * 
   * @example
   * 0
   */
  selectRangeAvg?: number;
  /**
   * @remarks
   * The average number of scans.
   * 
   * @example
   * 0
   */
  selectScanAvg?: number;
  /**
   * @remarks
   * The semi-synchronous delay time. Unit: milliseconds.
   * 
   * @example
   * 0.12
   */
  semisyncDelayTime?: number;
  /**
   * @remarks
   * The server lock time. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  serverLockTime?: number;
  /**
   * @remarks
   * The number of merge passes that the sorting algorithm must perform.
   * 
   * @example
   * 0
   */
  sortMergePasses?: number;
  /**
   * @remarks
   * The average number of range sorts.
   * 
   * @example
   * 0
   */
  sortRangeAvg?: number;
  /**
   * @remarks
   * The average number of sorted rows.
   * 
   * @example
   * 0
   */
  sortRowsAvg?: number;
  /**
   * @remarks
   * The average number of sort scans.
   * 
   * @example
   * 0
   */
  sortScanAvg?: number;
  /**
   * @remarks
   * The SQL template ID.
   * 
   * @example
   * 2e8147b5ca2dfc640dfd5e43d96a****
   */
  sqlId?: string;
  /**
   * @remarks
   * The SQL type. Valid values:
   * - **SELECT**
   * - **UPDATE**
   * - **DELETE**
   * 
   * @example
   * SELECT
   */
  sqlType?: string;
  /**
   * @remarks
   * The database table name.
   */
  tables?: string[];
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * 0
   */
  timerWaitAvg?: number;
  /**
   * @remarks
   * The data date in the UNIX timestamp format. Unit: milliseconds.
   * 
   * @example
   * 1643040000000
   */
  timestamp?: number;
  /**
   * @remarks
   * The number of temporary disk tables.
   * 
   * @example
   * 0
   */
  tmpDiskTables?: number;
  /**
   * @remarks
   * The average number of temporary disk tables.
   * 
   * @example
   * 0
   */
  tmpDiskTablesAvg?: number;
  /**
   * @remarks
   * The number of temporary tables.
   * 
   * @example
   * 0
   */
  tmpTables?: number;
  /**
   * @remarks
   * The average number of temporary tables.
   * 
   * @example
   * 0
   */
  tmpTablesAvg?: number;
  /**
   * @remarks
   * The total execution duration. Unit: milliseconds.
   * 
   * @example
   * 60913.256
   */
  totalLatency?: number;
  /**
   * @remarks
   * The storage transaction lock time. Unit: milliseconds.
   * 
   * @example
   * 0
   */
  transactionLockTime?: number;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * 196278346919****
   */
  userId?: string;
  /**
   * @remarks
   * The number of warnings.
   * 
   * @example
   * 0
   */
  warnCount?: number;
  static names(): { [key: string]: string } {
    return {
      avgLatency: 'AvgLatency',
      count: 'Count',
      countRate: 'CountRate',
      cpuRate: 'CpuRate',
      cpuTime: 'CpuTime',
      dataReadTime: 'DataReadTime',
      dataReads: 'DataReads',
      dataWriteTime: 'DataWriteTime',
      dataWrites: 'DataWrites',
      db: 'Db',
      elapsedTime: 'ElapsedTime',
      errCount: 'ErrCount',
      firstTime: 'FirstTime',
      fullScan: 'FullScan',
      id: 'Id',
      instanceId: 'InstanceId',
      lastTime: 'LastTime',
      lockLatencyAvg: 'LockLatencyAvg',
      logicId: 'LogicId',
      logicReads: 'LogicReads',
      maxLatency: 'MaxLatency',
      mutexSpins: 'MutexSpins',
      mutexWaits: 'MutexWaits',
      nodeId: 'NodeId',
      physicalAsyncReads: 'PhysicalAsyncReads',
      physicalReads: 'PhysicalReads',
      psql: 'Psql',
      redoWrites: 'RedoWrites',
      rowsAffected: 'RowsAffected',
      rowsAffectedAvg: 'RowsAffectedAvg',
      rowsExamined: 'RowsExamined',
      rowsExaminedAvg: 'RowsExaminedAvg',
      rowsSendAvg: 'RowsSendAvg',
      rowsSent: 'RowsSent',
      rowsSentAvg: 'RowsSentAvg',
      rowsSorted: 'RowsSorted',
      rtRate: 'RtRate',
      rwlockOsWaits: 'RwlockOsWaits',
      rwlockSpinRounds: 'RwlockSpinRounds',
      rwlockSpinWaits: 'RwlockSpinWaits',
      selectFullJoinAvg: 'SelectFullJoinAvg',
      selectFullRangeJoinAvg: 'SelectFullRangeJoinAvg',
      selectRangeAvg: 'SelectRangeAvg',
      selectScanAvg: 'SelectScanAvg',
      semisyncDelayTime: 'SemisyncDelayTime',
      serverLockTime: 'ServerLockTime',
      sortMergePasses: 'SortMergePasses',
      sortRangeAvg: 'SortRangeAvg',
      sortRowsAvg: 'SortRowsAvg',
      sortScanAvg: 'SortScanAvg',
      sqlId: 'SqlId',
      sqlType: 'SqlType',
      tables: 'Tables',
      timerWaitAvg: 'TimerWaitAvg',
      timestamp: 'Timestamp',
      tmpDiskTables: 'TmpDiskTables',
      tmpDiskTablesAvg: 'TmpDiskTablesAvg',
      tmpTables: 'TmpTables',
      tmpTablesAvg: 'TmpTablesAvg',
      totalLatency: 'TotalLatency',
      transactionLockTime: 'TransactionLockTime',
      userId: 'UserId',
      warnCount: 'WarnCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avgLatency: 'number',
      count: 'number',
      countRate: 'number',
      cpuRate: 'number',
      cpuTime: 'number',
      dataReadTime: 'number',
      dataReads: 'number',
      dataWriteTime: 'number',
      dataWrites: 'number',
      db: 'string',
      elapsedTime: 'number',
      errCount: 'number',
      firstTime: 'number',
      fullScan: 'boolean',
      id: 'number',
      instanceId: 'string',
      lastTime: 'number',
      lockLatencyAvg: 'number',
      logicId: 'number',
      logicReads: 'number',
      maxLatency: 'number',
      mutexSpins: 'number',
      mutexWaits: 'number',
      nodeId: 'string',
      physicalAsyncReads: 'number',
      physicalReads: 'number',
      psql: 'string',
      redoWrites: 'number',
      rowsAffected: 'number',
      rowsAffectedAvg: 'number',
      rowsExamined: 'number',
      rowsExaminedAvg: 'number',
      rowsSendAvg: 'number',
      rowsSent: 'number',
      rowsSentAvg: 'number',
      rowsSorted: 'number',
      rtRate: 'number',
      rwlockOsWaits: 'number',
      rwlockSpinRounds: 'number',
      rwlockSpinWaits: 'number',
      selectFullJoinAvg: 'number',
      selectFullRangeJoinAvg: 'number',
      selectRangeAvg: 'number',
      selectScanAvg: 'number',
      semisyncDelayTime: 'number',
      serverLockTime: 'number',
      sortMergePasses: 'number',
      sortRangeAvg: 'number',
      sortRowsAvg: 'number',
      sortScanAvg: 'number',
      sqlId: 'string',
      sqlType: 'string',
      tables: { 'type': 'array', 'itemType': 'string' },
      timerWaitAvg: 'number',
      timestamp: 'number',
      tmpDiskTables: 'number',
      tmpDiskTablesAvg: 'number',
      tmpTables: 'number',
      tmpTablesAvg: 'number',
      totalLatency: 'number',
      transactionLockTime: 'number',
      userId: 'string',
      warnCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tables)) {
      $dara.Model.validateArray(this.tables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetPfsSqlSummariesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * None
   */
  extra?: any;
  /**
   * @remarks
   * The list of details.
   */
  list?: GetPfsSqlSummariesResponseBodyDataList[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The maximum number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 264
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      extra: 'Extra',
      list: 'List',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extra: 'any',
      list: { 'type': 'array', 'itemType': GetPfsSqlSummariesResponseBodyDataList },
      pageNo: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetPfsSqlSummariesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The response data.
   */
  data?: GetPfsSqlSummariesResponseBodyData;
  /**
   * @remarks
   * The response message.
   * >If the request is successful, this parameter returns **Successful**. If the request fails, this parameter returns the exception information, such as the error code.
   * 
   * @example
   * Successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 54F3DBAE-9420-511A-9C29-265E8C04****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: GetPfsSqlSummariesResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

