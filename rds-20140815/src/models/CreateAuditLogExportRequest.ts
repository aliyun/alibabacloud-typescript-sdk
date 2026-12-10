// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAuditLogExportRequestFilterFilters extends $dara.Model {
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
   * The filter operator. Use the SupportedOperators for the field in the current schema. Logical conditions support only one level of scalar subconditions.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The value used for single-value filtering, encoded as a string based on the field type. This parameter is not used for IN, NOT_IN, or BETWEEN.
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

export class CreateAuditLogExportRequestFilter extends $dara.Model {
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
   * The one-level scalar subconditions for AND, OR, and NOT.
   * 
   * @example
   * [{"Operator":"EQ","Field":"account","Value":"example_user"}]
   */
  filters?: CreateAuditLogExportRequestFilterFilters[];
  /**
   * @remarks
   * The filter operator. Use the SupportedOperators for the field in the current schema. Logical conditions support only one level of scalar subconditions.
   * 
   * @example
   * EQ
   */
  operator?: string;
  /**
   * @remarks
   * The value used for single-value filtering, encoded as a string based on the field type. This parameter is not used for IN, NOT_IN, or BETWEEN.
   * 
   * @example
   * example_user
   */
  value?: string;
  /**
   * @remarks
   * The list of values for IN, NOT_IN, or BETWEEN. For BETWEEN, two boundary values are used.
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
      filters: { 'type': 'array', 'itemType': CreateAuditLogExportRequestFilterFilters },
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

export class CreateAuditLogExportRequestOrderBy extends $dara.Model {
  /**
   * @remarks
   * The sort direction. Valid values: ASC and DESC. The value must be consistent with the sort fields allowed by the current operation.
   * 
   * @example
   * DESC
   */
  direction?: string;
  /**
   * @remarks
   * The field name allowed by the current schema. This field is not used for logical filter operators.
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

export class CreateAuditLogExportRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token. The same token for the same instance returns the same export task.
   * 
   * This parameter is required.
   * 
   * @example
   * example-export-request-1
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The end time of the export task. The time must be in RFC 3339 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The export format. Valid values: CSV, JSONL, and PARQUET. Default value: CSV.
   * 
   * @example
   * CSV
   */
  exportFormat?: string;
  /**
   * @remarks
   * The list of fields to export.
   * 
   * @example
   * ["account","db_name","sql_command_type"]
   */
  fields?: string[];
  /**
   * @remarks
   * The filter conditions. The conditions must be consistent with those in QueryAuditLogs.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Values":["example_user"],"Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}]}
   */
  filter?: CreateAuditLogExportRequestFilter;
  /**
   * @remarks
   * The list of sorting rules.
   * 
   * @example
   * [{"Field":"account","Direction":"DESC"}]
   */
  orderBy?: CreateAuditLogExportRequestOrderBy[];
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The start time of the export task. The time must be in RFC 3339 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      DBInstanceId: 'DBInstanceId',
      endTime: 'EndTime',
      exportFormat: 'ExportFormat',
      fields: 'Fields',
      filter: 'Filter',
      orderBy: 'OrderBy',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      DBInstanceId: 'string',
      endTime: 'string',
      exportFormat: 'string',
      fields: { 'type': 'array', 'itemType': 'string' },
      filter: CreateAuditLogExportRequestFilter,
      orderBy: { 'type': 'array', 'itemType': CreateAuditLogExportRequestOrderBy },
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

