// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoMvByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The start date for the statistics. The format is yyyyMMdd, and this date is included.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260101
   */
  from?: string;
  /**
   * @remarks
   * The sort order. Valid values: asc for ascending order and desc for descending order. Default value: desc.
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
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The sort field. Valid values: count, savedCu, savedCalculation, savedTime, createTime, and costStorage. Default value: count.
   * 
   * @example
   * count
   */
  sortField?: string;
  /**
   * @remarks
   * The end date for the statistics. The format is yyyyMMdd, and this date is included. The value cannot be earlier than the value of the from parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260107
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      order: 'order',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      sortField: 'sortField',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      sortField: 'string',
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

