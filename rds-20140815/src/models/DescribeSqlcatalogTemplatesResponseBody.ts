// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLCatalogTemplatesResponseBodyDataCompleteness extends $dara.Model {
  /**
   * @remarks
   * The submitted data watermark in ISO 8601 format. The entire window cannot be considered complete if this time is earlier than the request end time.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  completeThrough?: string;
  /**
   * @remarks
   * The current data completeness status. Use this in conjunction with CompleteThrough to determine window coverage. The status itself does not prove end-to-end zero data loss.
   * 
   * @example
   * READY
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      completeThrough: 'CompleteThrough',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completeThrough: 'string',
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

export class DescribeSQLCatalogTemplatesResponseBodyTemplatesWindowMetrics extends $dara.Model {
  /**
   * @remarks
   * The average execute duration in the specified window in microseconds. This can be a decimal value.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds?: number;
  /**
   * @remarks
   * The number of failed executions within the specified window.
   * 
   * @example
   * 1
   */
  errorCount?: number;
  /**
   * @remarks
   * The number of executions in the current time bucket or specified window.
   * 
   * @example
   * 1
   */
  executionCount?: number;
  /**
   * @remarks
   * The maximum execute duration in the specified window in microseconds.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds?: number;
  /**
   * @remarks
   * The total number of rows examined in the specified window. This is not an average value.
   * 
   * @example
   * 1
   */
  rowsExamined?: number;
  static names(): { [key: string]: string } {
    return {
      averageLatencyMicroseconds: 'AverageLatencyMicroseconds',
      errorCount: 'ErrorCount',
      executionCount: 'ExecutionCount',
      maximumLatencyMicroseconds: 'MaximumLatencyMicroseconds',
      rowsExamined: 'RowsExamined',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageLatencyMicroseconds: 'number',
      errorCount: 'number',
      executionCount: 'number',
      maximumLatencyMicroseconds: 'number',
      rowsExamined: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLCatalogTemplatesResponseBodyTemplates extends $dara.Model {
  /**
   * @remarks
   * The reserved 30-day total affected rows field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  affectedRows30Days?: number;
  /**
   * @remarks
   * The total number of affected rows in the current 7-day window.
   * 
   * @example
   * 1
   */
  affectedRows7Days?: number;
  /**
   * @remarks
   * The references to associated alert rules. The absence of this field or an empty list only indicates that no associated items are returned in this request.
   * 
   * @example
   * [{}]
   */
  alertRuleReferences?: { [key: string]: any }[];
  /**
   * @remarks
   * The reserved list of template anomaly flags. The absence of this list does not prove that there are no anomalies.
   * 
   * @example
   * ["example"]
   */
  anomalyFlags?: string[];
  /**
   * @remarks
   * The reserved 30-day average execute duration field in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The average execute duration in the current 7-day window in microseconds. This can be empty when there are no duration samples.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * Indicates whether catalog metadata is available for the window statistics item. A value of false does not negate the window execution metrics for this item.
   * 
   * @example
   * false
   */
  catalogAvailable?: boolean;
  /**
   * @remarks
   * The fact coverage mode identifier used to interpret the current data coverage. This does not equate to end-to-end integrity certification.
   * 
   * @example
   * coverage-mode-from-response
   */
  coverageMode?: string;
  /**
   * @remarks
   * The earliest time actually covered by the current facts. Uncovered time prior to this must not be padded with zeros.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  coverageStart?: string;
  /**
   * @remarks
   * Indicates whether the template belongs to the top set maintained by the current service. This is not a ranking of all templates across the instance.
   * 
   * @example
   * true
   */
  currentTop?: boolean;
  /**
   * @remarks
   * The primary database name. The request uses equality filtering. If the returned value is empty, the client must not substitute it with another database.
   * 
   * @example
   * example_db
   */
  databaseName?: string;
  /**
   * @remarks
   * The reserved 30-day error count field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  errorCount30Days?: number;
  /**
   * @remarks
   * The number of failed SQL executions within the current 7-day fact window.
   * 
   * @example
   * 1
   */
  errorCount7Days?: number;
  /**
   * @remarks
   * The reserved 30-day error rate field. The current implementation may not return this field.
   * 
   * @example
   * example
   */
  errorRate30Days?: string;
  /**
   * @remarks
   * The decimal character string ratio of the error count to the execute count. This is not a percentage. Multiply by 100 to display as a percentage.
   * 
   * @example
   * 0.0100000000
   */
  errorRate7Days?: string;
  /**
   * @remarks
   * The reserved 30-day execute count field. The current standard catalog relies on the 7-day field and does not treat the absence of this field as 0.
   * 
   * @example
   * 1
   */
  executionCount30Days?: number;
  /**
   * @remarks
   * The number of SQL executions within the current 7-day fact window. For actual coverage, refer to UsageWindowStart, UsageWindowEnd, CoverageStart, and FactsAsOf.
   * 
   * @example
   * 1
   */
  executionCount7Days?: number;
  /**
   * @remarks
   * The reserved cumulative execute count field. The current standard catalog does not guarantee the return of cumulative values.
   * 
   * @example
   * 1
   */
  executionCountTotal?: number;
  /**
   * @remarks
   * The statistical cutoff time for the current template facts in ISO 8601 format. The absence of this field indicates that the statistical watermark is unknown.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  factsAsOf?: string;
  /**
   * @remarks
   * The time when the catalog first observed this template in ISO 8601 format. This is not guaranteed to be the historical first execution time.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  firstSeenAt?: string;
  /**
   * @remarks
   * The time when the catalog last observed this template in ISO 8601 format.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  lastSeenAt?: string;
  /**
   * @remarks
   * The number of samples used for duration statistics in the current 7-day window. This does not necessarily equal the total execute count.
   * 
   * @example
   * 1
   */
  latencySampleCount7Days?: number;
  /**
   * @remarks
   * The user-confirmed or revised profile object. Pass an empty object to clear the manual profile. Dynamic members may be JSON strings, and consumers must process them according to their value types.
   * 
   * @example
   * {}
   */
  manualProfile?: { [key: string]: any };
  /**
   * @remarks
   * The reserved 30-day maximum execute duration field in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The maximum execute duration in the current 7-day window in microseconds.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved 30-day P95 latency field in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  p95LatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The reserved 7-day P95 latency field in microseconds. This is empty when there is no valid percentile and is not replaced by the average or maximum value.
   * 
   * @example
   * 1
   */
  p95LatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved 7-day P99 latency field in microseconds. This is empty when there is no valid percentile.
   * 
   * @example
   * 1
   */
  p99LatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved parameter profile digest field. The current implementation may not return this field.
   * 
   * @example
   * example
   */
  parameterHash?: string;
  /**
   * @remarks
   * The reserved parameter profile version field. The current implementation may not return this field.
   * 
   * @example
   * example
   */
  parameterVersion?: string;
  /**
   * @remarks
   * The AI-generated profile object. This can be empty when no profile is available. Object members have a dynamic structure and must not be treated as verified business or execution plan facts.
   * 
   * @example
   * {}
   */
  profile?: { [key: string]: any };
  /**
   * @remarks
   * The profile status, such as NONE, PENDING, PROCESSING, READY, or FAILED. NONE indicates that no profile is available. READY does not mean that the SQL has been optimized.
   * 
   * @example
   * READY
   */
  profileStatus?: string;
  /**
   * @remarks
   * The identifier of the currently visible profile task. This may be empty and is not equivalent to the instance switch task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  profileTaskId?: string;
  /**
   * @remarks
   * The current version of the profile and user edits. When modifying, use the recently read version as ExpectedProfileVersion.
   * 
   * @example
   * 1
   */
  profileVersion?: number;
  /**
   * @remarks
   * The reserved 30-day total rows examined field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  rowsExamined30Days?: number;
  /**
   * @remarks
   * The total number of rows examined in the current 7-day window. This is not the average number of rows examined.
   * 
   * @example
   * 1
   */
  rowsExamined7Days?: number;
  /**
   * @remarks
   * The available native SQL digest. This may be empty and must not be reverse-engineered from the TemplateId.
   * 
   * @example
   * aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  SQLDigest?: string;
  /**
   * @remarks
   * The SQL type, such as SELECT. In standard catalog mode, this is used for equality filtering. Window mode does not accept this filter condition.
   * 
   * @example
   * SELECT
   */
  SQLType?: string;
  /**
   * @remarks
   * The source watermark for the current template facts in ISO 8601 format. The absence of this field indicates that the watermark is unknown.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  sourceCompleteThrough?: string;
  /**
   * @remarks
   * The source snapshot identifier corresponding to the template facts.
   * 
   * @example
   * example
   */
  sourceSnapshotId?: string;
  /**
   * @remarks
   * The native table name text. This retains the original value from the data lake side, does not guarantee completeness, and is not split by commas.
   * 
   * @example
   * example_table
   */
  tableList?: string;
  /**
   * @remarks
   * The list of table names referenced by historical SQL statements. This does not prove that the tables currently exist, nor is it a complete list of tables for the instance.
   * 
   * @example
   * ["example_table"]
   */
  tableNames?: string[];
  /**
   * @remarks
   * The list of user tags. This must be provided during modifications, with a maximum of 20 tags. Each tag must be 1 to 64 UTF-8 bytes after trimming leading and trailing whitespace. Pass an empty array to clear all tags.
   * 
   * @example
   * ["example"]
   */
  tags?: string[];
  /**
   * @remarks
   * The SQL template identifier, formatted as t2_ followed by 64 lowercase hexadecimal characters. It is obtained from the template list of the current instance.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  /**
   * @remarks
   * The parameterized SQL template text. This is returned only when IncludeSQL is explicitly enabled in an allowed request mode. It may contain business-sensitive information.
   * 
   * @example
   * SELECT id FROM example_table WHERE id = ?
   */
  templateSQL?: string;
  /**
   * @remarks
   * The reserved full template text UTF-8 byte count field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  templateSQLFullBytes?: number;
  /**
   * @remarks
   * The reserved template text digest field. The current implementation may not return this field, and the client must not fabricate it.
   * 
   * @example
   * example
   */
  templateSQLSHA256?: string;
  /**
   * @remarks
   * The reserved stored template text UTF-8 byte count field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  templateSQLStoredBytes?: number;
  /**
   * @remarks
   * The reserved template text truncation flag. The absence of this field does not equate to false.
   * 
   * @example
   * false
   */
  templateSQLTruncated?: boolean;
  /**
   * @remarks
   * The references to associated SQL throttling rules. Dynamic objects are not authorizations or parameters for creating throttling rules.
   * 
   * @example
   * [{}]
   */
  throttleRuleReferences?: { [key: string]: any }[];
  /**
   * @remarks
   * The reserved template update generation field. The current implementation may not return this field. The absence of this field does not imply that the template has not been updated.
   * 
   * @example
   * 1
   */
  updatedGeneration?: number;
  /**
   * @remarks
   * The end time of the template statistics fact window in ISO 8601 format. This end time is exclusive.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  usageWindowEnd?: string;
  /**
   * @remarks
   * The start time of the template statistics fact window in ISO 8601 format.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  usageWindowStart?: string;
  /**
   * @remarks
   * The metrics for the user-specified query time window. These are interpreted separately from the 7-day catalog fact fields.
   * 
   * @example
   * {"ExecutionCount":1,"ErrorCount":1,"AverageLatencyMicroseconds":1,"MaximumLatencyMicroseconds":1,"RowsExamined":1}
   */
  windowMetrics?: DescribeSQLCatalogTemplatesResponseBodyTemplatesWindowMetrics;
  static names(): { [key: string]: string } {
    return {
      affectedRows30Days: 'AffectedRows30Days',
      affectedRows7Days: 'AffectedRows7Days',
      alertRuleReferences: 'AlertRuleReferences',
      anomalyFlags: 'AnomalyFlags',
      averageLatencyMicroseconds30Days: 'AverageLatencyMicroseconds30Days',
      averageLatencyMicroseconds7Days: 'AverageLatencyMicroseconds7Days',
      catalogAvailable: 'CatalogAvailable',
      coverageMode: 'CoverageMode',
      coverageStart: 'CoverageStart',
      currentTop: 'CurrentTop',
      databaseName: 'DatabaseName',
      errorCount30Days: 'ErrorCount30Days',
      errorCount7Days: 'ErrorCount7Days',
      errorRate30Days: 'ErrorRate30Days',
      errorRate7Days: 'ErrorRate7Days',
      executionCount30Days: 'ExecutionCount30Days',
      executionCount7Days: 'ExecutionCount7Days',
      executionCountTotal: 'ExecutionCountTotal',
      factsAsOf: 'FactsAsOf',
      firstSeenAt: 'FirstSeenAt',
      lastSeenAt: 'LastSeenAt',
      latencySampleCount7Days: 'LatencySampleCount7Days',
      manualProfile: 'ManualProfile',
      maximumLatencyMicroseconds30Days: 'MaximumLatencyMicroseconds30Days',
      maximumLatencyMicroseconds7Days: 'MaximumLatencyMicroseconds7Days',
      p95LatencyMicroseconds30Days: 'P95LatencyMicroseconds30Days',
      p95LatencyMicroseconds7Days: 'P95LatencyMicroseconds7Days',
      p99LatencyMicroseconds7Days: 'P99LatencyMicroseconds7Days',
      parameterHash: 'ParameterHash',
      parameterVersion: 'ParameterVersion',
      profile: 'Profile',
      profileStatus: 'ProfileStatus',
      profileTaskId: 'ProfileTaskId',
      profileVersion: 'ProfileVersion',
      rowsExamined30Days: 'RowsExamined30Days',
      rowsExamined7Days: 'RowsExamined7Days',
      SQLDigest: 'SQLDigest',
      SQLType: 'SQLType',
      sourceCompleteThrough: 'SourceCompleteThrough',
      sourceSnapshotId: 'SourceSnapshotId',
      tableList: 'TableList',
      tableNames: 'TableNames',
      tags: 'Tags',
      templateId: 'TemplateId',
      templateSQL: 'TemplateSQL',
      templateSQLFullBytes: 'TemplateSQLFullBytes',
      templateSQLSHA256: 'TemplateSQLSHA256',
      templateSQLStoredBytes: 'TemplateSQLStoredBytes',
      templateSQLTruncated: 'TemplateSQLTruncated',
      throttleRuleReferences: 'ThrottleRuleReferences',
      updatedGeneration: 'UpdatedGeneration',
      usageWindowEnd: 'UsageWindowEnd',
      usageWindowStart: 'UsageWindowStart',
      windowMetrics: 'WindowMetrics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedRows30Days: 'number',
      affectedRows7Days: 'number',
      alertRuleReferences: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      anomalyFlags: { 'type': 'array', 'itemType': 'string' },
      averageLatencyMicroseconds30Days: 'number',
      averageLatencyMicroseconds7Days: 'number',
      catalogAvailable: 'boolean',
      coverageMode: 'string',
      coverageStart: 'string',
      currentTop: 'boolean',
      databaseName: 'string',
      errorCount30Days: 'number',
      errorCount7Days: 'number',
      errorRate30Days: 'string',
      errorRate7Days: 'string',
      executionCount30Days: 'number',
      executionCount7Days: 'number',
      executionCountTotal: 'number',
      factsAsOf: 'string',
      firstSeenAt: 'string',
      lastSeenAt: 'string',
      latencySampleCount7Days: 'number',
      manualProfile: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      maximumLatencyMicroseconds30Days: 'number',
      maximumLatencyMicroseconds7Days: 'number',
      p95LatencyMicroseconds30Days: 'number',
      p95LatencyMicroseconds7Days: 'number',
      p99LatencyMicroseconds7Days: 'number',
      parameterHash: 'string',
      parameterVersion: 'string',
      profile: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      profileStatus: 'string',
      profileTaskId: 'string',
      profileVersion: 'number',
      rowsExamined30Days: 'number',
      rowsExamined7Days: 'number',
      SQLDigest: 'string',
      SQLType: 'string',
      sourceCompleteThrough: 'string',
      sourceSnapshotId: 'string',
      tableList: 'string',
      tableNames: { 'type': 'array', 'itemType': 'string' },
      tags: { 'type': 'array', 'itemType': 'string' },
      templateId: 'string',
      templateSQL: 'string',
      templateSQLFullBytes: 'number',
      templateSQLSHA256: 'string',
      templateSQLStoredBytes: 'number',
      templateSQLTruncated: 'boolean',
      throttleRuleReferences: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      updatedGeneration: 'number',
      usageWindowEnd: 'string',
      usageWindowStart: 'string',
      windowMetrics: DescribeSQLCatalogTemplatesResponseBodyTemplatesWindowMetrics,
    };
  }

  validate() {
    if(Array.isArray(this.alertRuleReferences)) {
      $dara.Model.validateArray(this.alertRuleReferences);
    }
    if(Array.isArray(this.anomalyFlags)) {
      $dara.Model.validateArray(this.anomalyFlags);
    }
    if(this.manualProfile) {
      $dara.Model.validateMap(this.manualProfile);
    }
    if(this.profile) {
      $dara.Model.validateMap(this.profile);
    }
    if(Array.isArray(this.tableNames)) {
      $dara.Model.validateArray(this.tableNames);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.throttleRuleReferences)) {
      $dara.Model.validateArray(this.throttleRuleReferences);
    }
    if(this.windowMetrics && typeof (this.windowMetrics as any).validate === 'function') {
      (this.windowMetrics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLCatalogTemplatesResponseBodyTrendPoints extends $dara.Model {
  /**
   * @remarks
   * The start time of the current time bucket in ISO 8601 format.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  bucketStart?: string;
  /**
   * @remarks
   * The number of executions in the current time bucket or specified window.
   * 
   * @example
   * 1
   */
  executionCount?: number;
  /**
   * @remarks
   * The SQL template identifier, formatted as t2_ followed by 64 lowercase hexadecimal characters. It is obtained from the template list of the current instance.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      bucketStart: 'BucketStart',
      executionCount: 'ExecutionCount',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketStart: 'string',
      executionCount: 'number',
      templateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLCatalogTemplatesResponseBodyTrendTemplatesWindowMetrics extends $dara.Model {
  /**
   * @remarks
   * The average execute duration in microseconds for the specified window. This value can be a decimal.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds?: number;
  /**
   * @remarks
   * The number of failed executions within the specified window.
   * 
   * @example
   * 1
   */
  errorCount?: number;
  /**
   * @remarks
   * The number of executions in the current time bucket or specified window.
   * 
   * @example
   * 1
   */
  executionCount?: number;
  /**
   * @remarks
   * The maximum execute duration in microseconds for the specified window.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds?: number;
  /**
   * @remarks
   * The total number of rows examined in the specified window. This is not an average value.
   * 
   * @example
   * 1
   */
  rowsExamined?: number;
  static names(): { [key: string]: string } {
    return {
      averageLatencyMicroseconds: 'AverageLatencyMicroseconds',
      errorCount: 'ErrorCount',
      executionCount: 'ExecutionCount',
      maximumLatencyMicroseconds: 'MaximumLatencyMicroseconds',
      rowsExamined: 'RowsExamined',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageLatencyMicroseconds: 'number',
      errorCount: 'number',
      executionCount: 'number',
      maximumLatencyMicroseconds: 'number',
      rowsExamined: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLCatalogTemplatesResponseBodyTrendTemplates extends $dara.Model {
  /**
   * @remarks
   * The reserved 30-day total affected rows field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  affectedRows30Days?: number;
  /**
   * @remarks
   * The total number of affected rows in the current 7-day window.
   * 
   * @example
   * 1
   */
  affectedRows7Days?: number;
  /**
   * @remarks
   * The references to associated alert rules. The absence of this field or an empty list only indicates that no associated items are returned in this request.
   * 
   * @example
   * [{}]
   */
  alertRuleReferences?: { [key: string]: any }[];
  /**
   * @remarks
   * The reserved list of template anomaly flags. The absence of this list does not prove that there are no anomalies.
   * 
   * @example
   * ["example"]
   */
  anomalyFlags?: string[];
  /**
   * @remarks
   * The reserved field for the 30-day average execute duration in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The average execute duration in microseconds for the current 7-day window. This field can be empty if no latency samples are available.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * Indicates whether catalog metadata is available for the window statistics item. A value of false does not negate the window execution metrics for this item.
   * 
   * @example
   * false
   */
  catalogAvailable?: boolean;
  /**
   * @remarks
   * The fact coverage mode identifier used to interpret the current data coverage. This does not equate to end-to-end integrity certification.
   * 
   * @example
   * coverage-mode-from-response
   */
  coverageMode?: string;
  /**
   * @remarks
   * The earliest time actually covered by the current facts. Uncovered time prior to this must not be padded with zeros.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  coverageStart?: string;
  /**
   * @remarks
   * Indicates whether the template belongs to the top set maintained by the current service. This is not a ranking of all templates across the instance.
   * 
   * @example
   * true
   */
  currentTop?: boolean;
  /**
   * @remarks
   * The primary database name. The request uses equality filtering. If the returned value is empty, the client must not substitute it with another database.
   * 
   * @example
   * example_db
   */
  databaseName?: string;
  /**
   * @remarks
   * The reserved 30-day error count field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  errorCount30Days?: number;
  /**
   * @remarks
   * The number of failed SQL executions within the current 7-day fact window.
   * 
   * @example
   * 1
   */
  errorCount7Days?: number;
  /**
   * @remarks
   * The reserved 30-day error rate field. The current implementation may not return this field.
   * 
   * @example
   * example
   */
  errorRate30Days?: string;
  /**
   * @remarks
   * The decimal character string ratio of the error count to the execute count, not a percentage. Multiply by 100 to display as a percentage.
   * 
   * @example
   * 0.0100000000
   */
  errorRate7Days?: string;
  /**
   * @remarks
   * The reserved field for the 30-day execute count. The current standard catalog relies on the 7-day field and does not treat missing values as 0.
   * 
   * @example
   * 1
   */
  executionCount30Days?: number;
  /**
   * @remarks
   * The number of SQL executions within the current 7-day fact window. For actual coverage, refer to UsageWindowStart, UsageWindowEnd, CoverageStart, and FactsAsOf.
   * 
   * @example
   * 1
   */
  executionCount7Days?: number;
  /**
   * @remarks
   * The reserved field for the cumulative execute count. The current standard catalog does not guarantee the return of cumulative values.
   * 
   * @example
   * 1
   */
  executionCountTotal?: number;
  /**
   * @remarks
   * The statistical cutoff time for the current template facts in ISO 8601 format. The absence of this field indicates that the statistical watermark is unknown.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  factsAsOf?: string;
  /**
   * @remarks
   * The time when the catalog first observed this template in ISO 8601 format. This is not guaranteed to be the historical first execution time.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  firstSeenAt?: string;
  /**
   * @remarks
   * The time when the catalog last observed this template in ISO 8601 format.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  lastSeenAt?: string;
  /**
   * @remarks
   * The number of samples used for latency statistics in the current 7-day window. This value does not necessarily equal the total execute count.
   * 
   * @example
   * 1
   */
  latencySampleCount7Days?: number;
  /**
   * @remarks
   * The user-confirmed or revised profile object. Pass an empty object to clear the manual profile. Dynamic members may be JSON strings, and consumers must process them according to their value types.
   * 
   * @example
   * {}
   */
  manualProfile?: { [key: string]: any };
  /**
   * @remarks
   * The reserved field for the 30-day maximum execute duration in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The maximum execute duration in microseconds for the current 7-day window.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved 30-day P95 latency field in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  p95LatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The reserved 7-day P95 latency field in microseconds. This is empty when there is no valid percentile and is not replaced by the average or maximum value.
   * 
   * @example
   * 1
   */
  p95LatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved 7-day P99 latency field in microseconds. This is empty when there is no valid percentile.
   * 
   * @example
   * 1
   */
  p99LatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved parameter profile digest field. The current implementation may not return this field.
   * 
   * @example
   * example
   */
  parameterHash?: string;
  /**
   * @remarks
   * The reserved parameter profile version field. The current implementation may not return this field.
   * 
   * @example
   * example
   */
  parameterVersion?: string;
  /**
   * @remarks
   * The AI-generated profile object. This can be empty when no profile is available. Object members have a dynamic structure and must not be treated as verified business or execution plan facts.
   * 
   * @example
   * {}
   */
  profile?: { [key: string]: any };
  /**
   * @remarks
   * The profile status, such as NONE, PENDING, PROCESSING, READY, or FAILED. NONE indicates that no profile is available. READY does not mean that the SQL has been optimized.
   * 
   * @example
   * READY
   */
  profileStatus?: string;
  /**
   * @remarks
   * The identifier of the currently visible profile task. This may be empty and is not equivalent to the instance switch task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  profileTaskId?: string;
  /**
   * @remarks
   * The current version of the profile and user edits. When modifying, use the recently read version as ExpectedProfileVersion.
   * 
   * @example
   * 1
   */
  profileVersion?: number;
  /**
   * @remarks
   * The reserved 30-day total rows examined field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  rowsExamined30Days?: number;
  /**
   * @remarks
   * The total number of rows examined in the current 7-day window. This is not the average number of rows examined.
   * 
   * @example
   * 1
   */
  rowsExamined7Days?: number;
  /**
   * @remarks
   * The available native SQL digest. This may be empty and must not be reverse-engineered from the TemplateId.
   * 
   * @example
   * aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  SQLDigest?: string;
  /**
   * @remarks
   * The SQL type, such as SELECT. In standard catalog mode, this is used for equality filtering. Window mode does not accept this filter condition.
   * 
   * @example
   * SELECT
   */
  SQLType?: string;
  /**
   * @remarks
   * The source watermark for the current template facts in ISO 8601 format. The absence of this field indicates that the watermark is unknown.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  sourceCompleteThrough?: string;
  /**
   * @remarks
   * The source snapshot identifier corresponding to the template facts.
   * 
   * @example
   * example
   */
  sourceSnapshotId?: string;
  /**
   * @remarks
   * The list of table names referenced by historical SQL statements. This does not prove that the tables currently exist, nor is it a complete list of tables for the instance.
   * 
   * @example
   * ["example_table"]
   */
  tableNames?: string[];
  /**
   * @remarks
   * The list of user tags. This must be provided during modifications, with a maximum of 20 tags. Each tag must be 1 to 64 UTF-8 bytes after trimming leading and trailing whitespace. Pass an empty array to clear all tags.
   * 
   * @example
   * ["example"]
   */
  tags?: string[];
  /**
   * @remarks
   * The SQL template identifier, formatted as t2_ followed by 64 lowercase hexadecimal characters. It is obtained from the template list of the current instance.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  /**
   * @remarks
   * The parameterized SQL template text. This is returned only when IncludeSQL is explicitly enabled in an allowed request mode. It may contain business-sensitive information.
   * 
   * @example
   * SELECT id FROM example_table WHERE id = ?
   */
  templateSQL?: string;
  /**
   * @remarks
   * The reserved full template text UTF-8 byte count field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  templateSQLFullBytes?: number;
  /**
   * @remarks
   * The reserved template text digest field. The current implementation may not return this field, and the client must not fabricate it.
   * 
   * @example
   * example
   */
  templateSQLSHA256?: string;
  /**
   * @remarks
   * The reserved stored template text UTF-8 byte count field. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  templateSQLStoredBytes?: number;
  /**
   * @remarks
   * The reserved template text truncation flag. The absence of this field does not equate to false.
   * 
   * @example
   * false
   */
  templateSQLTruncated?: boolean;
  /**
   * @remarks
   * The references to associated SQL throttling rules. Dynamic objects are not authorizations or parameters for creating throttling rules.
   * 
   * @example
   * [{}]
   */
  throttleRuleReferences?: { [key: string]: any }[];
  /**
   * @remarks
   * The reserved template update generation field. The current implementation may not return this field. The absence of this field does not imply that the template has not been updated.
   * 
   * @example
   * 1
   */
  updatedGeneration?: number;
  /**
   * @remarks
   * The end time of the template statistics fact window in ISO 8601 format. This end time is exclusive.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  usageWindowEnd?: string;
  /**
   * @remarks
   * The start time of the template statistics fact window in ISO 8601 format.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  usageWindowStart?: string;
  /**
   * @remarks
   * The metrics for the user-specified query time window. These are interpreted separately from the 7-day catalog fact fields.
   * 
   * @example
   * {"ExecutionCount":1,"ErrorCount":1,"AverageLatencyMicroseconds":1,"MaximumLatencyMicroseconds":1,"RowsExamined":1}
   */
  windowMetrics?: DescribeSQLCatalogTemplatesResponseBodyTrendTemplatesWindowMetrics;
  static names(): { [key: string]: string } {
    return {
      affectedRows30Days: 'AffectedRows30Days',
      affectedRows7Days: 'AffectedRows7Days',
      alertRuleReferences: 'AlertRuleReferences',
      anomalyFlags: 'AnomalyFlags',
      averageLatencyMicroseconds30Days: 'AverageLatencyMicroseconds30Days',
      averageLatencyMicroseconds7Days: 'AverageLatencyMicroseconds7Days',
      catalogAvailable: 'CatalogAvailable',
      coverageMode: 'CoverageMode',
      coverageStart: 'CoverageStart',
      currentTop: 'CurrentTop',
      databaseName: 'DatabaseName',
      errorCount30Days: 'ErrorCount30Days',
      errorCount7Days: 'ErrorCount7Days',
      errorRate30Days: 'ErrorRate30Days',
      errorRate7Days: 'ErrorRate7Days',
      executionCount30Days: 'ExecutionCount30Days',
      executionCount7Days: 'ExecutionCount7Days',
      executionCountTotal: 'ExecutionCountTotal',
      factsAsOf: 'FactsAsOf',
      firstSeenAt: 'FirstSeenAt',
      lastSeenAt: 'LastSeenAt',
      latencySampleCount7Days: 'LatencySampleCount7Days',
      manualProfile: 'ManualProfile',
      maximumLatencyMicroseconds30Days: 'MaximumLatencyMicroseconds30Days',
      maximumLatencyMicroseconds7Days: 'MaximumLatencyMicroseconds7Days',
      p95LatencyMicroseconds30Days: 'P95LatencyMicroseconds30Days',
      p95LatencyMicroseconds7Days: 'P95LatencyMicroseconds7Days',
      p99LatencyMicroseconds7Days: 'P99LatencyMicroseconds7Days',
      parameterHash: 'ParameterHash',
      parameterVersion: 'ParameterVersion',
      profile: 'Profile',
      profileStatus: 'ProfileStatus',
      profileTaskId: 'ProfileTaskId',
      profileVersion: 'ProfileVersion',
      rowsExamined30Days: 'RowsExamined30Days',
      rowsExamined7Days: 'RowsExamined7Days',
      SQLDigest: 'SQLDigest',
      SQLType: 'SQLType',
      sourceCompleteThrough: 'SourceCompleteThrough',
      sourceSnapshotId: 'SourceSnapshotId',
      tableNames: 'TableNames',
      tags: 'Tags',
      templateId: 'TemplateId',
      templateSQL: 'TemplateSQL',
      templateSQLFullBytes: 'TemplateSQLFullBytes',
      templateSQLSHA256: 'TemplateSQLSHA256',
      templateSQLStoredBytes: 'TemplateSQLStoredBytes',
      templateSQLTruncated: 'TemplateSQLTruncated',
      throttleRuleReferences: 'ThrottleRuleReferences',
      updatedGeneration: 'UpdatedGeneration',
      usageWindowEnd: 'UsageWindowEnd',
      usageWindowStart: 'UsageWindowStart',
      windowMetrics: 'WindowMetrics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedRows30Days: 'number',
      affectedRows7Days: 'number',
      alertRuleReferences: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      anomalyFlags: { 'type': 'array', 'itemType': 'string' },
      averageLatencyMicroseconds30Days: 'number',
      averageLatencyMicroseconds7Days: 'number',
      catalogAvailable: 'boolean',
      coverageMode: 'string',
      coverageStart: 'string',
      currentTop: 'boolean',
      databaseName: 'string',
      errorCount30Days: 'number',
      errorCount7Days: 'number',
      errorRate30Days: 'string',
      errorRate7Days: 'string',
      executionCount30Days: 'number',
      executionCount7Days: 'number',
      executionCountTotal: 'number',
      factsAsOf: 'string',
      firstSeenAt: 'string',
      lastSeenAt: 'string',
      latencySampleCount7Days: 'number',
      manualProfile: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      maximumLatencyMicroseconds30Days: 'number',
      maximumLatencyMicroseconds7Days: 'number',
      p95LatencyMicroseconds30Days: 'number',
      p95LatencyMicroseconds7Days: 'number',
      p99LatencyMicroseconds7Days: 'number',
      parameterHash: 'string',
      parameterVersion: 'string',
      profile: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      profileStatus: 'string',
      profileTaskId: 'string',
      profileVersion: 'number',
      rowsExamined30Days: 'number',
      rowsExamined7Days: 'number',
      SQLDigest: 'string',
      SQLType: 'string',
      sourceCompleteThrough: 'string',
      sourceSnapshotId: 'string',
      tableNames: { 'type': 'array', 'itemType': 'string' },
      tags: { 'type': 'array', 'itemType': 'string' },
      templateId: 'string',
      templateSQL: 'string',
      templateSQLFullBytes: 'number',
      templateSQLSHA256: 'string',
      templateSQLStoredBytes: 'number',
      templateSQLTruncated: 'boolean',
      throttleRuleReferences: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      updatedGeneration: 'number',
      usageWindowEnd: 'string',
      usageWindowStart: 'string',
      windowMetrics: DescribeSQLCatalogTemplatesResponseBodyTrendTemplatesWindowMetrics,
    };
  }

  validate() {
    if(Array.isArray(this.alertRuleReferences)) {
      $dara.Model.validateArray(this.alertRuleReferences);
    }
    if(Array.isArray(this.anomalyFlags)) {
      $dara.Model.validateArray(this.anomalyFlags);
    }
    if(this.manualProfile) {
      $dara.Model.validateMap(this.manualProfile);
    }
    if(this.profile) {
      $dara.Model.validateMap(this.profile);
    }
    if(Array.isArray(this.tableNames)) {
      $dara.Model.validateArray(this.tableNames);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.throttleRuleReferences)) {
      $dara.Model.validateArray(this.throttleRuleReferences);
    }
    if(this.windowMetrics && typeof (this.windowMetrics as any).validate === 'function') {
      (this.windowMetrics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLCatalogTemplatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data watermark and completeness status for this read operation. This only describes the visible commit range and does not prove zero data loss at the source.
   * 
   * @example
   * {"Status":"READY","CompleteThrough":"2026-12-01T00:00:00Z"}
   */
  dataCompleteness?: DescribeSQLCatalogTemplatesResponseBodyDataCompleteness;
  /**
   * @remarks
   * The catalog release version for this read operation, used to interpret the version and pagination consistency of template facts.
   * 
   * @example
   * 1
   */
  generation?: number;
  /**
   * @remarks
   * The source commit watermark for template facts in ISO 8601 format. This is not a proof of end-to-end zero data loss from the source to the data lake.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  latestSourceCompleteThrough?: string;
  /**
   * @remarks
   * The source snapshot identifier corresponding to the currently published template facts. This cannot be parsed by the client.
   * 
   * @example
   * example
   */
  latestSourceSnapshotId?: string;
  /**
   * @remarks
   * The opaque cursor for the next page. When fetching the next page, keep all other parameters identical and only replace this value. An empty value indicates that the read view is fully consumed. If the cursor expires, restart the query from the first page.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The SQL template normalization rule version. Template identifiers or text may change after an upgrade.
   * 
   * @example
   * normalizer-version-from-response
   */
  normalizerVersion?: string;
  /**
   * @remarks
   * The request ID used for troubleshooting. This is not an asynchronous task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The statistics mode. ROLLING_7_DAYS represents the catalog fact window, and QUERY_RANGE represents the user-specified time window. Metrics from different modes must not be mixed.
   * 
   * @example
   * ROLLING_7_DAYS
   */
  statisticsWindow?: string;
  /**
   * @remarks
   * The SQL template profile list. The list does not return template text or anomaly evidence.
   * 
   * @example
   * [{"TemplateId":"t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","TemplateSQLSHA256":"example","TemplateSQLFullBytes":1,"TemplateSQLStoredBytes":1,"TemplateSQLTruncated":false,"SQLType":"SELECT","DatabaseName":"example_db","TableNames":["example_table"],"ParameterVersion":"example","ParameterHash":"example","ExecutionCountTotal":1,"ExecutionCount30Days":1,"UsageWindowStart":"2026-12-01T00:00:00Z","UsageWindowEnd":"2026-12-01T00:00:00Z","ErrorCount30Days":1,"ErrorRate30Days":"example","AverageLatencyMicroseconds30Days":1,"MaximumLatencyMicroseconds30Days":1,"P95LatencyMicroseconds30Days":1,"RowsExamined30Days":1,"AffectedRows30Days":1,"FirstSeenAt":"2026-12-01T00:00:00Z","LastSeenAt":"2026-12-01T00:00:00Z","AnomalyFlags":["example"],"SourceSnapshotId":"example","SourceCompleteThrough":"2026-12-01T00:00:00Z","UpdatedGeneration":1,"ExecutionCount7Days":1,"ErrorCount7Days":1,"ErrorRate7Days":"0.0100000000","LatencySampleCount7Days":1,"AverageLatencyMicroseconds7Days":1,"MaximumLatencyMicroseconds7Days":1,"P95LatencyMicroseconds7Days":1,"P99LatencyMicroseconds7Days":1,"RowsExamined7Days":1,"AffectedRows7Days":1,"FactsAsOf":"2026-12-01T00:00:00Z","CoverageStart":"2026-12-01T00:00:00Z","CoverageMode":"coverage-mode-from-response","CurrentTop":true,"ProfileStatus":"READY","ProfileTaskId":"00000000-0000-0000-0000-000000000001","Profile":{},"ManualProfile":{},"Tags":["example"],"ThrottleRuleReferences":[{}],"AlertRuleReferences":[{}],"ProfileVersion":1,"SQLDigest":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","TemplateSQL":"SELECT id FROM example_table WHERE id = ?","CatalogAvailable":false,"WindowMetrics":{"ExecutionCount":1,"ErrorCount":1,"AverageLatencyMicroseconds":1,"MaximumLatencyMicroseconds":1,"RowsExamined":1},"TableList":"example_table"}]
   */
  templates?: DescribeSQLCatalogTemplatesResponseBodyTemplates[];
  /**
   * @remarks
   * The window trend granularity. Valid values: 1m, 5m, 15m, 1h, 6h, and 1d. If omitted, the service selects a granularity that meets the data point budget.
   * 
   * @example
   * 1h
   */
  timeBucketInterval?: string;
  /**
   * @remarks
   * The time buckets for template trends. The standard mode uses existing daily facts, while the window mode uses the specified time window. Missing coverage cannot be filled with zeros.
   * 
   * @example
   * [{"TemplateId":"t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","BucketStart":"2026-12-01T00:00:00Z","ExecutionCount":1}]
   */
  trendPoints?: DescribeSQLCatalogTemplatesResponseBodyTrendPoints[];
  /**
   * @remarks
   * The top 5 members selected by total execution count across the full window, independent of ranking metrics.
   * 
   * @example
   * [{"TemplateId":"t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","TemplateSQLSHA256":"example","TemplateSQLFullBytes":1,"TemplateSQLStoredBytes":1,"TemplateSQLTruncated":false,"SQLType":"SELECT","DatabaseName":"example_db","TableNames":["example_table"],"ParameterVersion":"example","ParameterHash":"example","ExecutionCountTotal":1,"ExecutionCount30Days":1,"UsageWindowStart":"2026-12-01T00:00:00Z","UsageWindowEnd":"2026-12-01T00:00:00Z","ErrorCount30Days":1,"ErrorRate30Days":"example","AverageLatencyMicroseconds30Days":1,"MaximumLatencyMicroseconds30Days":1,"P95LatencyMicroseconds30Days":1,"RowsExamined30Days":1,"AffectedRows30Days":1,"FirstSeenAt":"2026-12-01T00:00:00Z","LastSeenAt":"2026-12-01T00:00:00Z","AnomalyFlags":["example"],"SourceSnapshotId":"example","SourceCompleteThrough":"2026-12-01T00:00:00Z","UpdatedGeneration":1,"ExecutionCount7Days":1,"ErrorCount7Days":1,"ErrorRate7Days":"0.0100000000","LatencySampleCount7Days":1,"AverageLatencyMicroseconds7Days":1,"MaximumLatencyMicroseconds7Days":1,"P95LatencyMicroseconds7Days":1,"P99LatencyMicroseconds7Days":1,"RowsExamined7Days":1,"AffectedRows7Days":1,"FactsAsOf":"2026-12-01T00:00:00Z","CoverageStart":"2026-12-01T00:00:00Z","CoverageMode":"coverage-mode-from-response","CurrentTop":true,"ProfileStatus":"READY","ProfileTaskId":"00000000-0000-0000-0000-000000000001","Profile":{},"ManualProfile":{},"Tags":["example"],"ThrottleRuleReferences":[{}],"AlertRuleReferences":[{}],"ProfileVersion":1,"SQLDigest":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","CatalogAvailable":false,"TemplateSQL":"SELECT id FROM example_table WHERE id = ?","WindowMetrics":{"ExecutionCount":1,"ErrorCount":1,"AverageLatencyMicroseconds":1,"MaximumLatencyMicroseconds":1,"RowsExamined":1}}]
   */
  trendTemplates?: DescribeSQLCatalogTemplatesResponseBodyTrendTemplates[];
  /**
   * @remarks
   * The end time of the current analysis window in ISO 8601 format. This end time is exclusive.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  windowEndTime?: string;
  /**
   * @remarks
   * The start time of the current analysis window in ISO 8601 format. This field can be empty.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  windowStartTime?: string;
  static names(): { [key: string]: string } {
    return {
      dataCompleteness: 'DataCompleteness',
      generation: 'Generation',
      latestSourceCompleteThrough: 'LatestSourceCompleteThrough',
      latestSourceSnapshotId: 'LatestSourceSnapshotId',
      nextToken: 'NextToken',
      normalizerVersion: 'NormalizerVersion',
      requestId: 'RequestId',
      statisticsWindow: 'StatisticsWindow',
      templates: 'Templates',
      timeBucketInterval: 'TimeBucketInterval',
      trendPoints: 'TrendPoints',
      trendTemplates: 'TrendTemplates',
      windowEndTime: 'WindowEndTime',
      windowStartTime: 'WindowStartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataCompleteness: DescribeSQLCatalogTemplatesResponseBodyDataCompleteness,
      generation: 'number',
      latestSourceCompleteThrough: 'string',
      latestSourceSnapshotId: 'string',
      nextToken: 'string',
      normalizerVersion: 'string',
      requestId: 'string',
      statisticsWindow: 'string',
      templates: { 'type': 'array', 'itemType': DescribeSQLCatalogTemplatesResponseBodyTemplates },
      timeBucketInterval: 'string',
      trendPoints: { 'type': 'array', 'itemType': DescribeSQLCatalogTemplatesResponseBodyTrendPoints },
      trendTemplates: { 'type': 'array', 'itemType': DescribeSQLCatalogTemplatesResponseBodyTrendTemplates },
      windowEndTime: 'string',
      windowStartTime: 'string',
    };
  }

  validate() {
    if(this.dataCompleteness && typeof (this.dataCompleteness as any).validate === 'function') {
      (this.dataCompleteness as any).validate();
    }
    if(Array.isArray(this.templates)) {
      $dara.Model.validateArray(this.templates);
    }
    if(Array.isArray(this.trendPoints)) {
      $dara.Model.validateArray(this.trendPoints);
    }
    if(Array.isArray(this.trendTemplates)) {
      $dara.Model.validateArray(this.trendTemplates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

