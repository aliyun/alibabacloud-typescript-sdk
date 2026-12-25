// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInventoryJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The pagination offset. Default value: 0.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The search keyword. Supports fuzzy match by task ID (numeric or with the task_ prefix) or creator name.
   * 
   * @example
   * task_1001
   */
  query?: string;
  /**
   * @remarks
   * The number of entries to return per page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  size?: number;
  /**
   * @remarks
   * The field used for sorting.
   * 
   * @example
   * confidence
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - asc: ascending order
   * - desc: descending order
   * Default value: desc.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  /**
   * @remarks
   * The task status filter.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'Offset',
      query: 'Query',
      size: 'Size',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      query: 'string',
      size: 'number',
      sortBy: 'string',
      sortOrder: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

