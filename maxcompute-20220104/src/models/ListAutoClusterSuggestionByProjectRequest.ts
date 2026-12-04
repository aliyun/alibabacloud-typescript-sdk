// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterSuggestionByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The date of the analysis batch in the yyyyMMdd format. If this parameter is not specified, the latest batch of the corresponding dataset is used.
   * 
   * @example
   * 20251123
   */
  date?: string;
  /**
   * @remarks
   * The sort order. A value of true indicates ascending order, and a value of false indicates descending order. Default value: false.
   */
  order?: boolean;
  /**
   * @remarks
   * The page number. Pages start from page 1. Default value: 1.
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
   * The field used for sorting. Valid values: score, savedShuffle, and bucketNum. Default value: score.
   * 
   * @example
   * score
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
      date: 'date',
      order: 'order',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      schema: 'schema',
      sortField: 'sortField',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      order: 'boolean',
      pageNumber: 'number',
      pageSize: 'number',
      schema: 'string',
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

