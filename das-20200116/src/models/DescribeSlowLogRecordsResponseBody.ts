// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSlowLogRecordsResponseBodyDataLogsSqlTag extends $dara.Model {
  /**
   * @remarks
   * The comment.
   * 
   * @example
   * test
   */
  comments?: string;
  /**
   * @remarks
   * The SQL ID.
   * 
   * @example
   * 8ad7069f236bcdaaa9b3ae4b6299****
   */
  sqlId?: string;
  /**
   * @remarks
   * Multiple tags separated by commas.
   * 
   * @example
   * DAS_IMPORTANT,DAS_IN_PLAN
   */
  tags?: string;
  static names(): { [key: string]: string } {
    return {
      comments: 'Comments',
      sqlId: 'SqlId',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comments: 'string',
      sqlId: 'string',
      tags: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSlowLogRecordsResponseBodyDataLogs extends $dara.Model {
  /**
   * @remarks
   * The username.
   * 
   * @example
   * user1
   */
  accountName?: string;
  /**
   * @remarks
   * The name of the application.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * MyApp
   */
  applicationName?: string;
  /**
   * @remarks
   * The CPU query time.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 50
   */
  CPUTime?: number;
  /**
   * @remarks
   * The CPU query time in seconds.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 100
   */
  CPUTimeSeconds?: number;
  /**
   * @remarks
   * The IP address of the client that connects to the Redis proxy.
   * 
   * @example
   * 172.16.15.204
   */
  clientIp?: string;
  /**
   * @remarks
   * The command executed at the Redis proxy layer.
   * 
   * @example
   * GET
   */
  cmd?: string;
  /**
   * @remarks
   * The slow query statement.
   * > This parameter is supported only by Tair (Redis OSS-compatible) instances.
   * 
   * @example
   * GET async_c4d163675f44fe83f6214cf9ba5exxxx
   */
  command?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * test
   */
  DBName?: string;
  /**
   * @remarks
   * Redis Proxy DbId
   * 
   * @example
   * r-uf6cfc5e1bcb1xxx-db-5
   */
  dbId?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-2zebg30mk056g****
   */
  dbInstanceName?: string;
  /**
   * @remarks
   * The number of documents scanned when the MongoDB operation is executed.
   * 
   * @example
   * 100
   */
  docsExamined?: string;
  /**
   * @remarks
   * The extended field, which contains additional information about the SQL execution.
   * > This parameter is supported only by PolarDB for MySQL instances.
   * 
   * @example
   * {"use_imci": 0, "imci_flag": 2, "pq_workers": 0, "estimated_cost": 0, "estimated_cost_imci": -1}
   */
  extText?: string;
  /**
   * @remarks
   * Indicates whether the SQL statement was executed successfully. A value of 0 indicates success, and a non-zero value indicates a failed execution.
   * > This parameter is supported only by ApsaraDB for Lindorm instances.
   * 
   * @example
   * 1
   */
  fail?: string;
  /**
   * @remarks
   * The number of pulled rows on the compute node (CN) of a PolarDB-X 2.0 instance.
   * 
   * > This parameter is supported only by PolarDB-X 2.0 instances.
   * 
   * @example
   * 10
   */
  frows?: number;
  /**
   * @remarks
   * The source.
   * 
   * @example
   * 192.168.1.1
   */
  hostAddress?: string;
  /**
   * @remarks
   * The number of I/O writes.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 1
   */
  IOWrites?: number;
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * test
   */
  insName?: string;
  /**
   * @remarks
   * The number of index entries scanned in MongoDB.
   * 
   * @example
   * valueA
   */
  keysExamined?: string;
  /**
   * @remarks
   * The number of rows affected by the last statement.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 10
   */
  lastRowsCountAffected?: number;
  /**
   * @remarks
   * The lock wait time.
   * 
   * @example
   * 100
   */
  lockTime?: number;
  /**
   * @remarks
   * The lock wait time in seconds.
   * 
   * @example
   * 100
   */
  lockTimeSeconds?: number;
  /**
   * @remarks
   * The number of logical reads.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 1
   */
  logicalIOReads?: number;
  /**
   * @remarks
   * The namespace.
   * > This parameter is supported only by ApsaraDB for MongoDB instances.
   * 
   * @example
   * app.event
   */
  namespace?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * r-uf6cfc5e1xxx-proxy-11
   */
  nodeId?: string;
  /**
   * @remarks
   * The operation type.
   * > This parameter is supported only by ApsaraDB for MongoDB instances.
   * 
   * @example
   * getMore
   */
  opType?: string;
  /**
   * @remarks
   * The execution time at the Redis proxy layer.
   * 
   * @example
   * 2026-09-18 10:54:55.311
   */
  originTime?: string;
  /**
   * @remarks
   * The parameter values passed to the SQL statement in parameterized query scenarios. Multiple parameters are separated by commas.
   * > This parameter is supported only by ApsaraDB for Lindorm instances.
   * 
   * @example
   * [ 0x61, 2 , 1000 , 2000 ]
   */
  params?: string;
  /**
   * @remarks
   * The number of physical reads.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 1
   */
  physicalIOReads?: number;
  /**
   * @remarks
   * The SQL template.
   * 
   * @example
   * SELECT * FROM my_table WHERE ROWNUM <= 10
   */
  psql?: string;
  /**
   * @remarks
   * The query ID.
   * > This parameter is supported only by ApsaraDB for MongoDB instances.
   * 
   * @example
   * d236d0c4ae8485f6ffe5fdbe5e1bdxxx
   */
  queryId?: string;
  /**
   * @remarks
   * The start time of the query. The time is in the yyyy-MM-dd hh:mm:ss format (UTC).
   * 
   * @example
   * 2024-04-01 11:00:00
   */
  queryStartTime?: string;
  /**
   * @remarks
   * The query duration.
   * 
   * @example
   * 121
   */
  queryTime?: number;
  /**
   * @remarks
   * The query duration in seconds.
   * 
   * @example
   * 100
   */
  queryTimeSeconds?: number;
  /**
   * @remarks
   * The information returned when a slow query execution error occurs.
   * > This parameter is supported only by ApsaraDB for Lindorm instances.
   * 
   * @example
   * Query execution was interrupted
   */
  reason?: string;
  /**
   * @remarks
   * The unique identifier of the slow query log record.
   * > This parameter is supported only by ApsaraDB for Lindorm instances.
   * 
   * @example
   * d0d033a2-5111-4b8f-bb77-8ba11f0124bd
   */
  reqId?: string;
  /**
   * @remarks
   * The size of the request packet at the Redis proxy layer in bytes.
   * 
   * @example
   * 58
   */
  requestSize?: number;
  /**
   * @remarks
   * The size of the response packet at the Redis proxy layer in bytes.
   * 
   * @example
   * 1535916
   */
  responseSize?: number;
  /**
   * @remarks
   * The number of returned items.
   * 
   * @example
   * test
   */
  returnItemNumbers?: string;
  /**
   * @remarks
   * The number of returned rows.
   * > This parameter is supported only by ApsaraDB for MongoDB instances.
   * 
   * @example
   * 20
   */
  returnNum?: string;
  /**
   * @remarks
   * The total number of updated or returned rows on the compute node of a PolarDB-X 2.0 database instance.
   * 
   * > This parameter is supported only by PolarDB-X 2.0 instances.
   * 
   * @example
   * 20
   */
  rows?: number;
  /**
   * @remarks
   * The number of affected rows.
   * 
   * > This parameter is supported only by ApsaraDB RDS for SQL Server instances.
   * 
   * @example
   * 10
   */
  rowsCountAffected?: number;
  /**
   * @remarks
   * The number of scanned rows.
   * 
   * @example
   * 100
   */
  rowsExamined?: number;
  /**
   * @remarks
   * The number of returned rows.
   * 
   * @example
   * 10
   */
  rowsSent?: number;
  /**
   * @remarks
   * The total response time at the Redis proxy layer in microseconds.
   * 
   * @example
   * 2055
   */
  rt?: number;
  /**
   * @remarks
   * The SQL text.
   * 
   * @example
   * SELECT * FROM my_table WHERE ROWNUM <= 10
   */
  SQLText?: string;
  /**
   * @remarks
   * The data schema.
   * 
   * @example
   * HTTPS
   */
  scheme?: string;
  /**
   * @remarks
   * The number of requests to the data node (DN) from the compute node (CN) of a PolarDB-X 2.0 instance.
   * 
   * > This parameter is supported only by PolarDB-X 2.0 instances.
   * 
   * @example
   * 10
   */
  scnt?: number;
  /**
   * @remarks
   * The SQL template ID.
   * 
   * @example
   * sqlId
   */
  sqlId?: string;
  /**
   * @remarks
   * The tag.
   */
  sqlTag?: DescribeSlowLogRecordsResponseBodyDataLogsSqlTag;
  /**
   * @remarks
   * The type of the SQL statement. Valid values:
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
   * The child instance ID.
   * 
   * @example
   * r-8vb219d10038****
   */
  subInstanceId?: string;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * tableNameExample
   */
  tableName?: string;
  /**
   * @remarks
   * The template ID of a PolarDB-X 2.0 instance.
   * 
   * > This parameter is supported only by PolarDB-X 2.0 instances.
   * 
   * @example
   * 6a63b6ac4572abfaef7d1163f684****
   */
  templateId?: string;
  /**
   * @remarks
   * The thread ID.
   * 
   * @example
   * 57472578
   */
  threadId?: string;
  /**
   * @remarks
   * The log time. The time is a UNIX timestamp in seconds.
   * 
   * @example
   * 1747118812
   */
  timestamp?: number;
  /**
   * @remarks
   * The trace ID of a PolarDB-X 2.0 instance, which is the execution ID of the SQL statement on the data node.
   * 
   * > This parameter is supported only by PolarDB-X 2.0 instances.
   * 
   * @example
   * 074ce334-5247-40b9-b0c1-158aea5d****
   */
  traceId?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      applicationName: 'ApplicationName',
      CPUTime: 'CPUTime',
      CPUTimeSeconds: 'CPUTimeSeconds',
      clientIp: 'ClientIp',
      cmd: 'Cmd',
      command: 'Command',
      DBName: 'DBName',
      dbId: 'DbId',
      dbInstanceName: 'DbInstanceName',
      docsExamined: 'DocsExamined',
      extText: 'ExtText',
      fail: 'Fail',
      frows: 'Frows',
      hostAddress: 'HostAddress',
      IOWrites: 'IOWrites',
      insName: 'InsName',
      keysExamined: 'KeysExamined',
      lastRowsCountAffected: 'LastRowsCountAffected',
      lockTime: 'LockTime',
      lockTimeSeconds: 'LockTimeSeconds',
      logicalIOReads: 'LogicalIOReads',
      namespace: 'Namespace',
      nodeId: 'NodeId',
      opType: 'OpType',
      originTime: 'OriginTime',
      params: 'Params',
      physicalIOReads: 'PhysicalIOReads',
      psql: 'Psql',
      queryId: 'QueryId',
      queryStartTime: 'QueryStartTime',
      queryTime: 'QueryTime',
      queryTimeSeconds: 'QueryTimeSeconds',
      reason: 'Reason',
      reqId: 'ReqId',
      requestSize: 'RequestSize',
      responseSize: 'ResponseSize',
      returnItemNumbers: 'ReturnItemNumbers',
      returnNum: 'ReturnNum',
      rows: 'Rows',
      rowsCountAffected: 'RowsCountAffected',
      rowsExamined: 'RowsExamined',
      rowsSent: 'RowsSent',
      rt: 'Rt',
      SQLText: 'SQLText',
      scheme: 'Scheme',
      scnt: 'Scnt',
      sqlId: 'SqlId',
      sqlTag: 'SqlTag',
      sqlType: 'SqlType',
      subInstanceId: 'SubInstanceId',
      tableName: 'TableName',
      templateId: 'TemplateId',
      threadId: 'ThreadId',
      timestamp: 'Timestamp',
      traceId: 'TraceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      applicationName: 'string',
      CPUTime: 'number',
      CPUTimeSeconds: 'number',
      clientIp: 'string',
      cmd: 'string',
      command: 'string',
      DBName: 'string',
      dbId: 'string',
      dbInstanceName: 'string',
      docsExamined: 'string',
      extText: 'string',
      fail: 'string',
      frows: 'number',
      hostAddress: 'string',
      IOWrites: 'number',
      insName: 'string',
      keysExamined: 'string',
      lastRowsCountAffected: 'number',
      lockTime: 'number',
      lockTimeSeconds: 'number',
      logicalIOReads: 'number',
      namespace: 'string',
      nodeId: 'string',
      opType: 'string',
      originTime: 'string',
      params: 'string',
      physicalIOReads: 'number',
      psql: 'string',
      queryId: 'string',
      queryStartTime: 'string',
      queryTime: 'number',
      queryTimeSeconds: 'number',
      reason: 'string',
      reqId: 'string',
      requestSize: 'number',
      responseSize: 'number',
      returnItemNumbers: 'string',
      returnNum: 'string',
      rows: 'number',
      rowsCountAffected: 'number',
      rowsExamined: 'number',
      rowsSent: 'number',
      rt: 'number',
      SQLText: 'string',
      scheme: 'string',
      scnt: 'number',
      sqlId: 'string',
      sqlTag: DescribeSlowLogRecordsResponseBodyDataLogsSqlTag,
      sqlType: 'string',
      subInstanceId: 'string',
      tableName: 'string',
      templateId: 'string',
      threadId: 'string',
      timestamp: 'number',
      traceId: 'string',
    };
  }

  validate() {
    if(this.sqlTag && typeof (this.sqlTag as any).validate === 'function') {
      (this.sqlTag as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSlowLogRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The numeric ID of the instance.
   * 
   * @example
   * 100
   */
  dbInstanceId?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-bp157g54vy772****
   */
  dbInstanceName?: string;
  /**
   * @remarks
   * The end time of the query results. The time is in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 1672617600000
   */
  endTime?: string;
  /**
   * @remarks
   * The number of items in the log list on the current page.
   * 
   * @example
   * 10
   */
  itemsNumbers?: number;
  /**
   * @remarks
   * The returned data.
   */
  logs?: DescribeSlowLogRecordsResponseBodyDataLogs[];
  /**
   * @remarks
   * The maximum number of records per page for paging. Valid values: 5 to 100.
   * 
   * @example
   * 20
   */
  maxRecordsPerPage?: number;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * node123
   */
  nodeId?: string;
  /**
   * @remarks
   * The page number for paging. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumbers?: number;
  /**
   * @remarks
   * The start time of the query results. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1672531200000
   */
  startTime?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 100
   */
  totalRecords?: number;
  static names(): { [key: string]: string } {
    return {
      dbInstanceId: 'DbInstanceId',
      dbInstanceName: 'DbInstanceName',
      endTime: 'EndTime',
      itemsNumbers: 'ItemsNumbers',
      logs: 'Logs',
      maxRecordsPerPage: 'MaxRecordsPerPage',
      nodeId: 'NodeId',
      pageNumbers: 'PageNumbers',
      startTime: 'StartTime',
      totalRecords: 'TotalRecords',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbInstanceId: 'number',
      dbInstanceName: 'string',
      endTime: 'string',
      itemsNumbers: 'number',
      logs: { 'type': 'array', 'itemType': DescribeSlowLogRecordsResponseBodyDataLogs },
      maxRecordsPerPage: 'number',
      nodeId: 'string',
      pageNumbers: 'number',
      startTime: 'string',
      totalRecords: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.logs)) {
      $dara.Model.validateArray(this.logs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSlowLogRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * DBLogRecords<SlowLogItem>
   */
  data?: DescribeSlowLogRecordsResponseBodyData;
  /**
   * @remarks
   * The message returned for the request.
   * > If the request is successful, **Successful** is returned. If the request fails, an error message such as an error code is returned.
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
   * A1C79EE2-D04D-571B-8C60-961FAF8E****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * 
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: string;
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
      code: 'string',
      data: DescribeSlowLogRecordsResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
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

