// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePdnsOperateLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values: ADD, UPDATE, and DELETE.
   * 
   * @example
   * ADD
   */
  actionType?: string;
  /**
   * @remarks
   * The end date for the query. Format: YYYY-MM-DD.
   * 
   * @example
   * 2024-07-01
   */
  endDate?: string;
  /**
   * @remarks
   * The keyword used to filter operations by content.
   * 
   * @example
   * test
   */
  keyword?: string;
  /**
   * @remarks
   * Specifies the language for the request and response. Valid values: zh for Chinese and en for English. Default value: zh.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page in a paging query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The resource type. Valid values: HTTPDNS and UDP.
   * 
   * @example
   * HTTPDNS
   */
  resourceType?: string;
  /**
   * @remarks
   * The start date for the query. Format: YYYY-MM-DD.
   * 
   * @example
   * 2024-06-14
   */
  startDate?: string;
  static names(): { [key: string]: string } {
    return {
      actionType: 'ActionType',
      endDate: 'EndDate',
      keyword: 'Keyword',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceType: 'ResourceType',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionType: 'string',
      endDate: 'string',
      keyword: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceType: 'string',
      startDate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

