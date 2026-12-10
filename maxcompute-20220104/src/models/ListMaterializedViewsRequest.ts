// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMaterializedViewsRequest extends $dara.Model {
  /**
   * @remarks
   * The start date of the query. The format is yyyyMMdd.
   * 
   * @example
   * 20261120
   */
  from?: string;
  /**
   * @remarks
   * The filter condition for recommendation IDs. Separate multiple IDs with commas.
   * 
   * @example
   * a7b1d9e0f43c25a8
   */
  id?: string;
  /**
   * @remarks
   * The name prefix of the materialized view.
   * 
   * @example
   * mv_sales
   */
  mvFilter?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc (ascending order) and desc (descending order). Default value: desc.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The owner of the materialized view.
   * 
   * @example
   * example_owner
   */
  owner?: string;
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
   * The field used for sorting. Valid values: createTime, usedCount, savedCu, savedCalculation, savedTime, and the LastDay fields corresponding to the last four fields. Default value: createTime.
   * 
   * @example
   * createTime
   */
  sortField?: string;
  /**
   * @remarks
   * The creation status used to filter materialized views. For example, CREATED indicates that the view is created, and CREATING indicates that the view is being created.
   * 
   * @example
   * CREATED
   */
  status?: string;
  /**
   * @remarks
   * The end date of the query. The format is yyyyMMdd.
   * 
   * @example
   * 20261124
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      id: 'id',
      mvFilter: 'mvFilter',
      order: 'order',
      owner: 'owner',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      sortField: 'sortField',
      status: 'status',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      id: 'string',
      mvFilter: 'string',
      order: 'string',
      owner: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      sortField: 'string',
      status: 'string',
      to: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

