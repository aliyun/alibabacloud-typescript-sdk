// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAppDatabaseRecordsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and for which standard CMS has been initialized.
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
   * The list of filter conditions. Each condition specifies the Field, Op, and Value parameters.
   */
  filtersShrink?: string;
  /**
   * @remarks
   * The list of grouping fields. You can specify up to two fields. This parameter is used only in group_agg mode.
   */
  groupByShrink?: string;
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
   * The maximum number of rows to return in the statistics result. The maximum value is 2000.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The list of aggregation metrics. The Op parameter supports count, min, and max. The Field parameter specifies the field to be aggregated, and the Alias parameter specifies the name of the result column.
   */
  metricsShrink?: string;
  /**
   * @remarks
   * The statistics mode. group_agg performs grouping and aggregation by field, distinct_values is used to deduplicate values, and jsonb_specs_summary summarizes product specifications.
   * 
   * @example
   * group_agg
   */
  mode?: string;
  /**
   * @remarks
   * The name of the site content table in lowercase. The available options depend on the operation. For example, products represents items.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      distinctField: 'DistinctField',
      filtersShrink: 'Filters',
      groupByShrink: 'GroupBy',
      includeDeleted: 'IncludeDeleted',
      limit: 'Limit',
      metricsShrink: 'Metrics',
      mode: 'Mode',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      distinctField: 'string',
      filtersShrink: 'string',
      groupByShrink: 'string',
      includeDeleted: 'boolean',
      limit: 'number',
      metricsShrink: 'string',
      mode: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

