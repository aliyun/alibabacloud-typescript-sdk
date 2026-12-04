// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterInfoByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the sort order. A value of true indicates ascending order. A value of false indicates descending order. Default value: false.
   */
  order?: boolean;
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
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * sales
   */
  schema?: string;
  /**
   * @remarks
   * Specifies the scope of benefit statistics. A value of false indicates that the daily benefits in the latest batch of data are retrieved. A value of true indicates that the cumulative benefits after clustering is applied are calculated. Default value: false.
   */
  sinceCreated?: boolean;
  /**
   * @remarks
   * The sort field. Valid values: savedTime, savedCu, savedShuffle, benefitJobCount, and date. Default value: savedCu.
   * 
   * @example
   * savedCu
   */
  sortField?: string;
  /**
   * @remarks
   * The name of the MaxCompute table.
   * 
   * @example
   * order_detail
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      order: 'order',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      schema: 'schema',
      sinceCreated: 'sinceCreated',
      sortField: 'sortField',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      order: 'boolean',
      pageNumber: 'number',
      pageSize: 'number',
      schema: 'string',
      sinceCreated: 'boolean',
      sortField: 'string',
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

