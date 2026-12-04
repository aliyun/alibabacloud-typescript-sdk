// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProjectMvRecommendationsRequest extends $dara.Model {
  /**
   * @remarks
   * The start date for the recommendation analysis. The format is yyyyMMdd.
   * 
   * @example
   * 20261120
   */
  from?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc for ascending order, and desc for descending order. Default value: desc.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. The value must be a positive integer. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The field used for sorting. Valid values: score, level, inputSize, complexity, calculation, affectInstanceCount, and ds. Default value: score.
   * 
   * @example
   * score
   */
  sortField?: string;
  /**
   * @remarks
   * The filter condition for source tables. Separate multiple table names with commas.
   * 
   * @example
   * example_project.default.sales
   */
  tableName?: string;
  /**
   * @remarks
   * The end date for the recommendation analysis. The format is yyyyMMdd.
   * 
   * @example
   * 20261124
   */
  to?: string;
  /**
   * @remarks
   * The operation types of the recommended SQL statements. A value of join indicates a join operation, and a value of aggregate indicates an aggregation operation. Separate multiple types with commas.
   * 
   * @example
   * aggregate
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      order: 'order',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      sortField: 'sortField',
      tableName: 'tableName',
      to: 'to',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      sortField: 'string',
      tableName: 'string',
      to: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

