// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppDatabaseRecordsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the target site. Specify a site that the current account has permissions to manage and that has standard CMS initialized.
   * 
   * @example
   * WS20261215090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The cursor object that consists of UpdatedAt and Id.
   */
  cursorShrink?: string;
  /**
   * @remarks
   * The array of filters.
   */
  filtersShrink?: string;
  /**
   * @remarks
   * The array of relations to expand.
   */
  includeShrink?: string;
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
   * Specifies whether to include soft-deleted child records when expanding associated data. Default value: false.
   * 
   * @example
   * false
   */
  includeDeletedChildren?: boolean;
  /**
   * @remarks
   * Specifies whether to calculate the total number of records that meet the filter conditions. By default, standard pagination calculates the total number, whereas cursor pagination does not.
   * 
   * @example
   * true
   */
  needTotal?: boolean;
  /**
   * @remarks
   * The sort array.
   */
  orderByShrink?: string;
  /**
   * @remarks
   * The page number for standard pagination. The value starts from 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of records per page. Default value: 20. The maximum value is 200 for standard pagination and 500 for cursor pagination.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The pagination mode. offset queries by page number, and cursor queries by cursor. Default value: offset.
   * 
   * @example
   * offset
   */
  paginationMode?: string;
  /**
   * @remarks
   * The array of public API field projections.
   */
  selectShrink?: string;
  /**
   * @remarks
   * The name of the site content table. Use lowercase letters for the table name. The valid values depend on the operation. For example, products represents items.
   * 
   * @example
   * products
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      cursorShrink: 'Cursor',
      filtersShrink: 'Filters',
      includeShrink: 'Include',
      includeDeleted: 'IncludeDeleted',
      includeDeletedChildren: 'IncludeDeletedChildren',
      needTotal: 'NeedTotal',
      orderByShrink: 'OrderBy',
      page: 'Page',
      pageSize: 'PageSize',
      paginationMode: 'PaginationMode',
      selectShrink: 'Select',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      cursorShrink: 'string',
      filtersShrink: 'string',
      includeShrink: 'string',
      includeDeleted: 'boolean',
      includeDeletedChildren: 'boolean',
      needTotal: 'boolean',
      orderByShrink: 'string',
      page: 'number',
      pageSize: 'number',
      paginationMode: 'string',
      selectShrink: 'string',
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

