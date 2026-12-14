// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAuditLogsResponseBodyColumns extends $dara.Model {
  /**
   * @remarks
   * The historical aggregation capability flag. Grouping is subject to Groupable, and aggregate functions are subject to the SupportedAggregateFunctions of the column.
   * 
   * @example
   * false
   */
  aggregatable?: boolean;
  /**
   * @remarks
   * The description of the field.
   * 
   * @example
   * example
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the column can be used as a filter field. This is also subject to the limitations of SupportedOperators.
   * 
   * @example
   * false
   */
  filterable?: boolean;
  /**
   * @remarks
   * The name of the field. The original name returned by the current schema is used during the query.
   * 
   * @example
   * account
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the column allows null values. Missing values cannot be forcibly converted to zero or empty strings.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * Indicates whether the column can be used as an OrderBy field.
   * 
   * @example
   * false
   */
  sortable?: boolean;
  /**
   * @remarks
   * The filter operators supported by the field. Arbitrary operators cannot be used simply because the field is readable.
   * 
   * @example
   * ["EQ"]
   */
  supportedOperators?: string[];
  /**
   * @remarks
   * The logical type of the field. Values such as numbers, booleans, timestamps, and nulls are processed based on this type.
   * 
   * @example
   * string
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      aggregatable: 'Aggregatable',
      description: 'Description',
      filterable: 'Filterable',
      name: 'Name',
      nullable: 'Nullable',
      sortable: 'Sortable',
      supportedOperators: 'SupportedOperators',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregatable: 'boolean',
      description: 'string',
      filterable: 'boolean',
      name: 'string',
      nullable: 'boolean',
      sortable: 'boolean',
      supportedOperators: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedOperators)) {
      $dara.Model.validateArray(this.supportedOperators);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAuditLogsResponseBodyDataCompleteness extends $dara.Model {
  /**
   * @remarks
   * The committed data watermark in ISO 8601 format. If this is earlier than the request end time, the entire window cannot be claimed as complete.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  completeThrough?: string;
  /**
   * @remarks
   * The estimated data ingestion lag in seconds. A missing value indicates that the lag is unknown and is not defaulted to 0.
   * 
   * @example
   * 1
   */
  ingestionLagSeconds?: number;
  /**
   * @remarks
   * The time of the most recent event in the currently visible data, in ISO 8601 format. This value may be empty.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  latestEventTime?: string;
  /**
   * @remarks
   * The current data completeness status. Combine this with CompleteThrough to determine window coverage. The status itself does not prove end-to-end zero loss.
   * 
   * @example
   * READY
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      completeThrough: 'CompleteThrough',
      ingestionLagSeconds: 'IngestionLagSeconds',
      latestEventTime: 'LatestEventTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completeThrough: 'string',
      ingestionLagSeconds: 'number',
      latestEventTime: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAuditLogsResponseBodyStatistics extends $dara.Model {
  /**
   * @remarks
   * The query duration reported by the service for this request, in milliseconds.
   * 
   * @example
   * 1
   */
  elapsedMillis?: number;
  /**
   * @remarks
   * The number of rows returned in this response. This is not the total number of rows for the entire query or instance.
   * 
   * @example
   * 1
   */
  returnedRows?: number;
  /**
   * @remarks
   * The number of bytes scanned by this query. This is not equal to the number of bytes returned or downloaded.
   * 
   * @example
   * 1
   */
  scannedBytes?: number;
  /**
   * @remarks
   * The number of rows scanned by this query. This is not equal to the number of rows returned.
   * 
   * @example
   * 1
   */
  scannedRows?: number;
  static names(): { [key: string]: string } {
    return {
      elapsedMillis: 'ElapsedMillis',
      returnedRows: 'ReturnedRows',
      scannedBytes: 'ScannedBytes',
      scannedRows: 'ScannedRows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      elapsedMillis: 'number',
      returnedRows: 'number',
      scannedBytes: 'number',
      scannedRows: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryAuditLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned column definitions.
   * 
   * @example
   * [{"Name":"account","Type":"string"}]
   */
  columns?: QueryAuditLogsResponseBodyColumns[];
  /**
   * @remarks
   * The data integrity information.
   * 
   * @example
   * {"Status":"READY","CompleteThrough":"2026-12-01T00:00:00Z","LatestEventTime":"2026-12-01T00:00:00Z","IngestionLagSeconds":1}
   */
  dataCompleteness?: QueryAuditLogsResponseBodyDataCompleteness;
  /**
   * @remarks
   * Indicates whether the result is from a dry run.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The estimated number of bytes to be scanned. This is returned during a dry run.
   * 
   * @example
   * 1
   */
  estimatedScannedBytes?: number;
  /**
   * @remarks
   * The maximum number of records to return for this query.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The cursor for the next page. An empty value indicates that no more data is available.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The query ID.
   * 
   * @example
   * example
   */
  queryId?: string;
  /**
   * @remarks
   * The list of SQL asset detail records. Each record is a dynamic key-value structure, and the field types are defined by the columns with the same names in Columns.
   * 
   * @example
   * [{}]
   */
  records?: { [key: string]: any }[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The schema version.
   * 
   * @example
   * schema-version-from-response
   */
  schemaVersion?: string;
  /**
   * @remarks
   * The snapshot ID used for the detail pagination chain in this request. Subsequent pages maintain the same snapshot ID.
   * 
   * @example
   * example
   */
  snapshotId?: string;
  /**
   * @remarks
   * The query statistics information.
   * 
   * @example
   * {"ScannedBytes":1,"ScannedRows":1,"ReturnedRows":1,"ElapsedMillis":1}
   */
  statistics?: QueryAuditLogsResponseBodyStatistics;
  /**
   * @remarks
   * Indicates whether the result is truncated.
   * 
   * @example
   * false
   */
  truncated?: boolean;
  /**
   * @remarks
   * The list of warning messages.
   * 
   * @example
   * ["example"]
   */
  warnings?: string[];
  static names(): { [key: string]: string } {
    return {
      columns: 'Columns',
      dataCompleteness: 'DataCompleteness',
      dryRun: 'DryRun',
      estimatedScannedBytes: 'EstimatedScannedBytes',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      queryId: 'QueryId',
      records: 'Records',
      requestId: 'RequestId',
      schemaVersion: 'SchemaVersion',
      snapshotId: 'SnapshotId',
      statistics: 'Statistics',
      truncated: 'Truncated',
      warnings: 'Warnings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': QueryAuditLogsResponseBodyColumns },
      dataCompleteness: QueryAuditLogsResponseBodyDataCompleteness,
      dryRun: 'boolean',
      estimatedScannedBytes: 'number',
      maxResults: 'number',
      nextToken: 'string',
      queryId: 'string',
      records: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      requestId: 'string',
      schemaVersion: 'string',
      snapshotId: 'string',
      statistics: QueryAuditLogsResponseBodyStatistics,
      truncated: 'boolean',
      warnings: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    if(this.dataCompleteness && typeof (this.dataCompleteness as any).validate === 'function') {
      (this.dataCompleteness as any).validate();
    }
    if(Array.isArray(this.records)) {
      $dara.Model.validateArray(this.records);
    }
    if(this.statistics && typeof (this.statistics as any).validate === 'function') {
      (this.statistics as any).validate();
    }
    if(Array.isArray(this.warnings)) {
      $dara.Model.validateArray(this.warnings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

