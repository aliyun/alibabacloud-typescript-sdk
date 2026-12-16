// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAppDatabaseRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and for which standard CMS is initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The name of the field used to query distinct values. This parameter applies only to the distinct_values mode.
   * 
   * @example
   * status
   */
  distinctField?: string;
  /**
   * @remarks
   * The list of filter conditions. Each condition specifies a field (Field), an operator (Op), and a comparison value (Value).
   */
  filters?: { [key: string]: any }[];
  /**
   * @remarks
   * The list of grouping fields. You can specify up to two fields. This parameter is used only in group_agg mode.
   */
  groupBy?: string[];
  /**
   * @remarks
   * Specifies whether to include soft-deleted primary records. Default value: false.
   * 
   * @example
   * false
   */
  includeDeleted?: boolean;
  /**
   * @remarks
   * The maximum number of rows to return in the aggregation results. Maximum value: 2000.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The list of aggregation metrics. The Op parameter supports count, min, and max. The Field parameter specifies the field to be aggregated, and the Alias parameter specifies the name of the result column.
   */
  metrics?: { [key: string]: any }[];
  /**
   * @remarks
   * The statistical method. Valid values:
   * - group_agg: Performs grouping and aggregation by field.
   * - distinct_values: Queries values to deduplicate.
   * - jsonb_specs_summary: Summarizes product specifications.
   * 
   * @example
   * group_agg
   */
  mode?: string;
  /**
   * @remarks
   * The name of the site content table. Use lowercase letters for the table name. The valid values depend on the operation. For example, products represents products.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      distinctField: 'DistinctField',
      filters: 'Filters',
      groupBy: 'GroupBy',
      includeDeleted: 'IncludeDeleted',
      limit: 'Limit',
      metrics: 'Metrics',
      mode: 'Mode',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      distinctField: 'string',
      filters: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      groupBy: { 'type': 'array', 'itemType': 'string' },
      includeDeleted: 'boolean',
      limit: 'number',
      metrics: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      mode: 'string',
      table: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.groupBy)) {
      $dara.Model.validateArray(this.groupBy);
    }
    if(Array.isArray(this.metrics)) {
      $dara.Model.validateArray(this.metrics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

