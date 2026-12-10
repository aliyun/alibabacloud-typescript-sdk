// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSQLCatalogTemplateResponseBodyTemplate extends $dara.Model {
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
   * The total number of affected rows within the current 7-day window.
   * 
   * @example
   * 1
   */
  affectedRows7Days?: number;
  /**
   * @remarks
   * The references to associated alert rules. A missing value or an empty list only indicates that no associated items are returned in this request.
   * 
   * @example
   * [{}]
   */
  alertRuleReferences?: { [key: string]: any }[];
  /**
   * @remarks
   * The anomaly evidence object returned on demand, which may contain sensitive SQL statements. The absence of this object does not prove that no anomalies exist.
   * 
   * @example
   * {}
   */
  anomalyEvidence?: { [key: string]: any };
  /**
   * @remarks
   * The reserved list of template anomaly flags. The absence of this list does not prove that no anomalies exist.
   * 
   * @example
   * ["example"]
   */
  anomalyFlags?: string[];
  /**
   * @remarks
   * The reserved field for the 30-day average time to execute the template, in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  averageLatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The average time to execute the template within the current 7-day window, in microseconds. This can be empty when no duration samples are available.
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
   * The fact coverage mode identifier, which is used to interpret the current data coverage. This does not equate to end-to-end integrity certification.
   * 
   * @example
   * coverage-mode-from-response
   */
  coverageMode?: string;
  /**
   * @remarks
   * The earliest time actually covered by the current facts. Do not pad previously uncovered time with zeros.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  coverageStart?: string;
  /**
   * @remarks
   * Indicates whether the template belongs to the top set maintained by the current service. This is not a ranking of all templates in the entire instance.
   * 
   * @example
   * true
   */
  currentTop?: boolean;
  /**
   * @remarks
   * The name of the primary database. The request uses equality filtering. If the returned value is empty, do not substitute it with another database.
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
   * The number of erroneous SQL executions within the current 7-day fact window.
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
   * The ratio of the error count to the number of times the database will execute the template, represented as a decimal character string, not a percentage. Multiply by 100 to display as a percentage.
   * 
   * @example
   * 0.0100000000
   */
  errorRate7Days?: string;
  /**
   * @remarks
   * The reserved field for the 30-day count of times the database will execute the template. The current standard catalog relies on the 7-day field and does not treat a missing value as 0.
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
   * The reserved field for the cumulative count of times the database will execute the template. The current standard catalog does not guarantee the return of cumulative values.
   * 
   * @example
   * 1
   */
  executionCountTotal?: number;
  /**
   * @remarks
   * The statistical cutoff time for the current template facts, in ISO 8601 format. A missing value indicates that the statistical watermark is unknown.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  factsAsOf?: string;
  /**
   * @remarks
   * The time when the catalog first observed this template, in ISO 8601 format. This is not guaranteed to be the historical first execution time.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  firstSeenAt?: string;
  /**
   * @remarks
   * The time when the catalog last observed this template, in ISO 8601 format.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  lastSeenAt?: string;
  /**
   * @remarks
   * The number of samples involved in latency statistics within the current 7-day window. This does not necessarily equal the total number of executions.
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
   * The reserved field for the 30-day maximum time to execute the template, in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The maximum time to execute the template within the current 7-day window, in microseconds.
   * 
   * @example
   * 1
   */
  maximumLatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved 30-day P95 latency field, in microseconds. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  p95LatencyMicroseconds30Days?: number;
  /**
   * @remarks
   * The reserved 7-day P95 latency field, in microseconds. This is empty when no valid percentiles are available, and is not replaced by the average or maximum value.
   * 
   * @example
   * 1
   */
  p95LatencyMicroseconds7Days?: number;
  /**
   * @remarks
   * The reserved 7-day P99 latency field, in microseconds. This is empty when no valid percentiles are available.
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
   * The AI-generated profile object. This can be empty when no profile is available. The object members have a dynamic structure and cannot be treated as verified business or execution plan facts.
   * 
   * @example
   * {}
   */
  profile?: { [key: string]: any };
  /**
   * @remarks
   * The profile status, such as NONE, PENDING, PROCESSING, READY, or FAILED. NONE indicates that no profile is available. READY does not mean that the SQL statement has been optimized.
   * 
   * @example
   * READY
   */
  profileStatus?: string;
  /**
   * @remarks
   * The identifier of the currently visible profiling task. This may be empty and is not equivalent to the instance switch task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  profileTaskId?: string;
  /**
   * @remarks
   * The current version of the profile and user edits. During modifications, use the recently read version as ExpectedProfileVersion.
   * 
   * @example
   * 1
   */
  profileVersion?: number;
  /**
   * @remarks
   * The representative SQL sample, returned only on demand. A single sample cannot prove that all executions are identical.
   * 
   * @example
   * SELECT id FROM example_table WHERE id = 1
   */
  representativeSQL?: string;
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
   * The total number of rows examined within the current 7-day window, not the average number of rows examined.
   * 
   * @example
   * 1
   */
  rowsExamined7Days?: number;
  /**
   * @remarks
   * The available native SQL digest, which may be empty. Do not reverse-engineer this value from the TemplateId.
   * 
   * @example
   * aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  SQLDigest?: string;
  /**
   * @remarks
   * The SQL type, such as SELECT. In the standard catalog mode, this is used for equality filtering. The window mode does not accept this filter condition.
   * 
   * @example
   * SELECT
   */
  SQLType?: string;
  /**
   * @remarks
   * The source watermark for the current template facts, in ISO 8601 format. A missing value indicates that the watermark is unknown.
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
   * The native table name text. The original value on the data lake side is retained. Completeness is not guaranteed, and the value is not split by commas.
   * 
   * @example
   * example_table
   */
  tableList?: string;
  /**
   * @remarks
   * The list of table names referenced by historical SQL statements. This does not prove that the tables currently exist, nor is it a complete list of tables in the instance.
   * 
   * @example
   * ["example_table"]
   */
  tableNames?: string[];
  /**
   * @remarks
   * The list of user tags. This must be provided during modifications. A maximum of 20 tags are allowed. Each tag must be 1 to 64 UTF-8 bytes in length after leading and trailing whitespaces are removed. Pass an empty array to clear the tags.
   * 
   * @example
   * ["example"]
   */
  tags?: string[];
  /**
   * @remarks
   * The SQL template identifier, in the format of t2_ followed by 64 lowercase hexadecimal characters. Obtain this value from the template list of the current instance.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  /**
   * @remarks
   * The parameterized SQL template body. This is returned only when IncludeSQL is explicitly enabled in the allowed request mode. It may contain business-sensitive information.
   * 
   * @example
   * SELECT id FROM example_table WHERE id = ?
   */
  templateSQL?: string;
  /**
   * @remarks
   * The reserved field for the UTF-8 byte count of the full template body. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  templateSQLFullBytes?: number;
  /**
   * @remarks
   * The reserved template body digest field. The current implementation may not return this field. Do not fabricate this value on the client side.
   * 
   * @example
   * example
   */
  templateSQLSHA256?: string;
  /**
   * @remarks
   * The reserved field for the UTF-8 byte count of the stored template body. The current implementation may not return this field.
   * 
   * @example
   * 1
   */
  templateSQLStoredBytes?: number;
  /**
   * @remarks
   * The reserved truncation flag for the template body. The absence of this field does not equate to false.
   * 
   * @example
   * false
   */
  templateSQLTruncated?: boolean;
  /**
   * @remarks
   * The references to associated SQL throttling rules. The dynamic object is not an authorization or parameter for creating throttling rules.
   * 
   * @example
   * [{}]
   */
  throttleRuleReferences?: { [key: string]: any }[];
  /**
   * @remarks
   * The reserved template update version field. The current implementation may not return this field. Do not infer that the template has not been updated based on its absence.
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
  static names(): { [key: string]: string } {
    return {
      affectedRows30Days: 'AffectedRows30Days',
      affectedRows7Days: 'AffectedRows7Days',
      alertRuleReferences: 'AlertRuleReferences',
      anomalyEvidence: 'AnomalyEvidence',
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
      representativeSQL: 'RepresentativeSQL',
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
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedRows30Days: 'number',
      affectedRows7Days: 'number',
      alertRuleReferences: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      anomalyEvidence: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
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
      representativeSQL: 'string',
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
    };
  }

  validate() {
    if(Array.isArray(this.alertRuleReferences)) {
      $dara.Model.validateArray(this.alertRuleReferences);
    }
    if(this.anomalyEvidence) {
      $dara.Model.validateMap(this.anomalyEvidence);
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
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSQLCatalogTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The published catalog version read in this request, which is used to interpret the version and pagination consistency of template facts.
   * 
   * @example
   * 1
   */
  generation?: number;
  /**
   * @remarks
   * The source commit watermark for the template facts in ISO 8601 format. This is not an end-to-end zero-loss proof from the source to the data lake.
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
   * The version of the SQL template normalization rules. The template identifier or body may change after an upgrade.
   * 
   * @example
   * normalizer-version-from-response
   */
  normalizerVersion?: string;
  /**
   * @remarks
   * The ID of the request, which is used for troubleshooting. This is not an asynchronous task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The details of a single SQL template for the current instance. The fields are subject to the current published version and available facts.
   * 
   * @example
   * {"TemplateId":"t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","TemplateSQL":"SELECT id FROM example_table WHERE id = ?","TemplateSQLSHA256":"example","TemplateSQLFullBytes":1,"TemplateSQLStoredBytes":1,"TemplateSQLTruncated":false,"SQLType":"SELECT","DatabaseName":"example_db","TableNames":["example_table"],"ParameterVersion":"example","ParameterHash":"example","ExecutionCountTotal":1,"ExecutionCount30Days":1,"UsageWindowStart":"2026-12-01T00:00:00Z","UsageWindowEnd":"2026-12-01T00:00:00Z","ErrorCount30Days":1,"ErrorRate30Days":"example","AverageLatencyMicroseconds30Days":1,"MaximumLatencyMicroseconds30Days":1,"P95LatencyMicroseconds30Days":1,"RowsExamined30Days":1,"AffectedRows30Days":1,"FirstSeenAt":"2026-12-01T00:00:00Z","LastSeenAt":"2026-12-01T00:00:00Z","AnomalyFlags":["example"],"AnomalyEvidence":{},"SourceSnapshotId":"example","SourceCompleteThrough":"2026-12-01T00:00:00Z","UpdatedGeneration":1,"RepresentativeSQL":"SELECT id FROM example_table WHERE id = 1","ExecutionCount7Days":1,"ErrorCount7Days":1,"ErrorRate7Days":"0.0100000000","LatencySampleCount7Days":1,"AverageLatencyMicroseconds7Days":1,"MaximumLatencyMicroseconds7Days":1,"P95LatencyMicroseconds7Days":1,"P99LatencyMicroseconds7Days":1,"RowsExamined7Days":1,"AffectedRows7Days":1,"FactsAsOf":"2026-12-01T00:00:00Z","CoverageStart":"2026-12-01T00:00:00Z","CoverageMode":"coverage-mode-from-response","CurrentTop":true,"ProfileStatus":"READY","ProfileTaskId":"00000000-0000-0000-0000-000000000001","Profile":{},"ManualProfile":{},"Tags":["example"],"ThrottleRuleReferences":[{}],"AlertRuleReferences":[{}],"ProfileVersion":1,"SQLDigest":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","CatalogAvailable":false,"TableList":"example_table"}
   */
  template?: DescribeSQLCatalogTemplateResponseBodyTemplate;
  static names(): { [key: string]: string } {
    return {
      generation: 'Generation',
      latestSourceCompleteThrough: 'LatestSourceCompleteThrough',
      latestSourceSnapshotId: 'LatestSourceSnapshotId',
      normalizerVersion: 'NormalizerVersion',
      requestId: 'RequestId',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      generation: 'number',
      latestSourceCompleteThrough: 'string',
      latestSourceSnapshotId: 'string',
      normalizerVersion: 'string',
      requestId: 'string',
      template: DescribeSQLCatalogTemplateResponseBodyTemplate,
    };
  }

  validate() {
    if(this.template && typeof (this.template as any).validate === 'function') {
      (this.template as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

