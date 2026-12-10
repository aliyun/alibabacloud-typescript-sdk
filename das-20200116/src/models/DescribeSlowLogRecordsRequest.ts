// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSlowLogRecordsRequestFilters extends $dara.Model {
  /**
   * @remarks
   * The filter parameter.
   * 
   * > For more information, see the supplementary notes.
   * 
   * @example
   * None
   */
  key?: string;
  /**
   * @remarks
   * The value of the filter parameter.
   * 
   * @example
   * None
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSlowLogRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order. Default value: **true**.
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  asc?: boolean;
  /**
   * @remarks
   * The end time of the query. The time is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1634972640000
   */
  endTime?: number;
  /**
   * @remarks
   * The list of filter conditions.
   */
  filters?: DescribeSlowLogRecordsRequestFilters[];
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-8vbk4xz99su8****
   */
  instanceId?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * pi-d9j9fe7wq7t9i****
   */
  nodeId?: string;
  /**
   * @remarks
   * - **Common to all engines** 
   *   - QueryTimeSeconds: the query duration in seconds.
   *   - Timestamp: the timestamp.
   * 
   * - **SQL-based engines (MySQL, PolarDB for MySQL, PostgreSQL, PolarDB for PostgreSQL, PolarDB for Oracle, and PolarDB-X DN)**
   *   - LockTimeSeconds: the lock duration in seconds.
   *   - RowsExamined: the number of examined rows.
   *   - RowsSent: the number of returned rows.
   * 
   * - **MongoDB**
   *   - KeysExamined: the number of scanned index entries.
   *   - DocExamined: the number of scanned documents.
   *   - ReturnNum: the number of returned rows.
   * 
   * - **SQL Server**
   *   - CPUTimeSeconds: the CPU time.
   *   - IOWrites: the number of I/O writes.
   *   - LastRowsCountAffected: the number of rows affected by the last operation.
   *   - LogicalIOReads: the number of logical I/O reads.
   *   - PhysicalIOReads: the number of physical I/O reads.
   *   - RowsCountAffected: the number of affected rows.
   * 
   * - **PolarDB-X CN**
   *   - RowsSent: the number of returned or updated rows.
   *   - Frows: the number of fetched rows.
   *   - Scnt: the number of physical SQL statements.
   * 
   * @example
   * QueryTimeSeconds
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The start time of the query. The time is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1596177993000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      asc: 'Asc',
      endTime: 'EndTime',
      filters: 'Filters',
      instanceId: 'InstanceId',
      nodeId: 'NodeId',
      orderBy: 'OrderBy',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asc: 'boolean',
      endTime: 'number',
      filters: { 'type': 'array', 'itemType': DescribeSlowLogRecordsRequestFilters },
      instanceId: 'string',
      nodeId: 'string',
      orderBy: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      startTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

