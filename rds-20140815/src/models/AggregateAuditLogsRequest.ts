// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAuditLogsRequestFilterFilters extends $dara.Model {
  /**
   * @remarks
   * The field name allowed by the current schema. This field is not used for logical Filter operators.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The filter operator. Use the SupportedOperators of the field in the current schema. Logical conditions support only one level of scalar subconditions.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The value used for single-value filtering, encoded as a string based on the field type. This is not used for IN, NOT_IN, or BETWEEN.
   * 
   * @example
   * example_user
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      operator: 'Operator',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      operator: 'string',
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

export class AggregateAuditLogsRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The name of the filter field. This field is not used for logical operators.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The list of sub-filter conditions used for AND, OR, and NOT operators. Subconditions support scalar operators and do not nest Values or Filters.
   * 
   * @example
   * [{"Operator":"EQ","Field":"account","Value":"example_user"}]
   */
  filters?: AggregateAuditLogsRequestFilterFilters[];
  /**
   * @remarks
   * The operator. Valid values: EQ, NE, GT, GTE, LT, LTE, IN, NOT_IN, LIKE, PREFIX, IS_NULL, IS_NOT_NULL, BETWEEN, AND, OR, and NOT.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The filter value used for single-value operators.
   * 
   * @example
   * example_user
   */
  value?: string;
  /**
   * @remarks
   * The list of filter values used for IN, NOT_IN, and BETWEEN operators.
   * 
   * @example
   * ["example_user"]
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      filters: 'Filters',
      operator: 'Operator',
      value: 'Value',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      filters: { 'type': 'array', 'itemType': AggregateAuditLogsRequestFilterFilters },
      operator: 'string',
      value: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAuditLogsRequestMeasuresFilterFilters extends $dara.Model {
  /**
   * @remarks
   * The field name allowed by the current schema. This field is not used for logical Filter operators.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The filter operator. Use the SupportedOperators of the field in the current schema. Logical conditions support only one level of scalar subconditions.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The value used for single-value filtering, encoded as a string based on the field type. This is not used for IN, NOT_IN, or BETWEEN.
   * 
   * @example
   * example_user
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      operator: 'Operator',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      operator: 'string',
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

export class AggregateAuditLogsRequestMeasuresFilter extends $dara.Model {
  /**
   * @remarks
   * The name of the filter field. This field is not used for logical operators.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The list of sub-filter conditions used for AND, OR, and NOT operators. Subconditions support scalar operators and do not nest Values or Filters.
   * 
   * @example
   * [{"Operator":"EQ","Field":"account","Value":"example_user"}]
   */
  filters?: AggregateAuditLogsRequestMeasuresFilterFilters[];
  /**
   * @remarks
   * The operator. Valid values: EQ, NE, GT, GTE, LT, LTE, IN, NOT_IN, LIKE, PREFIX, IS_NULL, IS_NOT_NULL, BETWEEN, AND, OR, and NOT.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The filter value used for single-value operators.
   * 
   * @example
   * example_user
   */
  value?: string;
  /**
   * @remarks
   * The list of filter values used for IN, NOT_IN, and BETWEEN operators.
   * 
   * @example
   * ["example_user"]
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      field: 'Field',
      filters: 'Filters',
      operator: 'Operator',
      value: 'Value',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      field: 'string',
      filters: { 'type': 'array', 'itemType': AggregateAuditLogsRequestMeasuresFilterFilters },
      operator: 'string',
      value: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAuditLogsRequestMeasures extends $dara.Model {
  /**
   * @remarks
   * The alias for the result.
   * 
   * @example
   * execution_count
   */
  alias?: string;
  /**
   * @remarks
   * The field to aggregate.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The filter condition for the current measure. In the first phase, only COUNT is supported, which is used to calculate the total number of executions and the number of errors simultaneously within the same group.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}
   */
  filter?: AggregateAuditLogsRequestMeasuresFilter;
  /**
   * @remarks
   * The aggregation functions, such as count, sum, avg, max, min, and percentile.
   * 
   * @example
   * COUNT
   */
  function?: string;
  /**
   * @remarks
   * The percentile value used for the percentile function. The value must be greater than 0 and less than 100. For example, 95 indicates P95.
   * 
   * @example
   * 95
   */
  percentile?: number;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      field: 'Field',
      filter: 'Filter',
      function: 'Function',
      percentile: 'Percentile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      field: 'string',
      filter: AggregateAuditLogsRequestMeasuresFilter,
      function: 'string',
      percentile: 'number',
    };
  }

  validate() {
    if(this.filter && typeof (this.filter as any).validate === 'function') {
      (this.filter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAuditLogsRequestOrderBy extends $dara.Model {
  /**
   * @remarks
   * The sort direction. Valid values: asc and desc.
   * 
   * @example
   * DESC
   */
  direction?: string;
  /**
   * @remarks
   * The field to sort by.
   * 
   * @example
   * account
   */
  field?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'Direction',
      field: 'Field',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      field: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAuditLogsRequestTimeBucket extends $dara.Model {
  /**
   * @remarks
   * The alias for the time bucket result. Default value: time_bucket.
   * 
   * @example
   * execution_count
   */
  alias?: string;
  /**
   * @remarks
   * The time bucket field. Default value: event_time.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The time bucket interval. Valid values: 1m, 5m, 15m, 1h, 6h, and 1d.
   * 
   * @example
   * 1h
   */
  interval?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'Alias',
      field: 'Field',
      interval: 'Interval',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      field: 'string',
      interval: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAuditLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ra-supabase-7kox9010itfcn1
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * Specifies whether to perform only validation and scan volume estimation without actual execution.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The end time of the query in ISO 8601 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-07-21T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The filter conditions. A single condition supports all operators. AND, OR, and NOT support one level of scalar subconditions. Split complex expressions into multiple structured QueryAuditLogs or AggregateAuditLogs requests.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}
   */
  filter?: AggregateAuditLogsRequestFilter;
  /**
   * @remarks
   * The list of dimensions for aggregation grouping.
   * 
   * @example
   * ["account"]
   */
  groupBy?: string[];
  /**
   * @remarks
   * The maximum number of aggregation results to return.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The list of measure definitions for aggregation.
   * 
   * @example
   * [{"Function":"COUNT","Field":"account","Alias":"execution_count","Percentile":95,"Filter":{"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}}]
   */
  measures?: AggregateAuditLogsRequestMeasures[];
  /**
   * @remarks
   * The cursor for the next page. This token is bound to the fixed snapshot selected in the initial request, along with its filter, group by, measure, and order by conditions. These conditions must remain unchanged during pagination.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The client-facing node of the MySQL cluster, such as rn-xxx. Filters events within filtered query time window based on the host and port of the current node, without tracing historical node ownership. If omitted, filtered query remains at the instance level.
   * 
   * @example
   * rn-example
   */
  nodeId?: string;
  /**
   * @remarks
   * The list of sorting rules.
   * 
   * @example
   * [{"Field":"account","Direction":"DESC"}]
   */
  orderBy?: AggregateAuditLogsRequestOrderBy[];
  /**
   * @remarks
   * The ID of the region where the instance resides. The request uses the ApsaraDB RDS endpoint of this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Specifies whether to read only committed and stable data. Set this parameter to true for tasks that require complete pagination, such as directory building.
   * 
   * @example
   * true
   */
  requireCommitted?: boolean;
  /**
   * @remarks
   * The start time of the query in ISO 8601 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-07-20T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The configuration for time bucket aggregation.
   * 
   * @example
   * {"Field":"account","Interval":"1h","Alias":"execution_count"}
   */
  timeBucket?: AggregateAuditLogsRequestTimeBucket;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      dryRun: 'DryRun',
      endTime: 'EndTime',
      filter: 'Filter',
      groupBy: 'GroupBy',
      limit: 'Limit',
      measures: 'Measures',
      nextToken: 'NextToken',
      nodeId: 'NodeId',
      orderBy: 'OrderBy',
      regionId: 'RegionId',
      requireCommitted: 'RequireCommitted',
      startTime: 'StartTime',
      timeBucket: 'TimeBucket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      dryRun: 'boolean',
      endTime: 'string',
      filter: AggregateAuditLogsRequestFilter,
      groupBy: { 'type': 'array', 'itemType': 'string' },
      limit: 'number',
      measures: { 'type': 'array', 'itemType': AggregateAuditLogsRequestMeasures },
      nextToken: 'string',
      nodeId: 'string',
      orderBy: { 'type': 'array', 'itemType': AggregateAuditLogsRequestOrderBy },
      regionId: 'string',
      requireCommitted: 'boolean',
      startTime: 'string',
      timeBucket: AggregateAuditLogsRequestTimeBucket,
    };
  }

  validate() {
    if(this.filter && typeof (this.filter as any).validate === 'function') {
      (this.filter as any).validate();
    }
    if(Array.isArray(this.groupBy)) {
      $dara.Model.validateArray(this.groupBy);
    }
    if(Array.isArray(this.measures)) {
      $dara.Model.validateArray(this.measures);
    }
    if(Array.isArray(this.orderBy)) {
      $dara.Model.validateArray(this.orderBy);
    }
    if(this.timeBucket && typeof (this.timeBucket as any).validate === 'function') {
      (this.timeBucket as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

