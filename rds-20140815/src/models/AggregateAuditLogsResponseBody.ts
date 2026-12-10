// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAuditLogsResponseBodyColumns extends $dara.Model {
  /**
   * @remarks
   * The historical aggregation capability marker. Grouping is subject to Groupable, and aggregate functions are subject to the SupportedAggregateFunctions of the column.
   * 
   * @example
   * false
   */
  aggregatable?: boolean;
  /**
   * @remarks
   * The field description.
   * 
   * @example
   * example
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether the column can be used as a filter field. This is also subject to the limits of SupportedOperators.
   * 
   * @example
   * false
   */
  filterable?: boolean;
  /**
   * @remarks
   * The field name. The original name returned by the current schema is used during the query.
   * 
   * @example
   * account
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the column allows null values. Missing values cannot be forcibly converted to zero or empty strings.
   * 
   * @example
   * false
   */
  nullable?: boolean;
  /**
   * @remarks
   * Specifies whether the column can be used as an OrderBy field.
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
   * The logical type of the field. Numerical, Boolean, time, and null values are processed based on the type.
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

export class AggregateAuditLogsResponseBodyDataCompleteness extends $dara.Model {
  /**
   * @remarks
   * The watermark of committed data in ISO 8601 format. If it is earlier than the request end time, the entire window cannot be claimed as complete.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  completeThrough?: string;
  /**
   * @remarks
   * The estimated data lake ingestion lag in seconds. A missing value indicates that the lag is unknown and is not defaulted to 0.
   * 
   * @example
   * 1
   */
  ingestionLagSeconds?: number;
  /**
   * @remarks
   * The latest event time in the currently visible data, in ISO 8601 format. This value may be empty.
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

export class AggregateAuditLogsResponseBodyStatistics extends $dara.Model {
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
   * The number of bytes scanned in this query. This is not equal to the number of returned or downloaded bytes.
   * 
   * @example
   * 1
   */
  scannedBytes?: number;
  /**
   * @remarks
   * The number of rows scanned in this query. This is not equal to the number of returned rows.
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

export class AggregateAuditLogsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned column definitions.
   * 
   * @example
   * [{"Name":"account","Type":"string"}]
   */
  columns?: AggregateAuditLogsResponseBodyColumns[];
  /**
   * @remarks
   * The data integrity information.
   * 
   * @example
   * {"Status":"READY","CompleteThrough":"2026-12-01T00:00:00Z","LatestEventTime":"2026-12-01T00:00:00Z","IngestionLagSeconds":1}
   */
  dataCompleteness?: AggregateAuditLogsResponseBodyDataCompleteness;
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
   * The estimated number of scanned bytes. This is returned during a dry run.
   * 
   * @example
   * 1
   */
  estimatedScannedBytes?: number;
  /**
   * @remarks
   * The cursor for the next page. This token is bound to the fixed snapshot and query conditions of the current aggregation. An empty value indicates that the snapshot has been fully read.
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
   * The list of aggregation result records. Field types are defined by Columns. When grouped by sql_digest, each row also returns the stable representative_sql, representative_event_time, representative_account, representative_sql_type, and representative_db_name within the snapshot.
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
   * The fixed snapshot ID. The snapshot is created or selected during the first request and remains unchanged when NextToken is used in subsequent requests.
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
  statistics?: AggregateAuditLogsResponseBodyStatistics;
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
   * The list of warnings.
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
      columns: { 'type': 'array', 'itemType': AggregateAuditLogsResponseBodyColumns },
      dataCompleteness: AggregateAuditLogsResponseBodyDataCompleteness,
      dryRun: 'boolean',
      estimatedScannedBytes: 'number',
      nextToken: 'string',
      queryId: 'string',
      records: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      requestId: 'string',
      schemaVersion: 'string',
      snapshotId: 'string',
      statistics: AggregateAuditLogsResponseBodyStatistics,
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

