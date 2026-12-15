// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditLogSchemaResponseBodyColumns extends $dara.Model {
  /**
   * @remarks
   * The historical aggregation capability marker. For grouping, refer to Groupable. For aggregate functions, refer to the SupportedAggregateFunctions of the column.
   * 
   * @example
   * false
   */
  aggregatable?: boolean;
  /**
   * @remarks
   * The description of the field meaning.
   * 
   * @example
   * example
   */
  description?: string;
  /**
   * @remarks
   * Indicates whether the column can be used as a filter field. This is also subject to the limits of SupportedOperators.
   * 
   * @example
   * false
   */
  filterable?: boolean;
  /**
   * @remarks
   * Indicates whether the column can be used as a grouping dimension. You cannot infer this from Aggregatable.
   * 
   * @example
   * false
   */
  groupable?: boolean;
  /**
   * @remarks
   * The maximum number of UTF-8 bytes for a single text keyword.
   * 
   * @example
   * 1
   */
  maxKeywordBytes?: number;
  /**
   * @remarks
   * The field name. Use the original name returned by the current schema when querying.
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
   * Indicates whether detail selection and export are allowed.
   * 
   * @example
   * false
   */
  selectable?: boolean;
  /**
   * @remarks
   * Indicates whether the field contains sensitive content.
   * 
   * @example
   * false
   */
  sensitive?: boolean;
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
   * The aggregate functions allowed for the field. You cannot infer this from the global function list.
   * 
   * @example
   * ["example"]
   */
  supportedAggregateFunctions?: string[];
  /**
   * @remarks
   * The filter operators supported by the field. You cannot use arbitrary operators just because the field is readable.
   * 
   * @example
   * ["EQ"]
   */
  supportedOperators?: string[];
  /**
   * @remarks
   * The text match semantics.
   * 
   * @example
   * example
   */
  textMatchMode?: string;
  /**
   * @remarks
   * The logical type of the field. Process numeric, Boolean, time, and null values based on the type.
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
      groupable: 'Groupable',
      maxKeywordBytes: 'MaxKeywordBytes',
      name: 'Name',
      nullable: 'Nullable',
      selectable: 'Selectable',
      sensitive: 'Sensitive',
      sortable: 'Sortable',
      supportedAggregateFunctions: 'SupportedAggregateFunctions',
      supportedOperators: 'SupportedOperators',
      textMatchMode: 'TextMatchMode',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregatable: 'boolean',
      description: 'string',
      filterable: 'boolean',
      groupable: 'boolean',
      maxKeywordBytes: 'number',
      name: 'string',
      nullable: 'boolean',
      selectable: 'boolean',
      sensitive: 'boolean',
      sortable: 'boolean',
      supportedAggregateFunctions: { 'type': 'array', 'itemType': 'string' },
      supportedOperators: { 'type': 'array', 'itemType': 'string' },
      textMatchMode: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedAggregateFunctions)) {
      $dara.Model.validateArray(this.supportedAggregateFunctions);
    }
    if(Array.isArray(this.supportedOperators)) {
      $dara.Model.validateArray(this.supportedOperators);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAuditLogSchemaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The summary of the service field policy and the current data lake capability version. Re-obtain this value after it changes.
   * 
   * @example
   * example
   */
  capabilityVersion?: string;
  /**
   * @remarks
   * The list of audit fields.
   * 
   * @example
   * [{"Name":"account","Type":"string"}]
   */
  columns?: DescribeAuditLogSchemaResponseBodyColumns[];
  /**
   * @remarks
   * The logical table name for SQL analysis details.
   * 
   * @example
   * example
   */
  logicalTable?: string;
  /**
   * @remarks
   * The maximum number of aggregate measures.
   * 
   * @example
   * 1
   */
  maxAggregateMeasures?: number;
  /**
   * @remarks
   * The maximum number of aggregate result rows.
   * 
   * @example
   * 1
   */
  maxAggregateRows?: number;
  /**
   * @remarks
   * The maximum depth of the filter tree.
   * 
   * @example
   * 1
   */
  maxFilterDepth?: number;
  /**
   * @remarks
   * The maximum number of nodes in the filter tree.
   * 
   * @example
   * 1
   */
  maxFilterNodes?: number;
  /**
   * @remarks
   * The maximum total number of filter values in the IN list for the entire request.
   * 
   * @example
   * 1
   */
  maxInValues?: number;
  /**
   * @remarks
   * The maximum page size.
   * 
   * @example
   * 1
   */
  maxPageSize?: number;
  /**
   * @remarks
   * The maximum query time span in days.
   * 
   * @example
   * 1
   */
  maxQueryRangeDays?: number;
  /**
   * @remarks
   * The maximum query time span in seconds.
   * 
   * @example
   * 1
   */
  maxQueryRangeSeconds?: number;
  /**
   * @remarks
   * The node attribution time and historical unknown semantics.
   * 
   * @example
   * example
   */
  nodeQuerySemantics?: string;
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
   * The list of supported aggregate functions.
   * 
   * @example
   * ["example"]
   */
  supportedAggregateFunctions?: string[];
  /**
   * @remarks
   * The aggregate functions that allow an attached filter.
   * 
   * @example
   * ["example"]
   */
  supportedFilteredAggregateFunctions?: string[];
  /**
   * @remarks
   * The list of supported time bucket granularities.
   * 
   * @example
   * ["example"]
   */
  supportedTimeBuckets?: string[];
  /**
   * @remarks
   * Indicates whether dry-run query estimation is supported.
   * 
   * @example
   * false
   */
  supportsDryRun?: boolean;
  /**
   * @remarks
   * Indicates whether the source fields required for MySQL cluster NodeId queries are available. This applies only to QueryAuditLogs and AggregateAuditLogs.
   * 
   * @example
   * false
   */
  supportsNodeId?: boolean;
  static names(): { [key: string]: string } {
    return {
      capabilityVersion: 'CapabilityVersion',
      columns: 'Columns',
      logicalTable: 'LogicalTable',
      maxAggregateMeasures: 'MaxAggregateMeasures',
      maxAggregateRows: 'MaxAggregateRows',
      maxFilterDepth: 'MaxFilterDepth',
      maxFilterNodes: 'MaxFilterNodes',
      maxInValues: 'MaxInValues',
      maxPageSize: 'MaxPageSize',
      maxQueryRangeDays: 'MaxQueryRangeDays',
      maxQueryRangeSeconds: 'MaxQueryRangeSeconds',
      nodeQuerySemantics: 'NodeQuerySemantics',
      requestId: 'RequestId',
      schemaVersion: 'SchemaVersion',
      supportedAggregateFunctions: 'SupportedAggregateFunctions',
      supportedFilteredAggregateFunctions: 'SupportedFilteredAggregateFunctions',
      supportedTimeBuckets: 'SupportedTimeBuckets',
      supportsDryRun: 'SupportsDryRun',
      supportsNodeId: 'SupportsNodeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capabilityVersion: 'string',
      columns: { 'type': 'array', 'itemType': DescribeAuditLogSchemaResponseBodyColumns },
      logicalTable: 'string',
      maxAggregateMeasures: 'number',
      maxAggregateRows: 'number',
      maxFilterDepth: 'number',
      maxFilterNodes: 'number',
      maxInValues: 'number',
      maxPageSize: 'number',
      maxQueryRangeDays: 'number',
      maxQueryRangeSeconds: 'number',
      nodeQuerySemantics: 'string',
      requestId: 'string',
      schemaVersion: 'string',
      supportedAggregateFunctions: { 'type': 'array', 'itemType': 'string' },
      supportedFilteredAggregateFunctions: { 'type': 'array', 'itemType': 'string' },
      supportedTimeBuckets: { 'type': 'array', 'itemType': 'string' },
      supportsDryRun: 'boolean',
      supportsNodeId: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    if(Array.isArray(this.supportedAggregateFunctions)) {
      $dara.Model.validateArray(this.supportedAggregateFunctions);
    }
    if(Array.isArray(this.supportedFilteredAggregateFunctions)) {
      $dara.Model.validateArray(this.supportedFilteredAggregateFunctions);
    }
    if(Array.isArray(this.supportedTimeBuckets)) {
      $dara.Model.validateArray(this.supportedTimeBuckets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

