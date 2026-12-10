// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAuditLogsRequestFilterFilters extends $dara.Model {
  /**
   * @remarks
   * The field name allowed by the current schema. This field is not used for logical filter operators.
   * 
   * @example
   * account
   */
  field?: string;
  /**
   * @remarks
   * The filter operator. Use the SupportedOperators of the field in the current schema. Logical conditions only support one-level scalar sub-conditions.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The value used for single-value filtering, encoded as a string according to the field type. This is not used for IN, NOT_IN, or BETWEEN.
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

export class QueryAuditLogsRequestFilter extends $dara.Model {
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
   * The list of sub-filter conditions used for AND, OR, and NOT operators. Sub-conditions support scalar operators and do not nest Values or Filters.
   * 
   * @example
   * [{"Operator":"EQ","Field":"account","Value":"example_user"}]
   */
  filters?: QueryAuditLogsRequestFilterFilters[];
  /**
   * @remarks
   * The operator. Supported values include EQ, NE, GT, GTE, LT, LTE, IN, NOT_IN, LIKE, PREFIX, IS_NULL, IS_NOT_NULL, BETWEEN, AND, OR, and NOT.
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
      filters: { 'type': 'array', 'itemType': QueryAuditLogsRequestFilterFilters },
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

export class QueryAuditLogsRequestOrderBy extends $dara.Model {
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

export class QueryAuditLogsRequest extends $dara.Model {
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
   * Specifies whether to only perform validation and scan volume estimation without actual execution.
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
   * The list of fields to return.
   * 
   * @example
   * ["account","db_name","sql_command_type"]
   */
  fields?: string[];
  /**
   * @remarks
   * The filter conditions. Single conditions support all operators. AND, OR, and NOT support one-level scalar sub-conditions. For complex expressions, split them into multiple structured QueryAuditLogs or AggregateAuditLogs requests.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}],"Values":["example_user"]}
   */
  filter?: QueryAuditLogsRequestFilter;
  /**
   * @remarks
   * The maximum number of records to return for a single query. Valid values: 1 to 10000. Default value: 100. The actual number of records that can be returned is limited by the response size.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor returned by the previous request.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The customer-facing node of the MySQL cluster, such as rn-xxx. Filters events within filtered query time window by the current node host and port, without tracing historical node ownership. If omitted, filtered query remains at the instance level.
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
  orderBy?: QueryAuditLogsRequestOrderBy[];
  /**
   * @remarks
   * The ID of the region where the instance resides. The request uses the RDS endpoint of this region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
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
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      dryRun: 'DryRun',
      endTime: 'EndTime',
      fields: 'Fields',
      filter: 'Filter',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      nodeId: 'NodeId',
      orderBy: 'OrderBy',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      dryRun: 'boolean',
      endTime: 'string',
      fields: { 'type': 'array', 'itemType': 'string' },
      filter: QueryAuditLogsRequestFilter,
      maxResults: 'number',
      nextToken: 'string',
      nodeId: 'string',
      orderBy: { 'type': 'array', 'itemType': QueryAuditLogsRequestOrderBy },
      regionId: 'string',
      startTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fields)) {
      $dara.Model.validateArray(this.fields);
    }
    if(this.filter && typeof (this.filter as any).validate === 'function') {
      (this.filter as any).validate();
    }
    if(Array.isArray(this.orderBy)) {
      $dara.Model.validateArray(this.orderBy);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

